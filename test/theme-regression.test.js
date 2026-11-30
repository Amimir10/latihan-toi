const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const appSource = fs.readFileSync(path.join(root, "app.js"), "utf8");
const questionSource = fs.readFileSync(path.join(root, "questions.js"), "utf8");
const markdownSource = fs.readFileSync(path.join(root, "markdown.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const themes = fs.readFileSync(path.join(root, "styles", "themes.css"), "utf8");
const PREFERENCES_KEY = "asas-gasal-jawa-xi-v1";

function createStorage(initial = {}, throwOnGet = false) {
  const data = new Map(Object.entries(initial));
  return {
    getItem(key) {
      if (throwOnGet) throw new Error("localStorage unavailable");
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
    removeItem(key) {
      data.delete(key);
    },
    clear() {
      data.clear();
    },
    snapshot() {
      return Object.fromEntries(data);
    }
  };
}

function fakeElement(id = "") {
  const classes = new Set();
  const listeners = {};
  return {
    id,
    textContent: "",
    value: "",
    checked: false,
    disabled: false,
    className: "",
    style: {},
    dataset: {},
    children: [],
    files: [],
    classList: {
      add: (...names) => names.forEach((name) => classes.add(name)),
      remove: (...names) => names.forEach((name) => classes.delete(name)),
      contains: (name) => classes.has(name),
      toggle: (name, force) => {
        const enabled = force === undefined ? !classes.has(name) : !!force;
        if (enabled) classes.add(name);
        else classes.delete(name);
        return enabled;
      }
    },
    addEventListener(type, handler) {
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push(handler);
    },
    removeEventListener(type, handler) {
      if (!listeners[type]) return;
      listeners[type] = listeners[type].filter((item) => item !== handler);
    },
    emit(type, event = {}) {
      (listeners[type] || []).forEach((handler) => handler({ type, target: this, preventDefault() {}, ...event }));
    },
    appendChild(child) {
      this.children.push(child);
      return child;
    },
    removeChild(child) {
      const index = this.children.indexOf(child);
      if (index >= 0) this.children.splice(index, 1);
      return child;
    },
    replaceChildren(...nodes) {
      this.children.length = 0;
      nodes.forEach((node) => this.appendChild(node));
    },
    insertAdjacentHTML() {},
    setAttribute() {},
    removeAttribute() {},
    getAttribute() {
      return null;
    },
    focus() {},
    blur() {},
    click() {
      this.emit("click");
    },
    closest() {
      return null;
    },
    remove() {},
    scrollIntoView() {},
    getBoundingClientRect() {
      return { top: 0, left: 0, width: 0, height: 0 };
    },
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    },
    set innerHTML(value) {
      this._innerHTML = String(value);
      if (value === "") this.children.length = 0;
    },
    get innerHTML() {
      return this._innerHTML || "";
    }
  };
}

function loadApp(options = {}) {
  const elements = new Map();
  const documentElement = fakeElement("html");
  const body = fakeElement("body");
  const storage = options.storage || createStorage(
    options.preferences ? { [PREFERENCES_KEY]: JSON.stringify(options.preferences) } : {},
    options.storageThrows
  );
  const mediaListeners = [];
  const mediaQuery = {
    media: "(prefers-color-scheme: dark)",
    matches: !!options.systemDark,
    addEventListener(type, handler) {
      if (type === "change") mediaListeners.push(handler);
    },
    removeEventListener(type, handler) {
      const index = mediaListeners.indexOf(handler);
      if (index >= 0) mediaListeners.splice(index, 1);
    },
    addListener(handler) {
      mediaListeners.push(handler);
    },
    removeListener(handler) {
      const index = mediaListeners.indexOf(handler);
      if (index >= 0) mediaListeners.splice(index, 1);
    }
  };
  const matchMedia = (query) => (query.includes("prefers-color-scheme") ? mediaQuery : {
    media: query,
    matches: false,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {}
  });
  const document = {
    documentElement,
    body,
    head: fakeElement("head"),
    title: "Ruang Latihan ASAS",
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, fakeElement(id));
      return elements.get(id);
    },
    querySelector(selector) {
      return selector === ".topbar" ? this.getElementById("topbar") : null;
    },
    querySelectorAll() {
      return [];
    },
    createElement(tag) {
      return fakeElement(tag);
    },
    addEventListener() {},
    removeEventListener() {}
  };
  const window = {
    location: { protocol: "http:", hostname: "127.0.0.1", hash: "", search: "", href: "http://127.0.0.1/" },
    history: { pushState() {}, replaceState() {} },
    addEventListener() {},
    removeEventListener() {},
    matchMedia,
    setTimeout: () => 0,
    clearTimeout() {},
    setInterval: () => 0,
    clearInterval() {},
    confirm: () => true,
    alert() {},
    open: () => null,
    fetch: async () => ({ ok: false, status: 503, json: async () => ({}) })
  };
  const sandbox = {
    console: { log() {}, warn() {}, error() {} },
    setTimeout: () => 0,
    clearTimeout() {},
    setInterval: () => 0,
    clearInterval() {},
    URL,
    URLSearchParams,
    localStorage: storage,
    matchMedia,
    document,
    window
  };
  vm.runInNewContext(questionSource, sandbox, { filename: "questions.js" });
  vm.runInNewContext(markdownSource, sandbox, { filename: "markdown.js" });
  vm.runInNewContext(appSource, sandbox, { filename: "app.js" });
  return {
    document,
    documentElement,
    body,
    storage,
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIcon: document.getElementById("themeIcon"),
    themeLabel: document.getElementById("themeLabel"),
    setSystemDark(matches) {
      mediaQuery.matches = matches;
      mediaListeners.slice().forEach((handler) => handler({ matches }));
    }
  };
}

