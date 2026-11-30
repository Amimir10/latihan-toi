const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const app = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");

test("helper markup kartu tersedia", () => {
  assert.match(app, /function\s+dateTileHtml\(grup,\s*\{\s*small\s*=\s*false\s*\}\s*=\s*\{\}\)/);
  assert.match(app, /function\s+subjectGroupTitleHtml\(grup,\s*items\)/);
  assert.match(app, /function\s+subjectCardHtml\(subject,\s*index\)/);
});

test("kartu tidak memuat tanggal dan memakai atribut stabil", () => {
  assert.doesNotMatch(app, /class="subject-card-date"/);
  assert.match(app, /data-subject-card="\$\{escapeHTML\(subject\.id\)\}"/);
  assert.match(app, /subject-card-has-material/);
  assert.match(app, /subject-card-index/);
  assert.match(app, /subject-card-go/);
});

test("deskripsi kartu memakai status materi, bukan jadwal", () => {
  assert.doesNotMatch(app, /Deskripsi khusus belum tersedia\. Informasi diambil dari jadwal ujian/);
  for (const text of [
    "Materi tersedia",
    "Materi masih berupa draf.",
    "Belum ada materi",
    "Belum ada latihan",
    "soal latihan"
  ]) {
    assert.match(app, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("judul grup memuat progres materi", () => {
  assert.match(app, /dari \$\{items\.length\} materi siap/);
  assert.match(app, /subject-group-progress/);
});
