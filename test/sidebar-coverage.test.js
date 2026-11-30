const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const app = read("app.js");
const html = read("index.html");
const legacy = read("style.css");
const pages = read("styles/pages.css");
const subjectsFix = read("styles/subjects-fix.css");

function section(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  assert.notEqual(start, -1, `Penanda awal tidak ditemukan: ${startMarker}`);
  const end = source.indexOf(endMarker, start + startMarker.length);
  assert.notEqual(end, -1, `Penanda akhir tidak ditemukan: ${endMarker}`);
  return source.slice(start, end);
}

function rule(source, selector) {
  const match = source.match(new RegExp(`${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{[^}]*\\}`));
  assert.ok(match, `Aturan tidak ditemukan: ${selector}`);
  return match[0];
}

test("batang 58% statis sudah dihapus dari markup dan CSS", () => {
  assert.doesNotMatch(html, /dashboard-progress-meter/);
  assert.doesNotMatch(legacy, /dashboard-progress-meter/);
  assert.doesNotMatch(legacy, /58%/);
});

test("cakupan ringkasan dihitung dari data mapel dan grup ujian", () => {
  const body = section(app, "function coverageSegmentHtml(", "\n  function examPhase(");
  assert.match(body, /data-coverage-segment=/);
  assert.match(section(app, "function renderCoverage()", "\n  function renderIntroPage()"), /coverageSegmentHtml\(/);
  assert.match(section(app, "function renderCoverage()", "\n  function renderIntroPage()"), /\$\("summaryMaterialBar"\)/);
  assert.match(section(app, "function renderSubjectCards()", "\n  function coverageSegmentHtml("), /renderCoverage\(/);
});

test("filter status mapel memakai state dan aria-pressed", () => {
  assert.match(app, /subjectFilter: "semua"/);
  assert.match(app, /const SUBJECT_FILTERS = \{/);
  assert.match(app, /dataset\.subjectFilter/);
  assert.match(app, /setAttribute\("aria-pressed"/);
  for (const value of ["semua", "materi", "latihan"]) {
    assert.match(html, new RegExp(`data-subject-filter="${value}"`));
  }
});

test("status ujian memakai empat fase tanggal yang tersedia", () => {
  const phase = section(app, "function examPhase(", "\n  function examStatusText(");
  for (const label of ["Mendatang", "Hari ini", "Berlangsung", "Selesai"]) {
    assert.match(phase, new RegExp(label));
  }
  assert.match(section(app, "function examStatusText(", "\n  function renderDayTabs("), /examPhase\(/);
});

test("navigasi Beranda ringan dan item aktif netral", () => {
  const subjects = section(html, '<section id="subjectsPage"', '<section id="introPage"');
  assert.match(subjects, /<button[^>]*class="[^"]*subjects-home[^"]*"[^>]*data-flow-nav="home"/);
  assert.doesNotMatch(subjects, /class="[^"]*\bglass\b/);
  const home = rule(pages, 'body[data-page="subjects"] .subjects-home');
  assert.doesNotMatch(home, /var\(--accent(?:-soft)?\)/);
  assert.doesNotMatch(home, /box-shadow/);
});

test("komponen ringkasan berada di layer pages dan tampil di HP", () => {
  assert.match(pages, /body\[data-page="subjects"\] \.summary-strip/);
  assert.match(pages, /body\[data-page="subjects"\] \.subject-filters/);
  assert.match(pages, /body\[data-page="subjects"\] \.summary-bar/);
  assert.match(pages, /@media \(max-width: 767px\)[\s\S]*\.summary-strip/);
  assert.doesNotMatch(subjectsFix, /dashboard-sidebar|dashboard-brand|dashboard-rail/);
});
