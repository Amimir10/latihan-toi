const { spawn } = require("node:child_process");
const fs = require("node:fs");
const net = require("node:net");
const os = require("node:os");
const path = require("node:path");

const ROOT = path.join(__dirname, "..", "..");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PREFERENCES_KEY = "asas-gasal-jawa-xi-v1";
const TUTOR_ANSWER = "Jawaban stub deterministik Fase 3.";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      server.close(() => resolve(address.port));
    });
  });
}

class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.events = [];
    this.handlers = new Map();
    this.errors = [];
    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.id && this.pending.has(message.id)) {
        const pending = this.pending.get(message.id);
        this.pending.delete(message.id);
        if (message.error) pending.reject(new Error(JSON.stringify(message.error)));
        else pending.resolve(message.result);
        return;
      }
      if (!message.method) return;
      this.events.push(message);
      const handlers = this.handlers.get(message.method) || [];
      for (const handler of handlers) {
        Promise.resolve(handler(message.params)).catch((error) => this.errors.push(error));
      }
    };
  }

  on(method, handler) {
    const handlers = this.handlers.get(method) || [];
    handlers.push(handler);
    this.handlers.set(method, handlers);
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const result = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (result.exceptionDetails) {
      const description = result.exceptionDetails.exception?.description || result.exceptionDetails.text;
      throw new Error(description);
    }
    return result.result.value;
  }
}

async function waitForServer(url) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch (error) {
      await sleep(100);
    }
  }
  throw new Error(`Server tidak siap: ${url}`);
}

async function waitForTarget(port) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await response.json();
      const page = targets.find((target) => target.type === "page" && target.webSocketDebuggerUrl);
      if (page) return page;
    } catch (error) {
      await sleep(100);
    }
  }
  throw new Error("CDP target tidak ditemukan");
}

async function waitFor(cdp, expression, timeoutMs = 12000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (await cdp.evaluate(expression)) return;
    await sleep(50);
  }
  throw new Error(`Wait timeout: ${expression}`);
}

async function installTutorStub(cdp) {
  const state = { calls: 0 };
  cdp.on("Fetch.requestPaused", async (event) => {
    if (!event.request.url.includes("/v1/ai/tutor")) {
      await cdp.send("Fetch.continueRequest", { requestId: event.requestId });
      return;
    }
    if (event.request.method === "OPTIONS") {
      await cdp.send("Fetch.fulfillRequest", {
        requestId: event.requestId,
        responseCode: 204,
        responseHeaders: [
          { name: "Access-Control-Allow-Origin", value: "*" },
          { name: "Access-Control-Allow-Methods", value: "POST, OPTIONS" },
          { name: "Access-Control-Allow-Headers", value: "Content-Type" }
        ]
      });
      return;
    }
    state.calls += 1;
    await cdp.send("Fetch.fulfillRequest", {
      requestId: event.requestId,
      responseCode: 200,
      responseHeaders: [
        { name: "Content-Type", value: "application/json" },
        { name: "Cache-Control", value: "no-store" },
        { name: "Access-Control-Allow-Origin", value: "*" },
        { name: "Access-Control-Allow-Methods", value: "POST, OPTIONS" },
        { name: "Access-Control-Allow-Headers", value: "Content-Type" }
      ],
      body: Buffer.from(JSON.stringify({ ok: true, data: { answer: TUTOR_ANSWER } })).toString("base64")
    });
  });
  await cdp.send("Fetch.enable", {
    patterns: [{ urlPattern: "*v1/ai/tutor*", requestStage: "Request" }]
  });
  return state;
}

async function createSession() {
  const serverPort = await freePort();
  const cdpPort = await freePort();
  const server = spawn(process.execPath, [path.join(ROOT, "dev-server.js")], {
    cwd: ROOT,
    env: { ...process.env, PORT: String(serverPort), AI_BACKEND_ORIGIN: "http://127.0.0.1:9" },
    stdio: "ignore"
  });
  const profile = path.join(os.tmpdir(), `asas-fase3-${process.pid}-${Date.now()}`);
  const baseUrl = `http://127.0.0.1:${serverPort}`;
  let chrome = null;
  let ws = null;
  let cdp = null;
  try {
    await waitForServer(baseUrl);
    chrome = spawn(CHROME, [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      `--user-data-dir=${profile}`,
      `--remote-debugging-port=${cdpPort}`,
      "--window-size=1280,900",
      "about:blank"
    ], { stdio: "ignore" });
    const target = await waitForTarget(cdpPort);
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });
    cdp = new Cdp(ws);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Network.enable");
    await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: "Math.random = () => 0.42;" });
    const tutorStub = await installTutorStub(cdp);
    return {
      cdp,
      baseUrl,
      tutorStub,
      preparedThemes: new Set(),
      assertNoErrors() {
        if (cdp.errors.length) throw cdp.errors[0];
      },
      async close() {
        if (ws && ws.readyState === WebSocket.OPEN) ws.close();
        if (chrome) chrome.kill();
        server.kill();
        await sleep(100);
      }
    };
  } catch (error) {
    if (ws && ws.readyState === WebSocket.OPEN) ws.close();
    if (chrome) chrome.kill();
    server.kill();
    throw error;
  }
}

function readinessForRoute(route) {
  if (route === "#/" || route === "#") return `document.querySelector(".landing-title") !== null`;
  if (route === "#/mapel") return `document.querySelectorAll("[data-subject-card]").length > 0`;
  if (route.includes("/belajar")) return `document.querySelectorAll(".study-tab").length > 0`;
  if (route.includes("/latihan")) return `document.querySelectorAll(".option-btn").length > 0`;
  return `Boolean(document.body.dataset.page)`;
}

