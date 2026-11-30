const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const legacy = read("style.css");
const utilities = read("styles/utilities.css");
const FRAGMENTS = [
  ".font-bacaan,\n.stimulus-text {",
  ".stimulus-block + .stimulus-block {",
  ".stimulus-table {",
  ".stimulus-table th,\n.stimulus-table td {",
  ".stimulus-table th {",
  ".stimulus-list {",
  ".stimulus-list[reversed],\nol.stimulus-list {",
  ".stimulus-quote {",
  ".stimulus-image {",
  ".stimulus-caption {"
];

test("Task 6 memindahkan utilitas aman ke utilities.css", () => {
  for (const fragment of FRAGMENTS) {
    assert.ok(utilities.includes(fragment), `${fragment} harus ada di utilities.css`);
    assert.ok(!legacy.includes(fragment), `${fragment} tidak boleh ada di style.css`);
  }
});

test("Task 6 tidak memindahkan aturan !important ke utilities.css", () => {
  assert.doesNotMatch(utilities, /!important/);
});
