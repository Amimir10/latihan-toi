const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadQuestionsJs() {
  const code = fs.readFileSync(path.join(__dirname, "../questions.js"), "utf8");
  const sandbox = { window: {}, console };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox.window;
}

function loadContent() {
  const sandbox = { window: {}, console };
  vm.createContext(sandbox);
  for (const file of ["questions.js", "content-import.js"]) {
    const code = fs.readFileSync(path.join(__dirname, `../${file}`), "utf8");
    vm.runInContext(code, sandbox);
  }
  return sandbox.window;
}

test("bank soal Bahasa Jawa memuat 40 soal DOCX dengan format yang valid", () => {
  const win = loadQuestionsJs();
  const list = win.QUESTION_BANK?.["bahasa-jawa"]?.latihan;
  assert.ok(Array.isArray(list), "QUESTION_BANK['bahasa-jawa'].latihan harus berupa array");
  assert.equal(list.length, 40, "Jumlah soal harus tepat 40");

  const ids = new Set();
  const letters = ["A", "B", "C", "D", "E"];

  list.forEach((q, index) => {
    const expectedNo = index + 1;
    assert.equal(q.no, expectedNo);
    assert.ok(q.id.startsWith("jawa-docx-"), `ID soal harus berprefix jawa-docx-, got ${q.id}`);
    assert.ok(!ids.has(q.id), `ID duplikat: ${q.id}`);
    ids.add(q.id);

    assert.equal(typeof q.question, "string");
    assert.ok(q.question.trim().length > 0, `Soal nomor ${expectedNo} kosong`);

    assert.ok(q.options && typeof q.options === "object");
    letters.forEach((l) => {
      assert.equal(typeof q.options[l], "string");
      assert.ok(q.options[l].trim().length > 0, `Opsi ${l} nomor ${expectedNo} kosong`);
    });

    assert.ok(letters.includes(q.answer), `Jawaban invalid pada nomor ${expectedNo}: ${q.answer}`);
    assert.equal(typeof q.explanation, "string");
    assert.ok(q.explanation.startsWith("Wangsulan:"), `Penjelasan nomor ${expectedNo} harus diawali 'Wangsulan:'`);
  });
});

test("kunci jawaban sesuai dengan kunci DOCX sumber", () => {
  const win = loadQuestionsJs();
  const list = win.QUESTION_BANK["bahasa-jawa"].latihan;
  const expectedAnswers = [
    "C", "C", "C", "B", "B", "B", "B", "B", "A", "B",
    "C", "B", "A", "C", "B", "B", "C", "B", "B", "C",
    "D", "B", "C", "C", "B", "B", "B", "B", "B", "B",
    "B", "B", "B", "B", "A", "A", "B", "B", "B", "B"
  ];
  list.forEach((q, i) => {
    assert.equal(q.answer, expectedAnswers[i], `Jawaban nomor ${i + 1} tidak sesuai, expected ${expectedAnswers[i]} but got ${q.answer}`);
  });
});

test("soal Q33, Q34, Q39, dan Q40 mengikuti teks DOCX sumber", () => {
  const win = loadQuestionsJs();
  const list = win.QUESTION_BANK["bahasa-jawa"].latihan;
  assert.match(list[32].question, /Tujuan utama saka pariwara kasebut/);
  assert.match(list[33].question, /Pariwara kasebut kalebu jenis pariwara/);
  assert.match(list[38].question, /Jenis pariwara kasebut yaiku/);
  assert.match(list[39].question, /Tujuan utama saka pariwara kasebut/);
});

test("soal PAI nomor 2 memakai stimulus tabel pasangan ayat dan arti", () => {
  const win = loadContent();
  const q = win.QUESTION_BANK["pendidikan-agama"].latihan.find((item) => item.id === "pai-bp-2");
  assert.ok(q, "Soal pai-bp-2 tidak ditemukan");
  const blocks = Array.isArray(q.stimulus) ? q.stimulus : [];
  const table = blocks.find((block) => block && block.type === "table");
  assert.ok(table, "Stimulus tabel belum ditambahkan");
  assert.deepEqual(table.headers, ["No", "Potongan Ayat", "Arti"]);
  assert.equal(table.rows.length, 4);
  for (const text of ["kecuali dengan kekuatan", "Wahai golongan jin dan manusia", "dari penjuru langit dan bumi", "jika kamu sanggup menembus"]) {
    assert.ok(table.rows.some((row) => row.join(" ").includes(text)), `Baris tabel tidak memuat: ${text}`);
  }
  assert.doesNotMatch(q.question, /\(1\)|\(a\)/);
});

test("semua soal yang menyebut tabel memiliki stimulus tabel", () => {
  const win = loadContent();
  for (const [subjectId, bank] of Object.entries(win.QUESTION_BANK)) {
    for (const q of bank.latihan || []) {
      if (!/perhatikan tabel/i.test(q.question || "")) continue;
      const blocks = Array.isArray(q.stimulus) ? q.stimulus : [];
      assert.ok(blocks.some((block) => block && block.type === "table"), `${subjectId}:${q.id} menyebut tabel tanpa stimulus tabel`);
    }
  }
});
