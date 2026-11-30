const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const legacy = read("style.css");
const components = read("styles/components.css");
const html = read("index.html");
const SELECTORS = [
  ".mark-seal",
  ".empty-seal",
  ".poster-label",
  ".poster-emblem",
  ".poster-title",
  ".poster-tagline",
  ".poster-rule",
  ".poster-caption",
  ".rule-num"
];

function declaration(selector) {
  return new RegExp(`^${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{`, "m");
}

test("Task 4 memindahkan komponen inti ke components.css", () => {
  for (const selector of SELECTORS) {
    assert.match(components, declaration(selector), `${selector} harus ada di components.css`);
    assert.doesNotMatch(legacy, declaration(selector), `${selector} tidak boleh ada di style.css`);
  }
});

test("Task 4 tidak memindahkan aturan !important ke components.css", () => {
  assert.doesNotMatch(components, /!important/);
});

test("tabel Markdown memakai kartu token dan mode HP tanpa scroll horizontal", () => {
  assert.match(components, /\.md-table\s*\{[^}]*border-radius:\s*14px/);
  assert.match(components, /\.md-table\s*\{[^}]*font-size:\s*0\.85rem/);
  assert.match(components, /\.md-table-wrap\s*\{[^}]*overflow-x:\s*auto/);
  assert.match(components, /var\(--state-accent-soft\)/);
  assert.match(components, /nth-child\(even\)/);
  assert.match(components, /data-label/);
  assert.match(components, /\.md-hr\s*\{[^}]*margin:\s*16px/);
  assert.match(components, /\.md-hr\s*\{[^}]*var\(--border-subtle\)/);
  assert.match(components, /@media\s*\(max-width:\s*640px\)/);
  assert.doesNotMatch(components, /overflow-wrap:\s*anywhere/);
});

test("panel AI Tutor HP tidak memotong balon dan menyiapkan textarea serta tombol atas", () => {
  assert.match(components, /\.ai-tutor-message\.is-assistant\s*\{[^}]*width:\s*100%/);
  assert.match(components, /\.ai-tutor-log\s*\{[^}]*mask-image/);
  assert.match(components, /\.ai-tutor-message-label\s*\{[^}]*font-size:\s*10px/);
  assert.match(components, /\.ai-tutor-input\s*\{[^}]*resize:\s*none/);
  assert.match(components, /body\[data-page="room"\]\s+\.back-to-top\.is-visible/);
  assert.match(components, /\.ai-tutor-panel\s*\{[^}]*padding-bottom:/);
  assert.match(html, /id="aiTutorInput"[^>]*rows="1"/);
});
