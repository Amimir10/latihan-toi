const fs = require("node:fs");
const path = require("node:path");
const browser = require("./fase3-browser");

const BASELINE_FILE = path.join(__dirname, "..", "fixtures", "fase3-interaction-baseline.json");
const STUB_CONTRACT = "Fetch.fulfillRequest";
const STUB_ENDPOINT = "/v1/ai/tutor";
const TUTOR_INPUT_ID = "aiTutorInput";
const FINISH_BUTTON_ID = "finishBtn";
const RESULT_VIEW_ID = "resultView";
const VIEWPORTS = [375, 640, 768, 1280];
const THEMES = ["light", "dark"];

async function pageState(cdp) {
  return browser.evalJson(cdp, `(() => ({
    hash: location.hash,
    page: document.body.dataset.page || "",
    landingHidden: document.getElementById("landingPage").classList.contains("hidden"),
    subjectsHidden: document.getElementById("subjectsPage").classList.contains("hidden"),
    introHidden: document.getElementById("introPage").classList.contains("hidden"),
    modesHidden: document.getElementById("modePage").classList.contains("hidden"),
    roomHidden: document.getElementById("roomContent").classList.contains("hidden"),
    quizHidden: document.getElementById("quizWorkspace").classList.contains("hidden"),
    resultHidden: document.getElementById("resultView").classList.contains("hidden"),
    reviewHidden: document.getElementById("reviewContainer").classList.contains("hidden"),
    aiMessages: document.querySelectorAll(".ai-tutor-message").length,
    aiStubVisible: document.getElementById("aiTutorLog").textContent.includes(${JSON.stringify(browser.TUTOR_ANSWER)}),
    optionCount: document.querySelectorAll(".option-btn").length,
    selectedOption: document.querySelector(".option-btn.selected")?.textContent.trim().slice(0, 40) || "",
    questionText: document.getElementById("questionText")?.textContent.trim().slice(0, 80) || ""
  }))()`);
}

function assertResultTransition(record) {
  const before = record.resultTransition.before;
  const afterFinish = record.resultTransition.afterFinish;
  const afterBack = record.resultTransition.afterBack;
  if (before.resultHidden !== true || before.quizHidden !== false) throw new Error("Sebelum hasil, kuis harus tampil");
  if (afterFinish.resultHidden !== false || afterFinish.quizHidden !== true) throw new Error("Sesudah hasil, hasil harus tampil dan kuis tersembunyi");
  if (afterBack.page !== "modes" || afterBack.hash !== "#/mapel/bahasa-jawa/mode" || afterBack.modesHidden !== false) {
    throw new Error("Tombol hasil harus kembali ke pilihan mode");
  }
}

async function submitTutor(cdp) {
  await cdp.evaluate(`(() => {
    const input = document.getElementById(${JSON.stringify(TUTOR_INPUT_ID)});
    input.value = "Apa inti materi ini?";
    document.getElementById("aiTutorForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    return true;
  })()`);
  await browser.waitFor(cdp, `document.getElementById("aiTutorLog").textContent.includes(${JSON.stringify(browser.TUTOR_ANSWER)})`);
  await browser.waitFor(cdp, `document.querySelector(".ai-tutor-typing") === null && document.querySelector(".ai-tutor-skip") === null`);
}

