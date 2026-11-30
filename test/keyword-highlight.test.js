const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const app = read("app.js");
const html = read("index.html");
const legacy = read("style.css");
const components = read("styles/components.css");
const themes = read("styles/themes.css");

function section(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  assert.notEqual(start, -1, `Penanda awal tidak ditemukan: ${startMarker}`);
  const end = source.indexOf(endMarker, start + startMarker.length);
  assert.notEqual(end, -1, `Penanda akhir tidak ditemukan: ${endMarker}`);
  return source.slice(start, end);
}

function loadKeyTermCore(subject = "bahasa-jawa") {
  const entries = section(app, "function glossaryFor(", "\n  function renderKeyTerms(");
  const finder = section(app, "function findGlossaryTerms(", "\n  function currentBedahQuestion(");
  const glossary = {
    guru: "Pendidik",
    "Jaman Edan": "Masa penuh tipu daya",
    "c++": "Bahasa pemrograman"
  };
  const subjectGlossaries = {
    "bahasa-jawa": glossary,
    pjok: { Offside: "Posisi pemain di wilayah lawan", FITT: "Pedoman frekuensi, intensitas, waktu, dan jenis latihan" }
  };
  return vm.runInNewContext(`${entries}\n${finder}\n({ keyTermEntries, keyTermRanges, findGlossaryTerms });`, {
    GLOSSARY: glossary,
    SUBJECT_GLOSSARY: subjectGlossaries,
    state: { subject },
    studyModules: () => ({ useGlobalGlossary: false }),
    escapeRegExp: (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  });
}

function loadBrowserData() {
  const browser = {};
  const context = vm.createContext({ window: browser });
  vm.runInContext(read("questions.js"), context);
  vm.runInContext(read("content-import.js"), context);
  return browser;
}

function tokenBlock(block, name) {
  const match = block.match(new RegExp(`--${name}:\\s*([^;]+);`));
  assert.ok(match, `Token --${name} tidak ditemukan`);
  return match[1].trim();
}

function parseColor(value) {
  const hex = value.match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16));
  }
  const rgb = value.match(/^rgb\(\s*(\d+)\s+(\d+)\s+(\d+)\s*\/\s*([\d.]+)\s*\)$/);
  assert.ok(rgb, `Warna tidak dapat dibaca: ${value}`);
  return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3]), Number(rgb[4])];
}

