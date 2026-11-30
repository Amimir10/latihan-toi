const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const html = read("index.html");
const app = read("app.js");
const baseCss = read("styles/base.css");

function matches(source, pattern) {
  return source.match(pattern) || [];
}

function tagsWithAttribute(source, tag, attribute) {
  const tagPattern = new RegExp(`<${tag}\\b[^>]*>`, "g");
  return matches(source, tagPattern).filter((element) => new RegExp(`\\b${attribute}\\b`).test(element));
}

test("Fase 2 mempertahankan hook shell yang dipakai JS dan CSS", () => {
  const ids = [
    "themeToggleBtn",
    "themeIcon",
    "themeLabel",
    "creatorLoginBtn",
    "creatorBadge",
    "scheduleDateBadge",
    "landingPage",
    "subjectsPage",
    "introPage",
    "modePage",
    "mainNav",
    "examTopbar",
    "roomContent",
    "landingStartBtn",
    "introStartBtn",
    "subjectCardGrid",
    "subjectCountFlow",
    "subjectGrid",
    "subjectMenuBtn",
    "activeSubjectName",
    "activeSubjectHari",
    "modeStudyBtn",
    "modePracticeBtn",
    "studyWorkspace",
    "aiTutorPanel",
    "quizWorkspace",
    "questionNavPanel",
    "mobileNavSheet",
    "resultView",
    "footerTitle",
    "footerNote"
  ];

  for (const id of ids) {
    assert.match(html, new RegExp(`id="${id}"`), `Hook ID ${id} harus ada`);
  }

  const staticDataAttributes = [
    "data-flow-nav",
    "data-flow-mode",
    "data-flow-scroll",
    "data-quiz-action",
    "data-close-mobile-nav"
  ];
  for (const attribute of staticDataAttributes) {
    assert.match(html, new RegExp(`\\b${attribute}\\b`), `Hook static ${attribute} harus ada`);
  }

  const dynamicDataAttributes = [
    "data-subject-card",
    "data-subject-id"
  ];
  for (const attribute of dynamicDataAttributes) {
    assert.match(app, new RegExp(`\\b${attribute}=`), `Hook dinamis ${attribute} harus ada`);
  }

  const classes = [
    "topbar",
    "paper-grain",
    "mode-sweep",
    "flow-page",
    "subjects-page",
    "subjects-toolbar",
    "summary-strip",
    "subject-card-grid",
    "question-nav-panel",
    "mobile-sheet",
    "modal-backdrop",
    "modal-sheet",
    "result-actions",
    "ink-btn",
    "field-input",
    "section-title",
    "eyebrow",
    "sheet",
    "landing-title"
  ];
  for (const className of classes) {
    assert.ok(html.includes(className), `Hook class ${className} harus ada`);
  }
});

test("Struktur shell memakai header, main, dan footer yang jelas", () => {
  assert.equal(matches(html, /<header\s+class="topbar"/g).length, 1);
  assert.equal(matches(html, /<main\b/g).length, 1);
  assert.equal(matches(html, /<footer\b/g).length, 1);
  assert.match(html, /<main\b[^>]*\bid="mainContent"[^>]*>/);
  assert.match(html, /<main\b[^>]*\btabindex="-1"[^>]*>/);
  assert.match(html, /<main\b[^>]*\baria-labelledby="appTitle"[^>]*>/);
});

test("Skip link menjadi elemen fokus pertama dan menuju mainContent", () => {
  const skipLink = /<a\b[^>]*class="[^"]*\bskip-link\b[^"]*"[^>]*href="#mainContent"[^>]*>[\s\S]*?Lewati ke konten utama[\s\S]*?<\/a>|<a\b[^>]*href="#mainContent"[^>]*class="[^"]*\bskip-link\b[^"]*"[^>]*>[\s\S]*?Lewati ke konten utama[\s\S]*?<\/a>/;
  assert.match(html, skipLink);
  assert.ok(html.search(skipLink) < html.indexOf('<header class="topbar"'));

  const body = html.slice(html.indexOf("<body"));
  const focusable = /<(?:a|button|input|select|textarea|summary)\b|<[^>]+tabindex="(?:0|-?[1-9]\d*)"/;
  const firstFocusableIndex = body.search(focusable);
  assert.notEqual(firstFocusableIndex, -1, "Harus ada elemen focusable");
  assert.equal(body.search(skipLink), firstFocusableIndex, "Skip link harus menjadi elemen fokus pertama");
  assert.doesNotMatch(html, /tabindex="[1-9]\d*"/);
});

