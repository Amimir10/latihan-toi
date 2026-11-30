const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const legacy = read("style.css");
const layout = read("styles/layout.css");
const SELECTORS = [
  ".question-nav-panel",
  ".question-nav-panel .poster-card"
];

function declaration(selector) {
  return new RegExp(`^${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{`, "m");
}

test("Task 3 memindahkan layout primitives ke layout.css", () => {
  for (const selector of SELECTORS) {
    assert.match(layout, declaration(selector), `${selector} harus ada di layout.css`);
    assert.doesNotMatch(legacy, declaration(selector), `${selector} tidak boleh ada di style.css`);
  }
});

test("Task 3 tidak memindahkan aturan !important ke layout.css", () => {
  assert.doesNotMatch(layout, /!important/);
});
