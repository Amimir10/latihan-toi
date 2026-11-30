const fs = require("node:fs");
const path = require("node:path");
const browser = require("./fase3-browser");

const BASELINE_FILE = path.join(__dirname, "..", "fixtures", "fase3-style-baseline.json");
const VIEWPORTS = [375, 640, 768, 1280];
const THEMES = ["light", "dark"];
const ROUTES = [
  { name: "landing", route: "#/" },
  { name: "mapel", route: "#/mapel" },
  { name: "belajar", route: "#/ruang/bahasa-jawa/belajar", tutor: true },
  { name: "latihan", route: "#/ruang/bahasa-jawa/latihan", tutor: true },
  { name: "hasil", route: "#/ruang/bahasa-jawa/latihan", result: true }
];
const PROPERTIES = [
  "display",
  "position",
  "visibility",
  "opacity",
  "fontFamily",
  "fontSize",
  "fontWeight",
  "lineHeight",
  "letterSpacing",
  "color",
  "backgroundColor",
  "borderColor",
  "borderTopWidth",
  "borderRadius",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "marginTop",
  "marginRight",
  "marginBottom",
  "marginLeft",
  "gap",
  "gridTemplateColumns",
  "width",
  "height",
  "maxWidth",
  "minWidth",
  "textAlign",
  "alignItems",
  "justifyContent",
  "overflow",
  "zIndex",
  "boxShadow",
  "transform"
];
const TOKENS = ["--surface-page", "--surface-card", "--ink", "--accent", "--border", "--shadow"];
const SELECTORS = [
  "h1#appTitle",
  "h2.landing-title",
  ".topbar",
  ".sheet",
  ".ink-btn",
  ".subjects-page",
  ".summary-strip",
  ".subjects-toolbar",
  ".day-tab",
  ".subject-filter",
  ".summary-bar",
  ".subject-card-grid",
  "#mainNav",
  "#examTopbar",
  ".question-nav-panel",
  ".quiz-workspace",
  ".result-view",
  ".result-actions",
  ".field-input",
  ".section-title",
  ".eyebrow",
  "[data-subject-card]",
  ".subject-card-visible",
  ".nav-btn",
  ".option-btn",
  ".ai-tutor-message",
  ".ai-tutor-message-body",
  ".result-actions .ink-btn",
  ".result-badge",
  ".stat-card",
  ".review-card"
];

async function collectStyle(cdp) {
  return browser.evalJson(cdp, `(() => {
    const properties = ${JSON.stringify(PROPERTIES)};
    const selectors = ${JSON.stringify(SELECTORS)};
    const tokens = ${JSON.stringify(TOKENS)};
    const rootStyle = getComputedStyle(document.documentElement);
    const result = {
      tokens: Object.fromEntries(tokens.map((name) => [name, rootStyle.getPropertyValue(name).trim()])),
      selectors: {}
    };
    for (const selector of selectors) {
      result.selectors[selector] = Array.from(document.querySelectorAll(selector)).slice(0, 3).map((node) => {
        const style = getComputedStyle(node);
        const values = {};
        for (const property of properties) values[property] = style[property];
        const rect = node.getBoundingClientRect();
        values.__box = [
          Math.round((rect.x + window.scrollX) * 100) / 100,
          Math.round((rect.y + window.scrollY) * 100) / 100,
          Math.round(rect.width * 100) / 100,
          Math.round(rect.height * 100) / 100
        ];
        return values;
      });
    }
    return result;
  })()`);
}

async function capture() {
  const session = await browser.createSession();
  const scenarios = [];
  try {
    for (const theme of THEMES) {
      for (const width of VIEWPORTS) {
        for (const route of ROUTES) {
          process.stderr.write(`CAPTURE ${route.name}@${width}@${theme}\n`);
          await browser.preparePage(session, { route: route.route, width, theme });
          if (route.tutor) await browser.askTutor(session.cdp);
          if (route.result) await browser.finishQuiz(session.cdp);
          await browser.stabilizeViewport(session.cdp);
          const entry = {
            name: `${route.name}@${width}@${theme}`,
            route: route.route,
            width,
            theme,
            state: await browser.domState(session.cdp),
            style: await collectStyle(session.cdp)
          };
          scenarios.push(entry);
        }
      }
    }
    session.assertNoErrors();
    const payload = { phase: "fase2", selectors: SELECTORS, properties: PROPERTIES, scenarios };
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
      await browser.preparePage(session, {
        route: expected.route,
        width: expected.width,
        theme: expected.theme
      });
      if (expected.name.startsWith("belajar@") || expected.name.startsWith("latihan@")) {
        await browser.askTutor(session.cdp);
      }
      if (expected.name.startsWith("hasil@")) await browser.finishQuiz(session.cdp);
      await browser.stabilizeViewport(session.cdp);
      const current = {
        state: await browser.domState(session.cdp),
        style: await collectStyle(session.cdp)
      };
      compareValues({ state: expected.state, style: expected.style }, current, [expected.name], mismatches);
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
