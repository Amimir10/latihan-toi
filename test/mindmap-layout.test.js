const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const app = read("app.js");
const components = read("styles/components.css");

const desktopStart = components.indexOf("@media (min-width: 769px) {");
const desktopBlock = (() => {
  const end = components.indexOf("@media (min-width: 769px) and (max-width: 1024px)", desktopStart);
  return end > desktopStart ? components.slice(desktopStart, end) : "";
})();
const baseBlock = components.slice(0, desktopStart);

test("peta desktop memakai lebar simpul tetap per tingkat", () => {
  assert.ok(desktopBlock.length > 0, "media query desktop harus ada");
  for (const token of [
    "--mind-w-center: 260px",
    "--mind-w-0: 260px",
    "--mind-w-1: 240px",
    "--mind-w-deep: 220px",
    "flex: 0 0 var(--mind-w)",
    "width: var(--mind-w)",
    "min-width: var(--mind-w)",
    "max-width: var(--mind-w)"
  ]) {
    assert.ok(desktopBlock.includes(token), `desktop harus memuat ${token}`);
  }
});

test("lebar tetap tidak berlaku di HP dan tidak mengikat layout dasar", () => {
  assert.doesNotMatch(baseBlock, /\.mind-node-row\s*\{[\s\S]{0,300}width:\s*var\(--mind-w\)/);
  const mobile = components.slice(components.lastIndexOf("@media (max-width: 768px)"));
  assert.match(mobile, /\.mind-node-row[\s\S]{0,400}width:\s*auto/);
  assert.match(mobile, /\.mind-node\s*\{[^}]*flex-direction:\s*column/);
});

test("peta desktop menggulir tanpa memangkas sisi kiri", () => {
  assert.match(desktopBlock, /\.mind-map-scroll\s*\{[\s\S]{0,240}overflow:\s*auto/);
  assert.match(desktopBlock, /\.mind-map-scroll\s*\{[\s\S]{0,240}max-height:\s*80vh/);
  assert.match(desktopBlock, /\.mind-map-scroll\s*\{[\s\S]{0,240}padding:\s*24px/);
  assert.match(desktopBlock, /\.mind-map-scroll\s*\{[\s\S]{0,240}scroll-padding:\s*24px/);
  assert.match(desktopBlock, /\.mind-map-scroll\s*\{[\s\S]{0,240}mask-image:\s*none/);
  assert.match(desktopBlock, /\.mind-tree\s*\{[\s\S]{0,240}display:\s*inline-flex/);
  assert.match(desktopBlock, /\.mind-tree\s*\{[\s\S]{0,240}min-width:\s*max-content/);
});

test("anak cabang berada di alur normal", () => {
  assert.doesNotMatch(components, /\.mind-children\s*\{[^}]*position:\s*absolute/);
  assert.match(components, /\.mind-children\s*\{[^}]*flex-direction:\s*column/);
  assert.match(components, /--mind-elbow:\s*40px/);
  assert.match(components, /\.mind-children\s*\{[^}]*padding:\s*0 0 0 var\(--mind-elbow\)/);
});

test("teks simpul dibungkus per kata", () => {
  assert.doesNotMatch(components, /overflow-wrap:\s*anywhere/);
  assert.doesNotMatch(components, /word-break:\s*break-all/);
  assert.match(components, /overflow-wrap:\s*break-word/);
  assert.match(components, /word-break:\s*normal/);
  assert.match(components, /hyphens:\s*manual/);
  assert.match(components, /\.mind-node-title[\s\S]{0,240}display:\s*block/);
  assert.match(components, /\.mind-node-title[\s\S]{0,240}max-width:\s*100%/);
});

test("simpul panjang memakai radius kartu, bukan pil", () => {
  assert.match(components, /\.mind-node-row\.is-long[\s\S]{0,200}border-radius:\s*var\(--radius-field\)/);
  assert.match(app, /mind-node-row[^`]{0,120}is-long/);
});

test("tombol toggle menampilkan tanda dan hitungan anak", () => {
  assert.match(app, /class="mind-node-sign" aria-hidden="true"/);
  assert.match(components, /\.mind-node-sign[\s\S]{0,200}z-index:\s*1/);
  assert.match(app, /mind-node-count">\$\{children\.length\} sub/);
});

test("components.css tetap berada di layer components tanpa important", () => {
  assert.match(components, /^@layer components;/);
  assert.doesNotMatch(components, /!important/);
});
