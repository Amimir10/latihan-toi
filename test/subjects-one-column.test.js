const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const html = read("index.html");
const app = read("app.js");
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

function subjectsMarkup() {
  return section(html, '<section id="subjectsPage"', '<section id="introPage"');
}

test("halaman mapel memakai satu kolom tanpa sidebar", () => {
  const page = subjectsMarkup();
  for (const dead of [
    "dashboard-shell",
    "dashboard-sidebar",
    "dashboard-main",
    "dashboard-rail",
    "dashboard-progress",
    "dashboard-header",
    "dashboard-brand",
    "dashboard-seal",
    "coverage-exams",
    "exam-card",
    "countdown",
    "<aside"
  ]) {
    assert.doesNotMatch(page, new RegExp(dead), `Sisa lama masih ada: ${dead}`);
  }
  assert.match(page, /class="[^"]*\bsubjects-page\b/);
  assert.match(page, /id="subjectCardGrid" class="subject-card-grid"/);
  assert.equal((page.match(/data-flow-nav="home"/g) || []).length, 1);
});

test("kepala halaman memuat judul, narasi, dan tautan beranda ringan", () => {
  const page = subjectsMarkup();
  assert.match(page, /<h2[^>]*>Daftar Mata Pelajaran<\/h2>/);
  assert.match(page, /Pilih mapel/);
  assert.match(page, /<button[^>]*class="[^"]*subjects-home[^"]*"[^>]*data-flow-nav="home"/);
  assert.doesNotMatch(page, /class="[^"]*\bglass\b/);
});

test("strip ringkasan memiliki empat kartu dengan hook data", () => {
  const page = subjectsMarkup();
  const strip = section(page, '<div class="summary-strip"', '<div id="subjectsToolbar"');
  assert.equal((strip.match(/class="summary-card"/g) || []).length, 4);
  for (const id of ["subjectCountFlow", "summaryMaterialCount", "summaryMaterialBar", "summaryPracticeCount", "summaryExamStatus", "summaryExamDate"]) {
    assert.match(strip, new RegExp(`id="${id}"`), `Hook ringkasan ${id} harus ada`);
  }
  assert.match(strip, /aria-live="polite"/);
});

test("bilah lengket berada di bawah topbar dan tidak menutupi konten", () => {
  assert.match(html, /<div id="subjectsToolbar" class="subjects-toolbar">/);
  assert.match(pages, /body\[data-page="subjects"\] \.subjects-toolbar\s*\{[^}]*position:\s*sticky[^}]*top:\s*var\(--topbar-h\)/);
  assert.match(pages, /subject-card-group[\s\S]{0,240}scroll-margin-top:\s*var\(--sticky-offset\)/);
  assert.match(app, /--subject-toolbar-h/);
});

