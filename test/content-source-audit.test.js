const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadContent() {
  const sandbox = { window: { QUESTION_BANK: {} }, console };
  vm.createContext(sandbox);
  for (const file of ["questions.js", "content-import.js"]) {
    const code = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
    vm.runInContext(code, sandbox, { filename: file });
  }
  return sandbox.window;
}

const expected = {
  "konsentrasi-keahlian": "Ringkasan Materi & Latihan Soal MKK TOI Kelas XI.pdf",
  "bahasa-indonesia": "Ringkasan Materi & Latihan Soal Bahasa Indonesia Kelas XI.txt",
  "bahasa-inggris": "Ringkasan Materi & Latihan Soal Bahasa Inggris Kelas XI Semester Gasal.pdf",
  "pendidikan-pancasila": "Ringkasan Materi & Latihan Soal Pendidikan Pancasila Kelas XI.txt",
  "mata-pelajaran-pilihan": "Ringkasan Materi & Latihan Soal Mapel Pilihan TOI Kelas XI.txt",
  "bahasa-jawa": "Ringkasan Materi Bahasa Jawa Kelas XI.txt",
  "pjok": "Ringkasan Materi & Latihan Soal PJOK Kelas XI.txt",
  "sejarah": "Ringkasan Materi & Latihan Soal Sejarah.txt",
  "matematika": "Ringkasan Materi & Latihan Soal ASAS Matematika Kelas XI.pdf",
  "pendidikan-agama": "Ringkasan Materi & Latihan Soal PAI & BP Kelas XI.txt",
  "kreativitas-inovasi-kewirausahaan": "Ringkasan Materi & Latihan Soal PKK Kelas XI (Bab 1–3).txt"
};

