const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const tokens = read("styles/tokens.css");
const themes = read("styles/themes.css");
const base = read("styles/base.css");
const pages = read("styles/pages.css");
const components = read("styles/components.css");
const landing = read("styles/landing.css");
const legacy = read("style.css");
const app = read("app.js");

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function ruleBlock(css, selector) {
  const match = css.match(new RegExp(`${escapeRegExp(selector)}\\s*\\{([^}]*)\\}`, "m"));
  assert.ok(match, `Selector ${selector} harus ada`);
  return match[1];
}

function hasDeclaration(css, name, value) {
  return new RegExp(`${escapeRegExp(name)}\\s*:\\s*${escapeRegExp(value)}\\s*;`).test(css);
}

const scale = {
  "--color-paper-50": "#F6FFF8",
  "--color-paper-100": "#E0E0CE",
  "--color-paper-200": "#CCE3DE",
  "--color-paper-800": "#1B2B24",
  "--color-paper-900": "#0F1714",
  "--color-paper-950": "#0B120F",
  "--color-ink-50": "#F6FFF8",
  "--color-ink-100": "#EAF4F4",
  "--color-ink-300": "#A4C3B2",
  "--color-ink-500": "#6B9080",
  "--color-ink-600": "#474747",
  "--color-ink-900": "#111815",
  "--color-line-200": "#BFD3C8",
  "--color-line-300": "#A4C3B2",
  "--color-line-400": "#6B9080",
  "--color-line-600": "#2F5446",
  "--color-line-700": "#111815",
  "--color-accent-100": "#CCE3DE",
  "--color-accent-300": "#A4C3B2",
  "--color-accent-400": "#6B9080",
  "--color-accent-500": "#4A7A68",
  "--color-accent-600": "#3E6B5B",
  "--color-accent-700": "#2F5446",
  "--color-amber-300": "#E9A23B",
  "--color-amber-400": "#F2B45A",
  "--color-amber-600": "#B45309",
  "--color-teal-300": "#A4C3B2",
  "--color-teal-600": "#2E7D4F",
  "--color-danger-300": "#F87171",
  "--color-danger-600": "#B91C1C"
};

const light = {
  "--surface-page": "#E0E0CE",
  "--surface-raised": "#F6FFF8",
  "--surface-sunken": "#CCE3DE",
  "--text-primary": "#111815",
  "--text-secondary": "#474747",
  "--text-on-accent": "#F6FFF8",
  "--border-subtle": "#BFD3C8",
  "--border-medium": "#A4C3B2",
  "--border-strong": "#6B9080",
  "--state-accent": "#3E6B5B",
  "--state-accent-strong": "#2F5446",
  "--state-accent-soft": "#CCE3DE",
  "--state-warm": "#B45309",
  "--state-success": "#2E7D4F",
  "--state-warning": "#B45309",
  "--state-danger": "#B91C1C",
  "--focus-ring": "#3E6B5B"
};

const dark = {
  "--surface-page": "#0F1714",
  "--surface-raised": "#16211C",
  "--surface-sunken": "#0B120F",
  "--text-primary": "#EAF4F4",
  "--text-secondary": "#A9B8B0",
  "--text-on-accent": "#0F1714",
  "--border-subtle": "#2F4A3F",
  "--border-medium": "#3F6355",
  "--border-strong": "#6B9080",
  "--state-accent": "#A4C3B2",
  "--state-accent-strong": "#CCE3DE",
  "--state-accent-soft": "rgb(164 195 178 / 0.16)",
  "--state-warm": "#F2B45A",
  "--state-success": "#86D9A4",
  "--state-warning": "#F2B45A",
  "--state-danger": "#F87171",
  "--focus-ring": "#CCE3DE"
};

const lightGradients = {
  "--gradient-accent": "linear-gradient(135deg, #2F5446, #4A7A68)",
  "--gradient-text": "linear-gradient(90deg, #B45309, #D97706)",
  "--gradient-hero": "linear-gradient(135deg, #F6FFF8 0%, #E0E0CE 55%, #CCE3DE 100%)",
  "--gradient-surface": "linear-gradient(160deg, #F6FFF8, #EAF4F4)",
  "--bg-base": "linear-gradient(180deg, #E8E8D8 0%, #DCDCC8 100%)"
};

const darkGradients = {
  "--gradient-accent": "linear-gradient(135deg, #A4C3B2, #CCE3DE)",
  "--gradient-text": "linear-gradient(90deg, #F2B45A, #E9A23B)",
  "--gradient-hero": "linear-gradient(135deg, #16211C 0%, #1B2B24 60%, #1F332A 100%)",
  "--gradient-surface": "linear-gradient(160deg, #1A2822, #16211C)",
  "--bg-base": "linear-gradient(180deg, #121C18 0%, #0F1714 100%)"
};

const oldColors = [
  "#EBE2CC", "#DED6C1", "#CFC6B1", "#B7B09E", "#FAF6EB", "#F3ECDD", "#2E2A1F", "#5E5844", "#1C1613", "#2A211C", "#3F322B", "#F1E8DA",
  "#1F1C15", "#2A261D", "#171510", "#E0794A", "#E8590C",
  "#F8FAFC", "#F1F5F9", "#E2E8F0", "#CBD5E1", "#94A3B8", "#64748B", "#475569", "#334155",
  "#0F172A", "#1E293B", "#0B1220", "#3B82F6", "#60A5FA", "#1E40AF", "#222A3F", "#33271F", "#243247",
  "#F97316", "#C2410C", "#B93C0B", "#9A3412", "#FFEDD5", "#FDBA74", "#FB923C", "#FBBF24", "#FCD34D",
  "#5EEAD4", "#0F766E", "#FFEFE2", "#EEF2F7",
  "rgb(15 23 42", "rgb(249 115 22", "rgb(59 130 246", "rgb(217 130 43", "rgb(224 121 74"
];

