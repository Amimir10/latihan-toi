const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const tokens = read("styles/tokens.css");
const themes = read("styles/themes.css");
const app = read("app.js");
const html = read("index.html");

function ruleBlock(css, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}\\s*\\{([\\s\\S]*?)\\}`));
  assert.ok(match, `Selector ${selector} harus ada`);
  return match[1];
}

function token(css, name) {
  const match = css.match(new RegExp(`${name}\\s*:\\s*([^;]+);`));
  assert.ok(match, `${name} harus ada`);
  return match[1].trim();
}

function luminance(hex) {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16) / 255)
    .map((channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(foreground, background) {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

const oldColors = [
  "#F8FAFC", "#F1F5F9", "#E2E8F0", "#CBD5E1", "#94A3B8", "#64748B", "#475569",
  "#0F172A", "#1E293B", "#0B1220", "#3B82F6", "#F97316", "#C2410C", "#B93C0B",
  "#9A3412", "#FFEDD5", "#FDBA74", "#FB923C", "#FBBF24", "#5EEAD4", "#0F766E"
];

test("token dan tema tidak memakai palet slate, biru, atau jingga lama", () => {
  for (const source of [tokens, themes]) {
    for (const color of oldColors) {
      assert.ok(!source.toLowerCase().includes(color.toLowerCase()), `${color} masih dipakai`);
    }
  }
});

test("token dan tema tanpa !important", () => {
  assert.doesNotMatch(tokens, /!important/i);
  assert.doesNotMatch(themes, /!important/i);
});

test("peta pikiran memakai lima warna Sage Mist di kedua tema", () => {
  const light = ruleBlock(themes, ":root");
  const dark = ruleBlock(themes, ":is(html.dark, body.dark)");
  const expected = {
    light: ["#3E6B5B", "#B45309", "#3F6A8A", "#7C3A5E", "#6B7A2F"],
    dark: ["#A4C3B2", "#F2B45A", "#8EC1E4", "#D79BC0", "#C5D27A"]
  };
  [1, 2, 3, 4, 5].forEach((index, position) => {
    assert.equal(token(light, `--mind-c${index}`), expected.light[position]);
    assert.equal(token(dark, `--mind-c${index}`), expected.dark[position]);
  });
});

test("gradasi latar memakai sage dan hangat sesuai tema", () => {
  const light = ruleBlock(themes, ":root");
  const dark = ruleBlock(themes, ":is(html.dark, body.dark)");
  assert.match(light, /rgb\(164 195 178 \/ 0\.35\)/);
  assert.match(light, /rgb\(233 162 59 \/ 0\.14\)/);
  assert.match(dark, /rgb\(107 144 128 \/ 0\.22\)/);
  assert.match(dark, /rgb\(242 180 90 \/ 0\.08\)/);
  assert.equal(token(light, "--gradient-text"), "linear-gradient(90deg, #B45309, #D97706)");
  assert.equal(token(dark, "--gradient-text"), "linear-gradient(90deg, #F2B45A, #E9A23B)");
});

test("aksen hangat tetap khusus untuk 11, ubin tanggal, dan lencana", () => {
  const light = ruleBlock(themes, ":root");
  const dark = ruleBlock(themes, ":is(html.dark, body.dark)");
  assert.equal(token(light, "--state-warm"), "#B45309");
  assert.equal(token(light, "--state-warm-decor"), "#E9A23B");
  assert.equal(token(dark, "--state-warm"), "#F2B45A");
  assert.equal(token(dark, "--state-warm-decor"), "#E9A23B");
  assert.match(html, /editorial-sigil-num/);
  assert.match(app, /date-tile/);
  assert.match(themes, /--gold:\s*var\(--state-warning\)/);
});

test("status siap dan benar tetap memakai ikon centang", () => {
  assert.match(app, /✓ Dikuasai/);
  assert.match(app, /Selesaikan ✓/);
  assert.match(app, /mind-node-seen[\s\S]{0,120}✓/);
  assert.match(ruleBlock(themes, ":root"), /--state-success:\s*#2E7D4F/);
});

test("kontras teks tombol bergradasi dan tepi kaca minimal AA", () => {
  const light = ruleBlock(themes, ":root");
  const dark = ruleBlock(themes, ":is(html.dark, body.dark)");
  const pairs = [
    ["#F6FFF8", "#2F5446", 4.5],
    ["#F6FFF8", "#4A7A68", 4.5],
    ["#0F1714", "#A4C3B2", 4.5],
    ["#0F1714", "#CCE3DE", 4.5],
    ["#4A7A68", "#E0E0CE", 3],
    ["#2F5446", "#F6FFF8", 3],
    ["#A4C3B2", "#0F1714", 3],
    ["#CCE3DE", "#16211C", 3]
  ];
  for (const [foreground, background, minimum] of pairs) {
    assert.ok(contrast(foreground, background) >= minimum, `${foreground} di atas ${background} harus >= ${minimum}:1`);
  }
  assert.equal(token(light, "--glass-ring-strong"), "#2F5446");
  assert.equal(token(dark, "--glass-ring-strong"), "#CCE3DE");
});