test("HTML tidak memaksa class light dan mengonfigurasi darkMode class Tailwind setelah CDN", () => {
  assert.doesNotMatch(html, /<html[^>]*\bclass="[^"]*\blight\b/);
  assert.match(html, /tailwind\.config[\s\S]{0,200}darkMode:\s*["']class["']/);
  assert.ok(html.indexOf("cdn.tailwindcss.com") < html.indexOf("tailwind.config"));
});

test("CSS tema gelap hanya aktif lewat class dark", () => {
  assert.doesNotMatch(themes, /prefers-color-scheme/);
  assert.match(themes, /:is\(html\.dark,\s*body\.dark\)/);
});

test("tanpa preferensi tersimpan, tema terang dipakai", () => {
  const app = loadApp({ systemDark: true });
  assert.equal(app.documentElement.classList.contains("dark"), false);
  assert.equal(app.documentElement.classList.contains("light"), true);
  assert.equal(app.body.classList.contains("dark"), false);
  assert.equal(app.themeIcon.textContent, "☾");
  assert.equal(app.themeLabel.textContent, "Gelap");
});

test("preferensi light tetap terang", () => {
  const app = loadApp({ systemDark: true, preferences: { theme: "light" } });
  assert.equal(app.documentElement.classList.contains("dark"), false);
  assert.equal(app.documentElement.classList.contains("light"), true);
  assert.equal(app.body.classList.contains("dark"), false);
  assert.equal(app.themeIcon.textContent, "☾");
  assert.equal(app.themeLabel.textContent, "Gelap");
});

test("preferensi dark menang atas prefers-color-scheme light", () => {
  const app = loadApp({ systemDark: false, preferences: { theme: "dark" } });
  assert.equal(app.documentElement.classList.contains("dark"), true);
  assert.equal(app.documentElement.classList.contains("light"), false);
  assert.equal(app.body.classList.contains("dark"), true);
});

test("toggle pertama menyimpan tema gelap", () => {
  const app = loadApp({ systemDark: true });
  app.themeToggleBtn.emit("click");
  let saved = JSON.parse(app.storage.getItem(PREFERENCES_KEY));
  assert.equal(saved.theme, "dark");
  assert.equal(app.documentElement.classList.contains("dark"), true);
  assert.equal(app.documentElement.classList.contains("light"), false);
  app.themeToggleBtn.emit("click");
  saved = JSON.parse(app.storage.getItem(PREFERENCES_KEY));
  assert.equal(saved.theme, "light");
  assert.equal(app.documentElement.classList.contains("dark"), false);
  assert.equal(app.documentElement.classList.contains("light"), true);
});

test("perubahan sistem tidak mengubah tema otomatis", () => {
  const systemApp = loadApp({ systemDark: false });
  systemApp.setSystemDark(true);
  assert.equal(systemApp.documentElement.classList.contains("dark"), false);
});

test("localStorage gagal tidak membuat toggle tema melempar", () => {
  const app = loadApp({ storageThrows: true });
  assert.doesNotThrow(() => app.themeToggleBtn.emit("click"));
  assert.equal(app.documentElement.classList.contains("dark"), true);
});
