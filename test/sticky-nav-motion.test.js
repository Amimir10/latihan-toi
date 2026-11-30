const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const fx = read("scripts/scroll-fx.js");
const app = read("app.js");
const legacy = read("style.css");
const components = read("styles/components.css");
const pages = read("styles/pages.css");

function section(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  assert.notEqual(start, -1, `Penanda awal tidak ditemukan: ${startMarker}`);
  const end = source.indexOf(endMarker, start + startMarker.length);
  assert.notEqual(end, -1, `Penanda akhir tidak ditemukan: ${endMarker}`);
  return source.slice(start, end);
}

function reduceBlock(source) {
  const match = source.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(match, "Blok prefers-reduced-motion tidak ditemukan");
  return match[1];
}

test("hanya satu listener scroll pasif yang dijadwalkan lewat requestAnimationFrame", () => {
  assert.equal((fx.match(/addEventListener\("scroll"/g) || []).length, 1);
  const listener = section(fx, 'window.addEventListener("scroll"', "onScroll();");
  assert.match(listener, /passive:\s*true/);
  assert.match(listener, /requestAnimationFrame\(onScroll\)/);
});

test("arah scroll memakai ambang 8px dan header muncul di atas 80px serta dekat dasar", () => {
  const body = section(fx, "function onScroll()", "\n  function attachScroll()");
  const listener = section(fx, "function attachScroll()", "\n  /* ---------- count-up");
  assert.match(listener, /const delta = y - lastY/);
  assert.match(listener, /Math\.abs\(delta\)\s*(?:>|>=)\s*8/);
  assert.match(body, /y\s*<\s*80/);
  assert.match(body, /max - y\s*<=\s*\d+/);
});

test("header selalu tampil saat fokus, menu/modal terbuka, atau reduced motion", () => {
  const body = section(fx, "function onScroll()", "\n  function attachScroll()");
  assert.match(body, /activeElement/);
  assert.match(body, /closest\("\.topbar"\)/);
  assert.match(body, /\[aria-expanded="true"\]/);
  assert.match(body, /\[role="dialog"\]:not\(\.hidden\)/);
  assert.match(body, /reducedMotion\(\)/);
});

test("header tersembunyi tidak bisa difokuskan dan focus keyboard mengembalikannya", () => {
  assert.match(fx, /stickyTopbar\.inert\s*=\s*hidden/);
  const focus = section(fx, "function ensureFocusVisible()", "\n  /* ---------- MutationObserver");
  assert.match(focus, /focusin/);
  assert.match(focus, /showSticky/);
});

test("bilah lengket di bawah header ikut naik sebesar --topbar-h", () => {
  assert.match(components, /html\[data-sticky-hidden\][\s\S]{0,200}\.topbar[\s\S]{0,160}translateY\(-100%\)/);
  assert.match(components, /html\[data-sticky-hidden\][\s\S]{0,400}\.exam-topbar\.glass[\s\S]{0,200}translateY\(calc\(var\(--topbar-h\)/);
  assert.match(components, /html\[data-sticky-hidden\][\s\S]{0,400}\.subjects-toolbar[\s\S]{0,200}translateY\(calc\(var\(--topbar-h\)/);
});

test("animasi hanya transform 220ms dengan --fx-ease dan aktif di HP saja", () => {
  const motion = section(components, "@media (max-width: 768px) and (prefers-reduced-motion: no-preference)", "\n}");
  assert.match(motion, /transition:\s*transform 220ms var\(--fx-ease\)/);
  assert.doesNotMatch(motion, /\b(?:top|height|padding|margin)\s*:/);
  assert.doesNotMatch(reduceBlock(components), /data-sticky-hidden/);
});

test("will-change hanya dipasang saat posisi bergeser", () => {
  assert.match(components, /html\[data-sticky-hidden\][\s\S]{0,500}will-change:\s*transform/);
  assert.equal((components.match(/will-change:\s*transform/g) || []).length, 1);
});

test("--sticky-offset dipakai untuk scroll-padding dan scroll-margin", () => {
  assert.match(fx, /setProperty\("--topbar-h"/);
  assert.match(fx, /setProperty\("--sticky-offset"/);
  assert.match(legacy, /scroll-padding-top:\s*var\(--sticky-offset\)/);
  assert.match(pages, /scroll-margin-top:\s*var\(--sticky-offset\)/);
});

test("tab aktif menggeser daftar tab ke tengah tanpa menggulir halaman", () => {
  const body = section(app, "function setActiveDayTab(", "\n  function prefersReducedMotion()");
  assert.match(body, /scrollTo\(\{/);
  assert.match(body, /const left\s*=/);
  assert.match(body, /behavior:\s*prefersReducedMotion\(\)\s*\?\s*"auto"\s*:\s*"smooth"/);
  assert.doesNotMatch(body, /scrollIntoView/);
  assert.match(section(app, "function bindSubjectSpy()", "\n  function renderIntroPage()"), /--sticky-offset/);
});
