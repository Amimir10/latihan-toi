const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const app = read("app.js");
const html = read("index.html");
const components = read("styles/components.css");

function section(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  assert.notEqual(start, -1, `Penanda awal tidak ditemukan: ${startMarker}`);
  const end = source.indexOf(endMarker, start + startMarker.length);
  assert.notEqual(end, -1, `Penanda akhir tidak ditemukan: ${endMarker}`);
  return source.slice(start, end);
}

function loadGetHints() {
  const fn = section(app, "function getHints(q)", "\n  function renderCurrentQuestion()");
  return vm.runInNewContext(`${fn}\ngetHints;`, { LETTERS: ["A", "B", "C", "D", "E"] });
}

function baseQuestion(overrides = {}) {
  return {
    id: "jawa-docx-07",
    topikSumber: "Topik",
    indikator: "Materi",
    options: { A: "Merah", B: "Biru", C: "Hijau", D: "Kuning", E: "Ungu" },
    answer: "B",
    hints: [],
    ...overrides
  };
}

test("soal tanpa hints memakai petunjuk cadangan dan tombol tidak mati", () => {
  const hints = loadGetHints()(baseQuestion());
  assert.equal(hints.length, 3);
  assert.match(hints[0], /^Topik soal ini: Topik\.$/);
  assert.match(hints[1], /^Salah satu pilihan yang salah: [ACDE]\.$/);
  assert.match(hints[2], /^Satu pilihan salah lagi: [ACDE]\.$/);
  const render = section(app, "const hints = getHints(q);", "\n    const flagged");
  assert.match(render, /getHints\(q\)/);
  assert.match(render, /disabled = used >= hints\.length \|\| revealed/);
});

test("petunjuk cadangan tidak pernah menyebut huruf jawaban benar", () => {
  const getHints = loadGetHints();
  for (const answer of ["A", "B", "C", "D", "E"]) {
    for (let i = 0; i < 12; i += 1) {
      const q = baseQuestion({ id: `soal-${answer}-${i}`, answer });
      for (const hint of getHints(q)) {
        assert.doesNotMatch(hint, new RegExp(`(^|[^A-Z])${answer}([^A-Z]|$)`));
        assert.ok(!hint.includes(q.options[answer]));
      }
    }
  }
});

test("urutan dan jumlah petunjuk cadangan benar serta deterministik", () => {
  const getHints = loadGetHints();
  const first = getHints(baseQuestion());
  assert.deepEqual(first, getHints(baseQuestion()));
  assert.ok(first[0].startsWith("Topik soal ini: "));
  assert.ok(first[1].startsWith("Salah satu pilihan yang salah: "));
  assert.ok(first[2].startsWith("Satu pilihan salah lagi: "));
  assert.notEqual(first[1], first[2]);

  const fewOptions = getHints(baseQuestion({ options: { A: "Satu", B: "Dua", C: "Tiga" } }));
  assert.deepEqual(fewOptions, ["Topik soal ini: Topik."]);

  const noTopic = getHints(baseQuestion({ topikSumber: "", indikator: "", topik: "", subtopik: "" }));
  assert.equal(noTopic.length, 2);
  assert.ok(noTopic[0].startsWith("Salah satu pilihan yang salah: "));
});

test("soal dengan hints asli tidak diubah", () => {
  const original = ["Perhatikan kata kunci.", "Bandingkan pilihan."];
  const hints = loadGetHints()(baseQuestion({ hints: original }));
  assert.deepEqual(hints, original);
  assert.match(section(app, "function getHints(q)", "\n  function renderCurrentQuestion()"), /Array\.isArray\(q\?\.hints\)/);
});

test("nextHint memakai getHints dan state.hintsUsed yang sama", () => {
  const body = section(app, "function nextHint()", "\n  const ENCOURAGEMENT_MESSAGES");
  assert.match(body, /getHints\(q\)/);
  assert.match(body, /state\.mode === "latihan" && state\.answers\[q\.id\] !== undefined/);
  assert.match(body, /if \(used >= hints\.length \|\| revealed\) return;/);
  assert.match(body, /state\.hintsUsed\[q\.id\] = used \+ 1/);
});

test("hintText terbaca dan membungkus rapi di layar sempit", () => {
  assert.match(html, /<span id="hintText" class="hidden"><\/span>/);
  const block = section(components, "#hintText:not(.hidden)", "\n}");
  assert.match(block, /color:\s*var\(--text-primary\)/);
  assert.match(block, /white-space:\s*normal/);
  assert.match(block, /overflow-wrap:\s*break-word/);
  assert.match(block, /line-height:\s*1\.6/);
});
