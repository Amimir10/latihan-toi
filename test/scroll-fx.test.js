const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const app = read("app.js");
const html = read("index.html");
const fx = read("scripts/scroll-fx.js");
const main = read("styles/main.css");
const tokens = read("styles/tokens.css");
const components = read("styles/components.css");
const pages = read("styles/pages.css");

function section(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  assert.notEqual(start, -1, `Penanda awal tidak ditemukan: ${startMarker}`);
  const end = source.indexOf(endMarker, start + startMarker.length);
  assert.notEqual(end, -1, `Penanda akhir tidak ditemukan: ${endMarker}`);
  return source.slice(start, end);
}

function rule(source, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(`${escaped}\\s*\\{[^}]*\\}`));
  assert.ok(match, `Aturan tidak ditemukan: ${selector}`);
  return match[0];
}

function reduceBlock(source) {
  const match = source.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(match, "Blok prefers-reduced-motion tidak ditemukan");
  return match[1];
}

test("scroll-fx.js dipasang sebelum app.js dan init langsung berjalan", () => {
  const fxIndex = html.indexOf("scripts/scroll-fx.js");
  const appIndex = html.indexOf("app.js?v=");
  assert.ok(fxIndex > -1 && appIndex > fxIndex, "urutan script scroll-fx.js/app.js salah");
  assert.match(fx, /window\.ASAS_FX = \{ init, refresh, countUp, revealElement \}/);
  assert.doesNotMatch(fx, /addEventListener\("DOMContentLoaded", init/);
  assert.match(fx, /\n\s*init\(\);\s*\n\}\)\(\);/);
});

test("hook data-reveal ada di markup landing dan kartu mapel hasil render", () => {
  assert.match(html, /data-reveal-stagger/);
  assert.match(html, /data-reveal="up"/);
  const card = section(app, "function subjectCardHtml(", "\n  function renderSubjectCards()");
  assert.match(card, /data-reveal="up"/);
  const grid = section(app, "function renderSubjectCards()", "\n  function coverageSegmentHtml(");
  assert.match(grid, /data-reveal-stagger/);
});

test("transisi [data-reveal] memakai token fx dan bukan 0s", () => {
  assert.match(tokens, /--fx-duration:\s*480ms/);
  assert.match(tokens, /--fx-ease:/);
  const start = components.lastIndexOf("\n[data-reveal] {");
  assert.notEqual(start, -1, "Aturan dasar [data-reveal] tidak ditemukan");
  const base = components.slice(start, components.indexOf("}", start) + 1);
  assert.match(base, /transition:\s*opacity var\(--fx-duration\) var\(--fx-ease\), transform var\(--fx-duration\) var\(--fx-ease\)/);
  const readyStart = components.lastIndexOf("\nhtml.fx-ready [data-reveal] {");
  assert.notEqual(readyStart, -1, "Aturan siap [data-reveal] tidak ditemukan");
  const readyRule = components.slice(readyStart, components.indexOf("}", readyStart) + 1);
  assert.match(readyRule, /opacity:\s*0/);
});

test("gaya pages.css tidak mengalahkan transisi reveal kartu mapel", () => {
  const scoped = rule(pages, "html.fx-ready .subject-card[data-reveal]");
  assert.match(scoped, /transition:\s*opacity var\(--fx-duration\) var\(--fx-ease\), transform var\(--fx-duration\) var\(--fx-ease\)/);
});

test("reduced motion tetap fade opacity 220ms tanpa transform dan paralaks", () => {
  const reducedComponents = reduceBlock(components);
  assert.match(reducedComponents, /html\.fx-ready\s+\[data-reveal\]\s*\{[^}]*transition:\s*opacity 220ms var\(--fx-ease\)/);
  assert.doesNotMatch(reducedComponents, /html\.fx-ready\s+\[data-reveal\]\s*\{[^}]*opacity:\s*1/);
  assert.match(reducedComponents, /transform:\s*none/);
  const reducedPages = reduceBlock(pages);
  assert.match(reducedPages, /html\.fx-ready \.subject-card\[data-reveal\]\s*\{[^}]*transition:\s*opacity 220ms var\(--fx-ease\)/);
  assert.doesNotMatch(reducedPages, /transition-duration:\s*0\.01ms/);
  assert.doesNotMatch(fx, /classList\.remove\("fx-ready"\)/);
  assert.doesNotMatch(fx, /if \(reducedMotion\(\) \|\| !ensureObserver\(\)\)/);
  assert.match(fx, /const canObserve = typeof IntersectionObserver === "function"/);
  assert.match(fx, /const canTransform = canObserve && !reducedMotion\(\)/);
});

test("cache buster naik di aset lokal index.html dan @import main.css", () => {
  const assets = [...html.matchAll(/(?:src|href)="((?!https?:)[^"]+\.(?:js|css)(?:\?v=[^"]*)?)"/g)].map((match) => match[1]);
  assert.ok(assets.length >= 10, `aset lokal hanya ${assets.length}`);
  const versions = new Set(assets.map((asset) => {
    const match = asset.match(/\?v=([^"]+)$/);
    assert.ok(match, `cache buster hilang: ${asset}`);
    return match[1];
  }));
  assert.equal(versions.size, 1, "versi cache buster lokal tidak seragam");
  const version = [...versions][0];
  assert.match(version, /scroll-fx$/);

  const imports = [...main.matchAll(/@import\s+url\("([^"]+)"\)/g)].map((match) => match[1]);
  assert.equal(imports.length, 9);
  const importVersions = new Set(imports.map((item) => {
    const match = item.match(/\?v=([^"]+)$/);
    assert.ok(match, `cache buster import hilang: ${item}`);
    return match[1];
  }));
  assert.deepEqual([...importVersions], [version]);
});
