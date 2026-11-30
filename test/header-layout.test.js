const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const html = read("index.html");
const app = read("app.js");
const components = read("styles/components.css");
const pages = read("styles/pages.css");

test("tombol header memakai kelas ikon dan label yang eksplisit", () => {
  for (const id of ["creatorLoginBtn", "themeToggleBtn"]) {
    assert.match(html, new RegExp(`id="${id}" class="[^"]*icon-btn icon-label-btn`));
    assert.doesNotMatch(html, new RegExp(`id="${id}" class="[^"]*glass-icon`));
  }
  assert.match(html, /id="themeLabel" class="icon-label-text"/);
  assert.match(html, /class="topbar-inner/);
  assert.match(html, /class="topbar-eyebrow/);
  assert.match(html, /class="topbar-title/);
});

test("label tema memakai bahasa Indonesia", () => {
  assert.match(app, /\$\("themeLabel"\)\.textContent = dark \? "Terang" : "Gelap"/);
  assert.match(app, /aria-label", dark \? "Ganti ke tema terang" : "Ganti ke tema gelap"/);
});

test("icon-label-btn berbentuk bulat dan label tersembunyi di semua ukuran layar", () => {
  assert.match(components, /\.icon-label-btn\s*\{[^}]*width:\s*44px/);
  assert.match(components, /\.icon-label-btn\s*\{[^}]*border-radius:\s*var\(--radius-round\)/);
  assert.match(components, /\.icon-label-text\s*\{[^}]*display:\s*none/);
});

test("header tidak membungkus, badge versi dihapus, dan identitas HP ringkas", () => {
  assert.match(pages, /\.topbar-inner[\s\S]{0,120}min-height:\s*63px/);
  assert.match(pages, /@media \(min-width: 640px\)[\s\S]{0,240}\.topbar-inner[\s\S]{0,120}flex-wrap:\s*nowrap/);
  assert.doesNotMatch(html, /id="appVersion"/);
  assert.doesNotMatch(app, /\$\("appVersion"\)/);
  assert.doesNotMatch(pages, /#appVersion/);
  assert.match(pages, /\.topbar \.mark-seal[\s\S]{0,160}width:\s*40px/);
  assert.match(pages, /@media \(max-width: 479px\)[\s\S]{0,240}\.topbar-eyebrow[\s\S]{0,120}display:\s*none/);
  assert.match(pages, /\.topbar-title[\s\S]{0,240}-webkit-line-clamp:\s*2/);
});

test("header tetap memakai layer tanpa important", () => {
  assert.match(components, /^@layer components;/);
  assert.match(pages, /^@layer pages;/);
  assert.doesNotMatch(components, /!important/);
  assert.doesNotMatch(pages, /!important/);
});