test("materi hanya untuk mapel yang punya sumber di folder soal dan materi", () => {
  const win = loadContent();
  assert.deepEqual(Object.keys(win.STUDY_CONTENT).sort(), Object.keys(expected).sort());
  for (const [id, source] of Object.entries(expected)) {
    assert.equal(win.STUDY_CONTENT[id].status, "tersedia");
    assert.match(win.STUDY_CONTENT[id].sumber, new RegExp(source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  const raw = fs.readFileSync(path.join(__dirname, "..", "content-import.js"), "utf8");
  assert.doesNotMatch(raw, /Ringkasan topik ASAS Gasal Kelas XI/);
});

test("mind mapping, ringkasan, istilah, dan poin tidak digabung", () => {
  const win = loadContent();
  for (const [id] of Object.entries(expected)) {
    const entry = win.STUDY_CONTENT[id];
    for (const item of entry.materiRingkas) {
      assert.ok(entry.topik.includes(item.judul), `${id}: ringkas asing ${item.judul}`);
      assert.doesNotMatch(item.isi, /Peta Konsep|Istilah Penting/);
    }
    assert.ok(entry.mindMap.cabang.length > 0, `${id}: mind map kosong`);
    for (const branch of entry.mindMap.cabang) {
      assert.ok(branch.anak.length > 0, `${id}: cabang ${branch.judul} tanpa anak`);
      assert.ok(entry.topik.includes(branch.topik), `${id}: topik cabang tidak dikenal ${branch.topik}`);
    }
    assert.ok(entry.istilahPenting.length > 0, `${id}: istilah kosong`);
    assert.ok(entry.poinPenting.length > 0, `${id}: poin kosong`);
    for (const term of entry.istilahPenting) assert.ok(term.istilah && term.arti);
    for (const point of entry.poinPenting) assert.ok(point.trim().length > 20);
  }
});

test("soal Bahasa Jawa mengikuti kunci dan teks DOCX sumber", () => {
  const win = loadContent();
  const list = win.QUESTION_BANK["bahasa-jawa"].latihan;
  assert.equal(list.length, 40);
  assert.equal(list[33].answer, "B");
  assert.match(list[33].question, /Pariwara kasebut kalebu jenis pariwara/);
  assert.match(list[32].question, /Disajikake gambar pariwara layanan kesehatan/);
});

test("soal PAI & BP dan PKK mengikuti kunci tabel sumber", () => {
  const win = loadContent();
  const pai = win.QUESTION_BANK["pendidikan-agama"].latihan;
  const pkk = win.QUESTION_BANK["kreativitas-inovasi-kewirausahaan"].latihan;
  assert.equal(pai.length, 40);
    assert.equal(pkk.length, 40);
  assert.deepEqual(pai.map((item) => item.answer), [
    "B", "B", "A", "B", "B", "B", "B", "B", "C", "B", "B", "B", "B",
    "B", "B", "B", "B", "B", "A", "B", "B", "B", "B", "B", "B", "B",
    "B", "B", "C", "B", "B", "B", "C", "B", "A", "B", "B", "B", "B", "B"
  ]);
  assert.deepEqual(pkk.map((item) => item.answer), [
    "B", "B", "B", "C", "B", "C", "A", "D", "B", "A", "B", "B", "B", "B", "D",
    "C", "B", "D", "B", "C", "B", "C", "B", "B", "D", "B", "B", "C", "D", "B",
    "B", "C", "A", "C", "B", "B", "B", "B", "A", "D"
  ]);
});

test("materi dan soal Matematika mengikuti PDF sumber", () => {
  const win = loadContent();
  const study = win.STUDY_CONTENT.matematika;
  const topics = [
    "Persamaan Kuadrat",
    "Fungsi Kuadrat",
    "Operasi Aljabar Fungsi",
    "Fungsi Invers",
    "Komposisi Fungsi & Invers Komposisi"
  ];
  assert.equal(study.status, "tersedia");
  assert.match(study.sumber, /Ringkasan Materi & Latihan Soal ASAS Matematika Kelas XI\.pdf/);
  assert.deepEqual(study.topik, topics);
  assert.equal(study.materiRingkas.length, 5);
  assert.equal(study.flashcards.length, 10);
  assert.equal(study.poinPenting.length, 5);
  assert.equal(study.istilahPenting.length, 7);

  const list = win.QUESTION_BANK.matematika.latihan;
  assert.equal(list.length, 30);
  assert.deepEqual(list.map((item) => item.answer), [
    "B", "A", "C", "C", "B", "A", "B", "B", "A", "B",
    "B", "B", "A", "A", "B", "B", "A", "B", "C", "B",
    "A", "D", "A", "A", "D", "C", "B", "B", "A", "A"
  ]);
  assert.match(list[0].question, /x² − 7x \+ 12 = 0/);
  assert.match(list[25].question, /invers fungsi komposisi \(f ∘ g\)⁻¹\(x\)/);
  assert.equal(list[25].answer, "C");
});

test("materi dan soal Sejarah mengikuti PDF sumber", () => {
  const win = loadContent();
  const study = win.STUDY_CONTENT.sejarah;
  const topics = [
    "Latar Belakang & Tujuan Perjuangan",
    "Empat Bentuk Perlawanan",
    "Tokoh & Peristiwa Penting",
    "Fase Perlawanan & Nilai Keteladanan"
  ];
  assert.equal(study.status, "tersedia");
  assert.match(study.sumber, /Ringkasan Materi & Latihan Soal Sejarah\.txt/);
  assert.deepEqual(study.topik, topics);
  assert.equal(study.materiRingkas.length, 4);
  assert.ok(study.flashcards.length >= 8);
  assert.ok(study.poinPenting.length > 0);
  assert.ok(study.istilahPenting.length > 0);

  const list = win.QUESTION_BANK.sejarah.latihan;
  assert.equal(list.length, 40);
  assert.deepEqual(list.map((item) => item.answer), [
    "B", "D", "A", "C", "B", "C", "B", "B", "B", "B",
    "A", "B", "B", "D", "B", "B", "D", "C", "C", "D",
    "B", "B", "A", "A", "B", "D", "B", "A", "B", "B",
    "A", "A", "B", "A", "C", "B", "D", "A", "A", "B"
  ]);
  assert.match(list[0].options.B, /Belanda tidak mengakui kemerdekaan Indonesia/);
  assert.match(list[19].question, /kembali ke bentuk Negara Kesatuan Republik Indonesia/);
});

test("materi dan soal Bahasa Inggris mengikuti PDF sumber", () => {
  const win = loadContent();
  const study = win.STUDY_CONTENT["bahasa-inggris"];
  const topics = [
    "Expressing Opinions, Agreement, and Disagreement",
    "Analytical Exposition Text",
    "Hortatory Exposition Text",
    "Digital Literacy & Social Media Ethics (Netiquette)"
  ];
  assert.equal(study.status, "tersedia");
  assert.match(study.sumber, /Ringkasan Materi & Latihan Soal Bahasa Inggris Kelas XI Semester Gasal\.pdf/);
  assert.deepEqual(study.topik, topics);
  assert.equal(study.materiRingkas.length, 4);
  assert.equal(study.mindMap.cabang.length, 4);
  assert.ok(study.flashcards.length >= 12);
  assert.ok(study.poinPenting.length >= 5);
  assert.ok(study.istilahPenting.length >= 8);
  for (const branch of study.mindMap.cabang) assert.ok(topics.includes(branch.topik));

  const list = win.QUESTION_BANK["bahasa-inggris"].latihan;
  assert.equal(list.length, 40);
  assert.deepEqual(list.map((item) => item.id), Array.from({ length: 40 }, (_, i) => `bing-${i + 1}`));
  assert.deepEqual(list.map((item) => item.no), Array.from({ length: 40 }, (_, i) => i + 1));
  assert.deepEqual(list.map((item) => item.answer), [
    "B", "B", "B", "B", "A", "C", "B", "B", "D", "B",
    "B", "A", "B", "B", "B", "B", "B", "B", "B", "B",
    "B", "B", "B", "B", "B", "B", "C", "B", "B", "A",
    "B", "B", "B", "B", "B", "B", "A", "B", "C", "B"
  ]);
  assert.match(list[0].question, /replace printed textbooks with digital tablets/);
  assert.equal(list[0].answer, "B");
  assert.match(list[8].question, /In conclusion, sufficient sleep is not a luxury/);
  assert.equal(list[8].answer, "D");
  assert.match(list[9].question, /crucial/);
  assert.equal(list[9].answer, "B");
  assert.match(list[26].options.C, /two-factor authentication/i);
  assert.equal(list[26].answer, "C");
  assert.match(list[39].question, /verify this viral news/);
  assert.equal(list[39].answer, "B");
  for (const item of list) {
    assert.ok(topics.includes(item.topik), `${item.id}: topik asing ${item.topik}`);
    assert.ok(["A", "B", "C", "D", "E"].includes(item.answer));
    for (const letter of ["A", "B", "C", "D", "E"]) assert.ok(item.options[letter], `${item.id}: opsi ${letter} kosong`);
  }
});
