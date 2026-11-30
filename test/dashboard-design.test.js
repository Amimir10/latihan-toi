const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const legacy = fs.readFileSync(path.join(root, "style.css"), "utf8");
const pages = fs.readFileSync(path.join(root, "styles/pages.css"), "utf8");

function pageSection(id) {
  const start = html.indexOf(`<section id="${id}"`);
  assert.notEqual(start, -1, `Bagian #${id} harus ada`);
  const next = html.indexOf("<section ", start + 1);
  return html.slice(start, next === -1 ? html.length : next);
}

const subjects = pageSection("subjectsPage");

test("Halaman mapel memuat konten satu kolom tanpa shell lama", () => {
  for (const className of ["dashboard-shell", "dashboard-sidebar", "dashboard-main", "subjectCardGrid", "subjects-page", "subjects-toolbar"]) {
    if (["dashboard-shell", "dashboard-sidebar", "dashboard-main"].includes(className)) {
      assert.doesNotMatch(subjects, new RegExp(className));
    } else {
      assert.ok(subjects.includes(className), `Halaman harus memuat ${className}`);
    }
  }
  assert.equal((subjects.match(/data-flow-nav="home"/g) || []).length, 1);
  assert.ok(subjects.includes('id="subjectCountFlow"'));
});

test("CSS halaman mapel discope ke subjects page dan memakai design tokens", () => {
  assert.match(pages, /body\[data-page="subjects"\]\s+\.subjects-page/);
  assert.match(pages, /body\[data-page="subjects"\]\s+\.summary-strip/);
  assert.match(pages, /body\[data-page="subjects"\]\s+\.subjects-toolbar/);
  assert.match(pages, /body\[data-page="subjects"\]\s+\.subject-card/);
  assert.match(pages, /html\.dark\s+body\[data-page="subjects"\]/);
  assert.doesNotMatch(legacy, /dashboard-(?:shell|sidebar|main|rail|progress|brand|seal|header|legend|kicker)/);
});

test("Bilah tab dan filter responsif serta tetap bisa dipakai dengan keyboard", () => {
  assert.match(pages, /@media\s*\(max-width:\s*767px\)\s*\{[\s\S]*?\.day-tabs[\s\S]*?overflow-x:\s*auto[\s\S]*?\}/);
  assert.match(pages, /\.day-tab:focus-visible/);
  assert.match(pages, /\.subject-filter:focus-visible/);
});

test("Status ringkasan memakai gaya ASAS Modernist", () => {
  assert.match(pages, /body\[data-page="subjects"\]\s+\.summary-card/);
  assert.match(pages, /body\[data-page="subjects"\]\s+\.summary-bar/);
  assert.match(pages, /body\[data-page="subjects"\]\s+\.flow-status/);
});
