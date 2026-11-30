const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const hasFile = (relative) => fs.existsSync(path.join(root, relative));

test("Fase 1 membuat file fondasi CSS", () => {
  for (const file of [
    "style.css",
    "styles/main.css",
    "styles/tokens.css",
    "styles/themes.css",
    "styles/base.css"
  ]) {
    assert.ok(hasFile(file), `File ${file} harus ada`);
  }
});

test("main.css mendeklarasikan layer legacy lebih awal lalu urutan tujuh layer yang disetujui", () => {
  const css = read("styles/main.css").replace(/\?v=[^"')]*/g, "");
  assert.match(css, /@layer\s+legacy\s*;/);
  assert.match(
    css,
    /@layer\s+tokens\s*,\s*themes\s*,\s*base\s*,\s*layout\s*,\s*components\s*,\s*pages\s*,\s*utilities\s*;/
  );
  assert.ok(css.indexOf("@layer legacy") < css.indexOf("@layer tokens"));
  assert.match(css, /@import\s+url\(["']?\.\.\/style\.css[^)]*\)?\s+layer\(legacy\)\s*;/);
  assert.match(css, /@import\s+url\(["']?tokens\.css["']?\)\s+layer\(tokens\)\s*;/);
  assert.match(css, /@import\s+url\(["']?themes\.css["']?\)\s+layer\(themes\)\s*;/);
  assert.match(css, /@import\s+url\(["']?base\.css["']?\)\s+layer\(base\)\s*;/);
});

test("tokens.css memuat token warna, spacing, radius, tipografi, shadow, dan motion", () => {
  const css = read("styles/tokens.css");
  const tokens = [
    "--color-paper-50",
    "--color-paper-100",
    "--color-paper-900",
    "--color-ink-900",
    "--color-ink-600",
    "--color-line-200",
    "--color-line-600",
    "--color-accent-600",
    "--color-accent-700",
    "--color-teal-600",
    "--color-amber-600",
    "--color-success-600",
    "--color-danger-600",
    "--color-warning-600",
    "--surface-page",
    "--surface-raised",
    "--surface-sunken",
    "--text-primary",
    "--text-secondary",
    "--text-on-accent",
    "--border-subtle",
    "--border-strong",
    "--state-success",
    "--state-danger",
    "--state-warning",
    "--state-info",
    "--focus-ring",
    "--overlay-backdrop",
    "--space-0",
    "--space-1",
    "--space-2",
    "--space-3",
    "--space-4",
    "--space-6",
    "--space-8",
    "--space-12",
    "--radius-sm",
    "--radius-md",
    "--radius-lg",
    "--radius-pill",
    "--font-sans",
    "--font-serif",
    "--font-mono",
    "--font-size-xs",
    "--font-size-sm",
    "--font-size-base",
    "--font-size-lg",
    "--font-size-xl",
    "--font-size-display",
    "--line-height-body",
    "--line-height-heading",
    "--tracking-tight",
    "--shadow-sm",
    "--shadow-md",
    "--duration-fast",
    "--duration-base",
    "--ease-out"
  ];
  for (const token of tokens) {
    assert.match(css, new RegExp(`${token}\\s*:`), `Token ${token} harus ada`);
  }
});

test("themes.css memetakan light dan dark lewat token serta mode sistem", () => {
  const css = read("styles/themes.css");
  assert.match(css, /:root\s*\{/);
  assert.match(css, /html\.dark/);
  assert.match(css, /body\.dark/);
  assert.doesNotMatch(css, /prefers-color-scheme/);
  assert.match(css, /@media\s*\(forced-colors:\s*active\)/);
  assert.match(css, /color-scheme\s*:\s*light/);
  assert.match(css, /color-scheme\s*:\s*dark/);
  assert.match(css, /--surface-page\s*:\s*#E0E0CE/);
  assert.match(css, /html\.theme-transition/);
  assert.match(css, /body\.theme-transition/);
});

test("HTML mempertahankan hook tema yang dipakai JS", () => {
  const html = read("index.html");
  for (const id of ["themeToggleBtn", "themeIcon", "themeLabel"]) {
    assert.match(html, new RegExp(`id="${id}"`), `Hook ${id} harus ada`);
  }
});

test("base.css menyiapkan fondasi mobile-first dan aksesibilitas", () => {
  const css = read("styles/base.css");
  assert.match(css, /box-sizing\s*:\s*border-box/);
  assert.match(css, /overflow-wrap\s*:\s*break-word/);
  assert.match(css, /max-width\s*:\s*100%/);
  assert.match(css, /min-width\s*:\s*0/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /@media\s*\(min-width:\s*768px\)/);
});

test("index.html memuat meta color-scheme dan stylesheet fondasi dengan cache buster baru", () => {
  const html = read("index.html");
  assert.match(html, /<meta\s+name="color-scheme"\s+content="light dark"\s*\/?>/);
  assert.match(html, /href="styles\/main\.css\?v=[^"]+"/);
  assert.doesNotMatch(html, /href="style\.css\?/);
});

test("CDN Tailwind tetap dipertahankan sebelum stylesheet fondasi", () => {
  const html = read("index.html");
  assert.match(html, /<script\s+src="https:\/\/cdn\.tailwindcss\.com"><\/script>/);
  const mainCssIndex = html.indexOf("styles/main.css?v=");
  assert.ok(mainCssIndex !== -1);
  assert.ok(html.indexOf("cdn.tailwindcss.com") < mainCssIndex);
});

test("stylesheet fondasi tidak menambah aturan unlayered atau important baru", () => {
  for (const file of fs.readdirSync(path.join(root, "styles")).filter((name) => name.endsWith(".css") && name !== "main.css")) {
    const css = read(`styles/${file}`);
    assert.match(css, /^@layer\s+[a-z-]+\s*;/, `File styles/${file} harus mulai dengan deklarasi @layer`);
    assert.doesNotMatch(css, /!important/, `File styles/${file} tidak boleh memakai !important`);
  }
});

test("inventory utility Tailwind tidak bertambah dari baseline Fase 1", () => {
  const source = ["index.html", "app.js", "aiTutor.js"].map((file) => read(file)).join("\n");
  const baseline = {
    hidden: 110,
    dark: 22,
    arbitraryVar: 168,
    sm: 28,
    md: 4,
    lg: 2,
    xl: 7,
    flex: 82,
    grid: 69,
    mt1: 59
  };
  const patterns = {
    hidden: /(?<!aria-)\bhidden\b/g,
    dark: /\bdark:/g,
    arbitraryVar: /\[var\(--/g,
    sm: /\bsm:/g,
    md: /\bmd:/g,
    lg: /\blg:/g,
    xl: /\bxl:/g,
    flex: /\bflex\b/g,
    grid: /\bgrid\b/g,
    mt1: /\bmt-1\b/g
  };
  for (const [name, pattern] of Object.entries(patterns)) {
    assert.ok((source.match(pattern) || []).length <= baseline[name], `Jumlah ${name} tidak boleh melebihi baseline`);
  }
});