function luminance(hex) {
  const color = hex.replace("#", "");
  const channels = [0, 2, 4].map((index) => parseInt(color.slice(index, index + 2), 16) / 255)
    .map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

test("tokens.css memuat skala warna Sage Mist", () => {
  for (const [name, value] of Object.entries(scale)) {
    assert.ok(hasDeclaration(tokens, name, value), `${name} harus ${value}`);
  }
});

test("themes.css memetakan token tema terang sesuai spesifikasi Sage Mist", () => {
  const lightBlock = ruleBlock(themes, ":root");
  for (const [name, value] of Object.entries(light)) {
    assert.ok(hasDeclaration(lightBlock, name, value), `${name} harus ${value} di terang`);
  }
});

test("themes.css memetakan token tema gelap sesuai spesifikasi Sage Mist", () => {
  const darkBlock = ruleBlock(themes, ":is(html.dark, body.dark)");
  for (const [name, value] of Object.entries(dark)) {
    assert.ok(hasDeclaration(darkBlock, name, value), `${name} harus ${value} di gelap`);
  }
});

test("tema gelap hanya aktif lewat class dark", () => {
  assert.doesNotMatch(themes, /prefers-color-scheme/);
  assert.match(themes, /html\.dark/);
  assert.match(themes, /body\.dark/);
  assert.match(themes, /color-scheme:\s*light/);
  assert.match(themes, /color-scheme:\s*dark/);
});

test("token gradasi tersedia di kedua tema", () => {
  const lightBlock = ruleBlock(themes, ":root");
  const darkBlock = ruleBlock(themes, ":is(html.dark, body.dark)");
  for (const [name, value] of Object.entries(lightGradients)) {
    assert.ok(hasDeclaration(lightBlock, name, value), `${name} terang harus ${value}`);
  }
  for (const [name, value] of Object.entries(darkGradients)) {
    assert.ok(hasDeclaration(darkBlock, name, value), `${name} gelap harus ${value}`);
  }
});

test("latar halaman transparan dengan latar token tetap tanpa background-attachment fixed", () => {
  assert.match(ruleBlock(base, ":where(body)"), /background:\s*transparent/);
  const before = ruleBlock(base, "body::before");
  assert.match(before, /position:\s*fixed/);
  assert.match(before, /z-index:\s*-1/);
  assert.match(before, /background:\s*var\(--bg-glow\),\s*var\(--bg-base\)/);
  const cssFiles = fs.readdirSync(path.join(root, "styles")).filter((name) => name.endsWith(".css"));
  for (const file of cssFiles) {
    assert.doesNotMatch(read(`styles/${file}`), /background-attachment:\s*fixed/);
  }
});

test("tombol utama, hero, angka 11, dan kartu memakai token gradasi", () => {
  assert.match(ruleBlock(components, ".ink-btn.finish,\n.landing-cta"), /background:\s*var\(--gradient-accent\)/);
  assert.match(ruleBlock(landing, "#landingPage .landing-hero"), /background:\s*var\(--gradient-hero\)/);
  assert.match(ruleBlock(landing, "#landingPage .editorial-sigil-num"), /background:\s*var\(--gradient-(text|accent)\)/);
  assert.match(ruleBlock(pages, ".subject-card"), /background:\s*var\(--gradient-surface\)/);
});

test("tidak ada palet lama di token dan tema", () => {
  for (const file of ["styles/tokens.css", "styles/themes.css"]) {
    const source = read(file);
    for (const color of oldColors) {
      assert.ok(!source.toLowerCase().includes(color.toLowerCase()), `${color} masih ada di ${file}`);
    }
  }
});

test("kontras WCAG AA terpenuhi di tema terang dan gelap Sage Mist", () => {
  const lightPairs = [
    ["#111815", "#E0E0CE"], ["#111815", "#F6FFF8"], ["#111815", "#CCE3DE"],
    ["#474747", "#E0E0CE"], ["#474747", "#F6FFF8"], ["#474747", "#CCE3DE"],
    ["#3E6B5B", "#F6FFF8"], ["#2E7D4F", "#F6FFF8"], ["#B45309", "#F6FFF8"],
    ["#F6FFF8", "#2F5446"], ["#F6FFF8", "#4A7A68"]
  ];
  const darkPairs = [
    ["#EAF4F4", "#0F1714"], ["#EAF4F4", "#16211C"], ["#EAF4F4", "#0B120F"],
    ["#A9B8B0", "#0F1714"], ["#A9B8B0", "#16211C"], ["#A9B8B0", "#0B120F"],
    ["#A4C3B2", "#0F1714"], ["#86D9A4", "#16211C"], ["#F2B45A", "#0F1714"],
    ["#0F1714", "#A4C3B2"], ["#0F1714", "#CCE3DE"]
  ];
  for (const [foreground, background] of lightPairs.concat(darkPairs)) {
    assert.ok(contrast(foreground, background) >= 4.5, `${foreground} di atas ${background} harus >= 4.5:1`);
  }
});
