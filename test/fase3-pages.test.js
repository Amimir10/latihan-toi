const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const legacy = read("style.css");
const pages = read("styles/pages.css");
const SELECTORS = [
  ".review-card",
  ".landing-copy",
  ".landing-lead",
  ".landing-seal",
  ".landing-visual-label",
  ".landing-identity",
  ".intro-shell",
  ".intro-body",
  ".intro-block-wide",
  ".intro-paragraph",
  ".intro-empty",
  ".intro-availability",
  ".intro-actions",
  ".flow-room-nav"
];

function declaration(selector) {
  return new RegExp(`^${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{`, "m");
}

test("Task 5 memindahkan blok page-scoped ke pages.css", () => {
  for (const selector of SELECTORS) {
    assert.match(pages, declaration(selector), `${selector} harus ada di pages.css`);
    assert.doesNotMatch(legacy, declaration(selector), `${selector} tidak boleh ada di style.css`);
  }
});

test("Task 5 tidak memindahkan aturan !important ke pages.css", () => {
  assert.doesNotMatch(pages, /!important/);
});