test("Skip link tidak mengubah hash routing aplikasi", () => {
  const handler = app.match(/querySelector\(["']\.skip-link["']\)[\s\S]{0,700}?\}\);/);
  assert.ok(handler, "Harus ada handler klik skip link di app.js");
  assert.match(handler[0], /preventDefault\(\)/);
  assert.match(handler[0], /mainContent/);
  assert.match(handler[0], /\.focus\(\)/);
});

test("Satu h1 dan hierarki heading tidak meloncat", () => {
  const levels = matches(html, /<h([1-6])\b/g).map((heading) => Number(heading.match(/<h([1-6])/)[1]));
  assert.ok(levels.length > 0, "Harus ada heading");
  assert.equal(levels[0], 1, "Heading pertama harus h1");
  assert.equal(levels.filter((level) => level === 1).length, 1, "Harus tepat satu h1");

  for (let index = 1; index < levels.length; index += 1) {
    assert.ok(levels[index] <= levels[index - 1] + 1, `Heading tidak boleh meloncat di indeks ${index}`);
  }

  assert.match(html, /<h1\b[^>]*id="appTitle"/);
  assert.match(html, /<h2\b[^>]*class="[^"]*\blanding-title\b/);
  assert.match(read("style.css"), /\.landing-title\s*\{/);
});

test("Landmark navigasi dan aside utama memiliki nama aksesibel", () => {
  for (const nav of tagsWithAttribute(html, "nav", "class")) {
    assert.ok(/\b(?:aria-label|aria-labelledby)=/.test(nav), `Nav harus punya nama: ${nav}`);
  }

  assert.match(html, /<aside\b[^>]*id="questionNavPanel"[^>]*aria-labelledby="questionNavTitle"/);
  assert.match(html, /<p\b[^>]*id="questionNavTitle"/);
});

test("Role dialog existing memiliki nama aksesibel", () => {
  const dialogs = matches(html, /<[^>]+\brole="dialog"[^>]*>/g);
  assert.ok(dialogs.length > 0, "Harus ada dialog existing");
  for (const dialog of dialogs) {
    assert.ok(/\b(?:aria-label|aria-labelledby)=/.test(dialog), `Dialog harus punya nama: ${dialog}`);
  }
});

test("FLOW_PAGE_IDS sinkron dengan section flow-page dan toggle hidden", () => {
  const block = app.match(/FLOW_PAGE_IDS\s*=\s*\{([\s\S]*?)\}/);
  assert.ok(block, "FLOW_PAGE_IDS harus ada di app.js");

  const ids = matches(block[1], /"([A-Za-z]+Page)"/g).map((entry) => entry.slice(1, -1));
  assert.ok(ids.length >= 4, "FLOW_PAGE_IDS harus memuat empat halaman");

  for (const id of ids) {
    const section = html.match(new RegExp(`<section\\b[^>]*\\bid="${id}"[^>]*>`));
    assert.ok(section, `Bagian #${id} harus ada`);
    assert.match(section[0], /\bflow-page\b/);
  }

  assert.match(app, /function\s+renderAppPage\s*\([\s\S]*?classList\.toggle\("hidden"/);
});

test("ID unik dan urutan script tidak berubah", () => {
  const ids = matches(html, /\bid="([^"]+)"/g).map((entry) => entry.slice(4, -1));
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  assert.deepEqual(duplicates, [], "Semua ID harus unik");

  const scripts = ["markdown.js", "questions.js", "aiTutor.js", "app.js"];
  let previous = -1;
  for (const script of scripts) {
    const index = html.indexOf(`${script}?v=`);
    assert.notEqual(index, -1, `Script ${script} dengan cache buster harus ada`);
    assert.ok(index > previous, `Script ${script} harus setelah script sebelumnya`);
    previous = index;
  }
});

test("CSS skip link menyediakan state tersembunyi dan fokus tanpa important", () => {
  assert.match(baseCss, /^@layer\s+base\s*;/);
  assert.match(baseCss, /\.skip-link\s*\{/);
  assert.match(baseCss, /\.skip-link:focus-visible\s*\{/);
  assert.doesNotMatch(baseCss, /!important/);
});