test("tab hari berupa tautan navigasi dengan jumlah mapel", () => {
  const page = subjectsMarkup();
  assert.match(page, /<nav id="dayTabs" class="day-tabs"[^>]*aria-label="Lompat ke grup ujian"/);
  assert.doesNotMatch(page, /role="tablist"|role="tab"/);
  const tabs = section(app, "function renderDayTabs(", "\n  function ");
  assert.match(tabs, /formatExamTile\(/);
  assert.match(tabs, /key: "all"/);
  assert.match(tabs, /aria-current="true"/);
  assert.match(tabs, /day-tab-count/);
  assert.match(tabs, /data-day-tab="\$\{item\.key\}"/);
});

test("chip filter memakai aria-pressed dan mempertahankan kontrak lama", () => {
  const page = subjectsMarkup();
  assert.match(page, /<div id="subjectFilters" class="subject-filters"[^>]*aria-label="Filter daftar mapel"/);
  for (const value of ["semua", "materi", "latihan"]) {
    assert.match(page, new RegExp(`data-subject-filter="${value}"`));
  }
  assert.match(app, /subjectFilter: "semua"/);
  assert.match(app, /setAttribute\("aria-pressed"/);
});

test("renderSubjectCards memakai ulang renderCoverage dan menulis teks aria-live", () => {
  const body = section(app, "function renderSubjectCards()", "\n  function coverageSegmentHtml(");
  assert.match(body, /renderCoverage\(\)/);
  assert.match(body, /Menampilkan \$\{visible\.length\} dari \$\{SUBJECTS\.length\} mapel/);
  assert.match(body, /if \(!items\.length\) return "";/);
  assert.match(body, /id="subjectGroup\$\{grup\}"/);
});

test("renderCoverage mengisi empat ringkasan tanpa kartu ujian lama", () => {
  const body = section(app, "function renderCoverage()", "\n  function renderIntroPage()");
  assert.match(body, /\$\("summaryMaterialBar"\)/);
  assert.match(body, /\$\("summaryPracticeCount"\)/);
  assert.match(body, /\$\("summaryExamStatus"\)/);
  assert.match(body, /examStatusText\(/);
  assert.doesNotMatch(body, /coverageExamHtml|coverageExams|exam-card/);
});

test("status ujian memakai tiga format yang ditentukan", () => {
  const body = section(app, "function examStatusText(", "\n  function renderDayTabs(");
  assert.match(body, /hari lagi/);
  assert.match(body, /Hari ke-\$/);
  assert.match(body, /Selesai/);
});

test("klik tab menggulir mulus dan menghormati reduced motion", () => {
  const body = section(app, '$("dayTabs").addEventListener("click"', '$("subjectFilters")');
  assert.match(body, /preventDefault\(\)/);
  assert.match(body, /scrollIntoView/);
  assert.match(body, /prefersReducedMotion/);
  assert.match(app, /function prefersReducedMotion\(/);
});

test("scrollspy memakai satu IntersectionObserver tanpa listener scroll", () => {
  assert.equal((app.match(/new IntersectionObserver\(/g) || []).length, 1);
  const body = section(app, "function bindSubjectSpy()", "\n  function renderIntroPage()");
  assert.doesNotMatch(body, /addEventListener\("scroll"/);
  assert.match(body, /rootMargin:/);
  assert.match(body, /setActiveDayTab\(/);
  assert.match(body, /subjectSpy\.observe\(/);
});

test("grid kartu memenuhi lebar dengan empat breakpoint", () => {
  assert.match(pages, /@media \(max-width: 767px\)[\s\S]{0,400}\.subject-card-row\s*\{[^}]*grid-template-columns:\s*1fr/);
  assert.match(pages, /@media \(max-width: 1024px\)[\s\S]{0,400}\.subject-card-row\s*\{[^}]*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(pages, /@media \(min-width: 1100px\)[\s\S]{0,400}\.subject-card-row\s*\{[^}]*repeat\(3,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(pages, /@media \(min-width: 1500px\)[\s\S]{0,400}\.subject-card-row\s*\{[^}]*repeat\(4,\s*minmax\(0,\s*1fr\)\)/);
});

test("tab dapat bergeser horizontal di HP tanpa scroll horizontal halaman", () => {
  assert.match(pages, /\.day-tabs\s*\{[^}]*overflow-x:\s*auto/);
  assert.match(pages, /@media \(max-width: 767px\)[\s\S]{0,500}\.summary-strip\s*\{[^}]*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(subjectsFix, /@media \(max-width: 767px\)[\s\S]{0,1200}\.subjects-toolbar/);
});

test("tidak ada sisa kode sidebar lama di markup, JS, dan CSS", () => {
  const sources = { html, app, legacy, pages, subjectsFix };
  for (const dead of [
    "dashboard-shell",
    "dashboard-sidebar",
    "dashboard-main",
    "dashboard-rail",
    "dashboard-brand",
    "dashboard-seal",
    "dashboard-progress",
    "dashboard-header",
    "dashboard-legend",
    "dashboard-kicker",
    "coverage-exams",
    "coverage-filters",
    "coverage-filter",
    "exam-card"
  ]) {
    for (const [name, source] of Object.entries(sources)) {
      assert.doesNotMatch(source, new RegExp(dead), `${name} masih memuat ${dead}`);
    }
  }
});
