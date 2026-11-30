const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const read = (file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const components = read("styles/components.css");
const pages = read("styles/pages.css");
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const declaration = (selector) => new RegExp(`${escape(selector)}\\s*\\{`, "m");

test("selector kartu dan tanggal tersedia", () => {
  for (const selector of [
    ".date-tile", ".date-tile-sm", ".date-tile-wrap",
    ".subject-group-title", ".subject-group-progress",
    ".subject-card", ".subject-card-top", ".subject-card-index",
    ".subject-card-name", ".subject-card-desc", ".subject-card-statuses",
    ".subject-card-go", ".subject-card-strip"
  ]) {
    assert.match(components + pages, declaration(selector));
  }
});

test("ukuran dan token date tile sesuai spesifikasi", () => {
  assert.match(components, /\.date-tile\s*\{[\s\S]{0,700}inline-size:\s*64px[\s\S]{0,700}block-size:\s*72px/);
  assert.match(components, /\.date-tile-sm\s*\{[\s\S]{0,400}inline-size:\s*52px[\s\S]{0,400}block-size:\s*58px/);
  assert.match(components, /border-radius:\s*20px/);
  assert.match(components, /background:\s*var\(--gradient-hero\)/);
});

test("grid kartu responsif dan tanpa gaya bertabrakan", () => {
  assert.match(pages, /grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(pages, /@media\s*\(min-width:\s*1100px\)/);
  assert.match(pages, /@media\s*\(max-width:\s*767px\)/);
  assert.doesNotMatch(pages, /\.subject-card\s*\{[^}]*backdrop-filter/);
  assert.doesNotMatch(pages, /\.subject-card\s*\{[^}]*justify-content:\s*center/);
  assert.doesNotMatch(components + pages, /!important/);
  assert.match(components + pages, /prefers-reduced-motion/);
});

test("CSS berada pada layer yang benar", () => {
  assert.ok(/^@layer\s+components\s*;/m.test(components));
  assert.ok(/^@layer\s+pages\s*;/m.test(pages));
});

test("CSS lama yang bertabrakan sudah dihapus", () => {
  const legacy = read("style.css");
  for (const dead of [
    ".subject-card-date",
    ".subject-card.subject-card-visible:not(:hover)",
    ".subject-group-title::before"
  ]) {
    assert.doesNotMatch(legacy, declaration(dead));
  }
  assert.doesNotMatch(read("styles/subjects-status.css"), /subject-card-has-material/);
  assert.doesNotMatch(read("styles/subjects-fix.css"), /\.subject-card/);
  assert.doesNotMatch(read("styles/utilities.css"), /\.subject-card/);
  assert.doesNotMatch(components, /\.subject-card\s*,\s*\.mode-choice/);
});