async function runScenario(session, width, theme) {
  const cdp = session.cdp;
  const startCalls = session.tutorStub.calls;
  await browser.preparePage(session, { route: "#/", width, theme });
  const steps = [];
  const record = async (name) => {
    steps.push({ name, state: await pageState(cdp) });
  };

  await record("landing");
  await browser.click(cdp, "#landingStartBtn");
  await browser.waitFor(cdp, `location.hash === "#/mapel"`);
  await record("mapel");

  await browser.click(cdp, '[data-subject-card="bahasa-jawa"]');
  await browser.waitFor(cdp, `location.hash === "#/mapel/bahasa-jawa"`);
  await record("intro");

  await browser.click(cdp, "#introStartBtn");
  await browser.waitFor(cdp, `location.hash === "#/mapel/bahasa-jawa/mode"`);
  await record("modes");

  await browser.click(cdp, '[data-flow-mode="latihan"]');
  await browser.waitFor(cdp, `location.hash === "#/ruang/bahasa-jawa/latihan" && !document.getElementById("quizWorkspace").classList.contains("hidden")`);
  await record("latihan");

  await submitTutor(cdp);
  await record("tutor");

  await browser.click(cdp, ".option-btn");
  await browser.waitFor(cdp, `document.querySelector(".option-btn.selected") !== null`);
  await record("jawab");

  const questionBefore = await pageState(cdp);
  await browser.click(cdp, '[data-quiz-action="next"]');
  await browser.waitFor(cdp, `document.querySelectorAll(".nav-btn.current")[0]?.dataset.index === "1"`);
  const questionAfter = await pageState(cdp);
  steps.push({ name: "navigasiSoal", before: questionBefore.questionText, after: questionAfter.questionText });

  const before = await pageState(cdp);
  await browser.click(cdp, `#${FINISH_BUTTON_ID}`);
  await browser.waitFor(cdp, `!document.getElementById(${JSON.stringify(RESULT_VIEW_ID)}).classList.contains("hidden")`);
  const afterFinish = await pageState(cdp);
  await browser.click(cdp, "#backBtn");
  await browser.waitFor(cdp, `location.hash === "#/mapel/bahasa-jawa/mode" && !document.getElementById("modePage").classList.contains("hidden")`);
  const afterBack = await pageState(cdp);
  const scenario = {
    name: `interaksi@${width}@${theme}`,
    width,
    theme,
    stubEndpoint: STUB_ENDPOINT,
    stubContract: STUB_CONTRACT,
    tutorInput: TUTOR_INPUT_ID,
    finishButton: FINISH_BUTTON_ID,
    resultView: RESULT_VIEW_ID,
    steps,
    resultTransition: { before, afterFinish, afterBack },
    tutorCalls: session.tutorStub.calls - startCalls
  };
  assertResultTransition(scenario);
  if (scenario.tutorCalls !== 1) throw new Error("AI Tutor harus memakai satu stub deterministik per skenario");
  if (!afterFinish.aiStubVisible) throw new Error("Hasil tutor stub tidak terlihat");
  return scenario;
}

async function capture() {
  const session = await browser.createSession();
  const scenarios = [];
  try {
    for (const theme of THEMES) {
      for (const width of VIEWPORTS) scenarios.push(await runScenario(session, width, theme));
    }
    session.assertNoErrors();
    const payload = { phase: "fase2", viewports: VIEWPORTS, themes: THEMES, scenarios };
    fs.writeFileSync(BASELINE_FILE, `${JSON.stringify(payload, null, 2)}\n`);
    process.stdout.write(`${JSON.stringify({ mode: "capture", scenarios: scenarios.length, file: BASELINE_FILE })}\n`);
  } finally {
    await session.close();
  }
}

function compareValues(baseline, current, pathParts, mismatches) {
  if (Array.isArray(baseline) || Array.isArray(current)) {
    if (!Array.isArray(baseline) || !Array.isArray(current) || baseline.length !== current.length) {
      mismatches.push({ path: pathParts.join("."), baseline, current });
      return;
    }
    baseline.forEach((item, index) => compareValues(item, current[index], pathParts.concat(index), mismatches));
    return;
  }
  if (baseline && current && typeof baseline === "object" && typeof current === "object") {
    for (const key of new Set([...Object.keys(baseline), ...Object.keys(current)])) {
      compareValues(baseline[key], current[key], pathParts.concat(key), mismatches);
    }
    return;
  }
  if (baseline !== current) mismatches.push({ path: pathParts.join("."), baseline, current });
}

async function compare() {
  const baseline = JSON.parse(fs.readFileSync(BASELINE_FILE, "utf8"));
  const session = await browser.createSession();
  const mismatches = [];
  try {
    for (const expected of baseline.scenarios) {
      process.stderr.write(`COMPARE ${expected.name}\n`);
      const current = await runScenario(session, expected.width, expected.theme);
      compareValues(expected, current, [expected.name], mismatches);
    }
    session.assertNoErrors();
    const ok = mismatches.length === 0;
    process.stdout.write(`${JSON.stringify({ mode: "compare", ok, scenarios: baseline.scenarios.length, mismatches: mismatches.slice(0, 20), mismatchCount: mismatches.length })}\n`);
    if (!ok) process.exitCode = 1;
  } finally {
    await session.close();
  }
}

async function main() {
  const mode = process.argv[2] || "--compare";
  if (mode === "--capture") await capture();
  else if (mode === "--compare") await compare();
  else throw new Error(`Mode tidak dikenal: ${mode}`);
}

main().catch((error) => {
  process.stderr.write(`${error.stack || error.message}\n`);
  process.exitCode = 1;
});