function blend(foreground, background) {
  const fg = parseColor(foreground);
  const bg = parseColor(background);
  const alpha = fg.length === 4 ? fg[3] : 1;
  return [0, 1, 2].map((i) => Math.round(fg[i] * alpha + bg[i] * (1 - alpha)));
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((value) => {
    const channel = value / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground, background) {
  const a = luminance(parseColor(foreground));
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

test("keyTermEntries memakai keyTerms soal bila tersedia", () => {
  const { keyTermEntries } = loadKeyTermCore();
  const entries = keyTermEntries("Guru lagu", ["Tembung", { term: "Guru", meaning: "Pendidik" }]);
  assert.deepEqual(entries.map((entry) => entry.term), ["Tembung", "Guru"]);
  assert.equal(entries.find((entry) => entry.term === "Guru").meaning, "Pendidik");
});

test("keyTermEntries memakai GLOSSARY mapel aktif saat keyTerms kosong", () => {
  const { keyTermEntries, findGlossaryTerms } = loadKeyTermCore();
  const text = "Aku dadi guru ing Jaman Edan.";
  assert.deepEqual(findGlossaryTerms(text).map((entry) => entry.term), ["Jaman Edan", "guru"]);
  assert.deepEqual(keyTermEntries(text, []).map((entry) => entry.term), ["Jaman Edan", "guru"]);
});

test("keyTermRanges cocok kata utuh Unicode tanpa mempedulikan huruf", () => {
  const { keyTermRanges } = loadKeyTermCore();
  const entries = [{ term: "guru", meaning: "Pendidik" }];
  const upper = keyTermRanges("GURU lan guruku.", entries, new Set());
  const lower = keyTermRanges("dadi guru.", entries, new Set());
  assert.deepEqual(upper.map((range) => range.match), ["GURU"]);
  assert.deepEqual(lower.map((range) => range.match), ["guru"]);
});

test("keyTermRanges memilih istilah terpanjang saat tumpang tindih", () => {
  const { keyTermRanges } = loadKeyTermCore();
  const ranges = keyTermRanges("guru wilangan iku guru", [
    { term: "guru", meaning: "Pendidik" },
    { term: "guru wilangan", meaning: "Aturan jumlah suku kata" }
  ], new Set());
  assert.deepEqual(ranges.map((range) => range.match), ["guru wilangan"]);
});

test("keyTermRanges meng-escape karakter regex pada istilah", () => {
  const { keyTermRanges } = loadKeyTermCore();
  const ranges = keyTermRanges("Aku sinau C++ dina iki.", [{ term: "C++", meaning: "Bahasa pemrograman" }], new Set());
  assert.deepEqual(ranges.map((range) => range.match), ["C++"]);
});

test("keyTermRanges hanya menyorot sekali per istilah per paragraf", () => {
  const { keyTermRanges } = loadKeyTermCore();
  const seen = new Set();
  const first = keyTermRanges("guru lan guru", [{ term: "guru", meaning: "Pendidik" }], seen);
  const second = keyTermRanges("guru maneh", [{ term: "guru", meaning: "Pendidik" }], seen);
  assert.equal(first.length, 1);
  assert.equal(second.length, 0);
});

test("renderKeyTerms tidak menandai kode, tautan, atau judul", () => {
  const render = section(app, "function renderKeyTerms(", "\n  function showTermPopover(");
  assert.match(render, /closest\(["']code, pre, a, h1, h2, h3, h4, h5, h6, mark["']\)/);
  assert.match(render, /setAttribute\(["']tabindex["'],\s*["']0["']\)/);
  assert.match(render, /setAttribute\(["']role["'],\s*["']button["']\)/);
  assert.match(render, /setAttribute\(["']aria-label["']/);
  assert.match(render, /setAttribute\(["']data-term["']/);
  assert.match(render, /keyTermRanges\(/);
  assert.match(render, /WeakMap\(\)/);
  assert.doesNotMatch(render, /new RegExp\(`\(\$\{entries/);
});

test("gaya sorotan pindah ke components.css dengan isyarat non-warna", () => {
  assert.doesNotMatch(legacy, /\.key-term-mark(?![\w-])/);
  assert.doesNotMatch(legacy, /\.key-term-mark-strong/);
  const base = section(components, "mark.key-term-mark,\nmark.key-term-mark-strong {", "\n}\nmark.key-term-mark-strong {");
  const strong = section(components, "mark.key-term-mark-strong {", "\nmark.key-term-mark:hover");
  const focus = section(components, "mark.key-term-mark:focus-visible", "\n}");
  assert.match(base, /padding:\s*0 2px/);
  assert.match(base, /border-radius:\s*4px/);
  assert.match(base, /box-decoration-break:\s*clone/);
  assert.match(base, /-webkit-box-decoration-break:\s*clone/);
  assert.match(base, /text-decoration-line:\s*underline/);
  assert.match(base, /text-decoration-style:\s*dotted/);
  assert.match(base, /background:\s*var\(--state-accent-soft\)/);
  assert.match(base, /color:\s*var\(--text-primary\)/);
  assert.match(strong, /background:\s*var\(--state-warning-soft\)/);
  assert.match(strong, /text-decoration-style:\s*solid/);
  assert.match(strong, /font-weight:\s*700/);
  assert.match(components, /mark\.key-term-mark:hover/);
  assert.match(focus, /outline:\s*2px solid var\(--focus-ring\)/);
  assert.doesNotMatch(base + strong + focus, /#[0-9a-fA-F]{3,8}/);
  assert.doesNotMatch(components, /!important/);
});

test("kontras sorotan memenuhi 4.5:1 di tema terang dan gelap", () => {
  const light = section(themes, ":root {", "\n}\n\nhtml.light");
  const dark = section(themes, ":is(html.dark, body.dark) {", "\n}\n\n:root,");
  for (const block of [light, dark]) {
    const text = tokenBlock(block, "text-primary");
    const base = tokenBlock(block, "surface-raised");
    const normal = blend(tokenBlock(block, "state-accent-soft"), base);
    const strong = blend(tokenBlock(block, "state-warning-soft"), base);
    assert.ok(contrast(text, normal) >= 4.5, `Normal kurang kontras: ${contrast(text, normal)}`);
    assert.ok(contrast(text, strong) >= 4.5, `Strong kurang kontras: ${contrast(text, strong)}`);
  }
});

test("toggle sorotan tersimpan dan aria-pressed selalu sinkron", () => {
  const load = section(app, "function loadPreferences()", "\n  function savePreferences()");
  const save = section(app, "function savePreferences()", "\n  function loadCustomQuestions(");
  const sync = section(app, "function syncHighlightToggle()", "\n  function renderWorkspace()");
  const quiz = section(app, "function renderQuizSafely()", "\n  function renderCurrentQuestion(");
  const click = section(app, '$("highlightBtn").addEventListener("click"', "\n    $(\"optionsContainer\")");
  assert.match(load, /typeof raw\.highlight === "boolean"/);
  assert.match(load, /state\.highlight = raw\.highlight/);
  assert.match(save, /highlight:\s*state\.highlight/);
  assert.match(sync, /setAttribute\(["']aria-pressed["'],\s*String\(state\.highlight\)\)/);
  assert.match(sync, /Hilangkan Sorotan/);
  assert.match(sync, /Sorot Kata Kunci/);
  assert.match(quiz, /syncHighlightToggle\(\)/);
  assert.match(click, /savePreferences\(\)/);
  assert.match(click, /renderWorkspace\(\)/);
  assert.match(html, /<button[^>]*id="highlightBtn"[^>]*aria-pressed="false"/);
});

test("toggle sorotan berada di toolbar ruang belajar dan dipakai lintas mode", () => {
  const room = section(html, '<div id="roomContent"', '<section id="studyWorkspace"');
  const nav = section(room, '<div class="flow-room-nav"', "</div>");
  assert.match(nav, /id="highlightBtn"/);
  const workspace = section(app, "function renderWorkspace()", "\n  function renderStudy()");
  assert.match(workspace, /syncHighlightToggle\(\)/);
});

test("permukaan belajar, flashcard, dan hasil memakai renderKeyTerms", () => {
  for (const name of ["renderStudyRingkas", "renderStudyFlashcards", "renderStudyPoin", "renderReview"]) {
    const body = section(app, `function ${name}(`, "\n  function ");
    assert.match(body, /renderKeyTerms\(/, `${name} belum menyorot istilah`);
  }
  const result = section(app, "function renderResult()", "\n  function ");
  assert.match(result, /renderReview\(\)/);
});

test("papan ketik dapat membuka popover istilah", () => {
  const handler = section(app, "function handleKeydown(event)", "\n  function ");
  assert.match(handler, /closest\(["']\.key-term-mark["']\)/);
  assert.match(handler, /event\.key === "Enter" \|\| event\.key === " "/);
  assert.match(handler, /showTermPopover\(/);
});

test("tiap mapel punya daftar istilah sorotan", () => {
  const data = loadBrowserData();
  const subjects = Object.keys(data.QUESTION_BANK);
  assert.ok(subjects.length > 0);
  for (const id of subjects) {
    const glossary = data.SUBJECT_GLOSSARY?.[id];
    assert.ok(glossary && Object.keys(glossary).length >= 5, `${id} belum punya istilah sorotan`);
    for (const [term, meaning] of Object.entries(glossary)) {
      assert.ok(String(term).trim(), `${id}: istilah kosong`);
      assert.ok(String(meaning).trim(), `${id}: arti ${term} kosong`);
    }
  }
});

test("istilah sorotan bersumber dari materi mapel yang tersedia", () => {
  const data = loadBrowserData();
  for (const [id, bank] of Object.entries(data.QUESTION_BANK)) {
    const questions = bank.latihan || [];
    if (!questions.length) continue;
    const study = data.STUDY_CONTENT[id] || {};
    const studyText = [
      ...(study.ringkas || []).flatMap((item) => [item.isi || "", ...(item.keyTerms || [])]),
      ...(study.flashcard || []).flatMap((item) => [item.pertanyaan || "", item.jawaban || ""]),
      ...(study.poin || []).flatMap((item) => [item.isi || ""])
    ].join(" ");
    const questionText = questions.flatMap((q) => [q.question || "", q.explanation || "", ...Object.values(q.options || {})]).join(" ");
    const text = `${studyText} ${questionText}`.toLocaleLowerCase("id-ID");
    const matches = Object.keys(data.SUBJECT_GLOSSARY[id]).filter((term) => text.includes(term.toLocaleLowerCase("id-ID")));
    assert.ok(matches.length >= 3, `${id}: hanya ${matches.length} istilah yang muncul di materi`);
  }
});

test("findGlossaryTerms memakai glosarium mapel aktif", () => {
  const { findGlossaryTerms } = loadKeyTermCore("pjok");
  const terms = findGlossaryTerms("Offside guru dan FITT.").map((entry) => entry.term);
  assert.deepEqual(terms, ["Offside", "FITT"]);
});

test("keyTermEntries memakai arti dari glosarium mapel aktif", () => {
  const { keyTermEntries } = loadKeyTermCore("pjok");
  const entries = keyTermEntries("Offside", []);
  assert.equal(entries[0].meaning, "Posisi pemain di wilayah lawan");
});

test("glosarium materi bawaan mengikuti mapel aktif", () => {
  const built = section(app, "function buildBuiltinStudy(", "\n  function validateStudyContent(");
  assert.match(built, /glossaryFor\(subjectId\)/);
  assert.doesNotMatch(built, /useGlobalGlossary \? GLOSSARY/);
});
