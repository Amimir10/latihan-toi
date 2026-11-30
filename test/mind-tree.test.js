const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const app = read("app.js");
const components = read("styles/components.css");
const themes = read("styles/themes.css");
const legacy = read("style.css");

test("renderStudyPeta memakai pohon global tanpa halo, trunk, atau grid lama", () => {
  for (const token of [
    "mind-map-toolbar",
    "mind-progress",
    "mind-progress-fill",
    "mind-map-scroll",
    "mind-node-seen",
    "mind-depth-0",
    "mind-depth-1",
    "mind-depth-deep"
  ]) {
    assert.match(app, new RegExp(token), `${token} harus dipakai di app.js`);
  }
  assert.doesNotMatch(app, /mind-halo|mind-trunk|mind-root\s+grid/);
});

test("studyNodeHTML hanya menjadikan simpul bertopik sebagai tombol", () => {
  assert.match(app, /node\.topikId\s*\?[\s\S]{0,320}<button[\s\S]{0,320}data-study-topic-pick/);
  assert.match(app, /<\/button>`\s*:\s*`<span/);
  assert.match(app, /aria-expanded="\$\{expanded \? "true" : "false"\}"/);
  assert.match(app, /Tutup cabang:/);
  assert.match(app, /Buka cabang:/);
  assert.doesNotMatch(app, /aria-label="Buka cabang"/);
});

test("helper ekspansi memakai kedalaman dan total simpul peta", () => {
  assert.match(app, /function isNodeExpanded\(key, depth, total\)/);
  assert.match(app, /total <= 40/);
  assert.match(app, /isNodeExpanded\(key, depth, total\)/);
});

test("handler toggle membaca aria-expanded dan memulihkan gulir serta fokus", () => {
  assert.match(app, /getAttribute\("aria-expanded"\) !== "true"/);
  assert.match(app, /state\.studyExpandedNodes\[key\]/);
  assert.match(app, /scrollLeft/);
  assert.match(app, /querySelector\(`\[data-study-node-toggle="\$\{key\}"\]`\)/);
  assert.match(app, /data-study-mind-expand="all"/);
  assert.match(app, /data-study-mind-expand="none"/);
});

test("themes.css mendefinisikan lima warna cabang terang dan gelap", () => {
  for (const token of ["--mind-c1", "--mind-c2", "--mind-c3", "--mind-c4", "--mind-c5"]) {
    assert.match(themes, new RegExp(`${token}\\s*:`), `${token} harus ada`);
  }
  for (const color of ["#3E6B5B", "#B45309", "#3F6A8A", "#7C3A5E", "#6B7A2F", "#A4C3B2", "#F2B45A", "#8EC1E4", "#D79BC0", "#C5D27A"]) {
    assert.ok(themes.includes(color), `Warna ${color} harus ada di themes.css`);
  }
});

test("components.css memuat konektor murni, toolbar, dan mode vertikal mobile", () => {
  for (const token of [
    ".mind-map",
    ".mind-map-scroll",
    ".mind-progress-track",
    ".mind-progress-fill",
    ".mind-center",
    ".mind-node",
    ".mind-node::before",
    ".mind-children::before",
    "overflow-x: auto",
    "@media (min-width: 769px)",
    "@media (max-width: 768px)",
    "min-height: 44px",
    "prefers-reduced-motion"
  ]) {
    assert.ok(components.includes(token), `${token} harus ada di components.css`);
  }
  assert.doesNotMatch(components, /!important/);
});

test("aturan .mind-* lama sudah dihapus dari style.css", () => {
  assert.doesNotMatch(legacy, /\.mind-[a-z-]+\s*\{/);
  assert.doesNotMatch(legacy, /\.mind-map\s*\{/);
});

test("gaya mind map tidak menyebut id atau nama mapel tertentu", () => {
  for (const name of ["bahasa-indonesia", "bahasa-inggris", "pendidikan-pancasila", "bahasa-jawa", "matematika", "sejarah", "pjok"]) {
    assert.ok(!components.toLowerCase().includes(name), `${name} tidak boleh muncul di components.css`);
  }
});