async function preparePage(session, options = {}) {
  const { cdp, baseUrl } = session;
  const width = options.width || 1280;
  const height = 900;
  const theme = options.theme === "dark" ? "dark" : "light";
  const route = options.route || "#/";
  const ready = options.ready || readinessForRoute(route);
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width <= 640
  });
  await cdp.send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-color-scheme", value: theme },
      { name: "prefers-reduced-motion", value: "reduce" }
    ]
  });
  if (!session.preparedThemes.has(theme)) {
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await waitFor(cdp, `document.body !== null`);
    await cdp.evaluate(`localStorage.setItem(${JSON.stringify(PREFERENCES_KEY)}, JSON.stringify({subject:"bahasa-jawa",bank:"latihan",mode:"latihan",studySection:"ringkasan",theme:${JSON.stringify(theme)}}))`);
    session.preparedThemes.add(theme);
  }
  await cdp.evaluate(`Object.keys(localStorage).filter((key) => key.startsWith(${JSON.stringify(`${PREFERENCES_KEY}:`)})).forEach((key) => localStorage.removeItem(key))`);
  await cdp.send("Page.navigate", { url: "about:blank" });
  for (let attempt = 0; attempt < 3; attempt += 1) {
    await cdp.send("Page.navigate", { url: `${baseUrl}/${route}` });
    try {
      await waitFor(cdp, `document.body !== null && Boolean(document.body.dataset.page) && (${ready})`, 8000);
      break;
    } catch (error) {
      if (attempt === 2) throw error;
      await sleep(250);
    }
  }
  await sleep(250);
}

async function stabilizeViewport(cdp) {
  await cdp.evaluate(`(() => {
    let style = document.getElementById("fase3-probe-stabilizer");
    if (!style) {
      style = document.createElement("style");
      style.id = "fase3-probe-stabilizer";
      style.textContent = "html { scroll-behavior: auto !important; } *, *::before, *::after { animation-duration: 0s !important; transition-duration: 0s !important; animation-delay: 0ms !important; transition-delay: 0ms !important; }";
      document.head.appendChild(style);
    }
    window.scrollTo(0, 0);
    return document.fonts ? document.fonts.ready.then(() => true) : true;
  })()`);
  await sleep(300);
}

async function evalJson(cdp, expression) {
  const raw = await cdp.evaluate(`JSON.stringify(${expression})`);
  return JSON.parse(raw);
}

async function click(cdp, selector) {
  await cdp.evaluate(`(() => {
    const element = document.querySelector(${JSON.stringify(selector)});
    if (!element) throw new Error("Elemen tidak ditemukan: " + ${JSON.stringify(selector)});
    element.click();
    return true;
  })()`);
}

async function domState(cdp) {
  return evalJson(cdp, `(() => ({
    hash: location.hash,
    page: document.body.dataset.page || "",
    landingHidden: document.getElementById("landingPage").classList.contains("hidden"),
    subjectsHidden: document.getElementById("subjectsPage").classList.contains("hidden"),
    introHidden: document.getElementById("introPage").classList.contains("hidden"),
    modesHidden: document.getElementById("modePage").classList.contains("hidden"),
    roomHidden: document.getElementById("roomContent").classList.contains("hidden"),
    quizHidden: document.getElementById("quizWorkspace").classList.contains("hidden"),
    studyHidden: document.getElementById("studyWorkspace").classList.contains("hidden"),
    resultHidden: document.getElementById("resultView").classList.contains("hidden"),
    reviewHidden: document.getElementById("reviewContainer").classList.contains("hidden"),
    subjectCards: document.querySelectorAll("[data-subject-card]").length,
    optionCount: document.querySelectorAll(".option-btn").length,
    navButtons: document.querySelectorAll(".nav-btn").length,
    aiMessages: document.querySelectorAll(".ai-tutor-message").length,
    aiStubVisible: document.getElementById("aiTutorLog").textContent.includes(${JSON.stringify(TUTOR_ANSWER)}),
    resultText: document.getElementById("resultView").textContent.trim().slice(0, 120),
    themeDark: document.documentElement.classList.contains("dark")
  }))()`);
}

async function finishQuiz(cdp) {
  await waitFor(cdp, `document.querySelector(".option-btn") !== null`);
  await click(cdp, ".option-btn");
  await waitFor(cdp, `document.querySelector(".option-btn.selected") !== null`);
  await click(cdp, "#finishBtn");
  await waitFor(cdp, `!document.getElementById("resultView").classList.contains("hidden")`);
  await sleep(300);
}

async function askTutor(cdp) {
  await cdp.evaluate(`(() => {
    const input = document.getElementById("aiTutorInput");
    input.value = "Apa inti materi ini?";
    document.getElementById("aiTutorForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    return true;
  })()`);
  await waitFor(cdp, `document.getElementById("aiTutorLog").textContent.includes(${JSON.stringify(TUTOR_ANSWER)})`);
  await waitFor(cdp, `document.querySelector(".ai-tutor-typing") === null && document.querySelector(".ai-tutor-skip") === null`);
  await sleep(200);
}

module.exports = {
  CHROME,
  Cdp,
  PREFERENCES_KEY,
  TUTOR_ANSWER,
  askTutor,
  click,
  createSession,
  domState,
  evalJson,
  finishQuiz,
  preparePage,
  sleep,
  stabilizeViewport,
  waitFor
};
