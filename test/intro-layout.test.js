const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const html = read("index.html");
const pages = read("styles/pages.css");

test("intro shell dan grid memakai container query / auto-fit responsif", () => {
  assert.match(pages, /\.intro-shell\s*\{[^}]*container-type:\s*inline-size/);
  assert.match(pages, /\.intro-grid\s*\{[^}]*grid-template-columns:\s*repeat\(auto-fit/);
});

test("struktur elemen intro di index.html tidak berubah", () => {
  for (const id of ["introSubjectName", "introSubjectSchedule", "introExamBadge", "introBody", "introStartBtn"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(html, /id="introPage"/);
});

test("CSS intro tidak menggunakan !important", () => {
  const introStyles = pages.slice(pages.indexOf(".intro-shell"), pages.indexOf(".flow-room-nav"));
  assert.doesNotMatch(introStyles, /!important/);
});
