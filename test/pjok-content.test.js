const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadContent() {
  const sandbox = { window: {}, console };
  vm.createContext(sandbox);
  for (const file of ["questions.js", "content-import.js"]) {
    const code = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
    vm.runInContext(code, sandbox, { filename: file });
  }
  return sandbox.window;
}

const expectedTopics = ["Softball", "Sepak Bola", "Futsal", "Bola Basket", "Kebugaran Jasmani", "Renang Gaya Bebas"];
const expectedAnswers = [
  "B", "B", "B", "B", "B", "B", "B", "B", "B", "C",
  "B", "B", "B", "B", "B", "B", "B", "B", "B", "B",
  "B", "B", "B", "B", "B", "B", "C", "B", "B", "B",
  "B", "B", "A", "B", "B", "B", "B", "B", "B", "B"
];

test("PJOK memuat 40 soal dengan ID, nomor, dan kunci resmi", () => {
  const win = loadContent();
  const list = win.QUESTION_BANK.pjok.latihan;
  assert.equal(list.length, 40);
  assert.deepEqual(list.map((q) => q.id), Array.from({ length: 40 }, (_, i) => `pjok-${i + 1}`));
  assert.deepEqual(list.map((q) => q.no), Array.from({ length: 40 }, (_, i) => i + 1));
  assert.deepEqual(list.map((q) => q.answer), expectedAnswers);
  for (const q of list) {
    assert.ok(q.question?.trim());
    for (const letter of ["A", "B", "C", "D", "E"]) assert.ok(q.options[letter]?.trim());
    assert.match(q.answer, /^[A-E]$/);
    assert.match(q.explanation, /^Kunci jawaban resmi:/);
  }
});

test("PJOK memuat enam topik dan materi ringkas dari PDF", () => {
  const win = loadContent();
  const list = win.QUESTION_BANK.pjok.latihan;
  const study = win.STUDY_CONTENT.pjok;
  assert.deepEqual([...new Set(list.map((q) => q.topik))], expectedTopics);
  assert.deepEqual(study.topik, expectedTopics);
  assert.equal(study.status, "tersedia");
  assert.match(study.sumber, /Ringkasan Materi & Latihan Soal PJOK Kelas XI\.txt/);
  assert.ok(study.materiRingkas.length >= 6);
  assert.ok(study.flashcards.length >= 12);
  for (const topic of expectedTopics) {
    assert.ok(study.flashcards.some((f) => f.jawaban.includes(topic) || f.pertanyaan.includes(topic)));
  }
});
