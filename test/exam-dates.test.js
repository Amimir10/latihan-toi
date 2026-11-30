const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const app = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");
const DAY_GROUPS = [
  { id: "pendidikan-agama", hari: "Selasa", grup: 1 },
  { id: "bahasa-indonesia", hari: "Rabu", grup: 2 },
  { id: "matematika", hari: "Kamis", grup: 3 },
  { id: "bahasa-inggris", hari: "Jumat", grup: 4 },
  { id: "konsentrasi-keahlian", hari: "Senin", grup: 5 },
  { id: "kreativitas-inovasi-kewirausahaan", hari: "Selasa", grup: 6 }
];

function slice(source, start, end) {
  const from = source.indexOf(start);
  assert.notEqual(from, -1, `marker awal tidak ditemukan: ${start}`);
  const to = source.indexOf(end, from);
  assert.notEqual(to, -1, `marker akhir tidak ditemukan: ${end}`);
  return source.slice(from, to);
}

function loadDateHelpers(source = app, groups = DAY_GROUPS, warnings = []) {
  const constants = slice(source, "const DAY_LABEL", "const ACCENTS");
  const helpers = slice(source, "function examDateParts", "function clamp");
  const sandbox = {
    window: { DAY_GROUPS: groups },
    console: { warn: (message) => warnings.push(String(message)) },
    Date,
    Math,
    Number,
    String,
    Set,
    __api: null
  };
  vm.createContext(sandbox);
  vm.runInContext(`${constants}\n${helpers}\n__api = {
    examDateParts,
    formatExamLong,
    formatExamShort,
    formatExamTile,
    formatExamRange,
    subjectExamLabel,
    examDateOnly,
    examDateForSubject,
    tDay
  };`, sandbox);
  return sandbox.__api;
}

test("tanggal grup diturunkan dari EXAM_START dan UTC", () => {
  const api = loadDateHelpers();
  assert.equal(api.examDateParts(3).weekdayLong, "Kamis");
  assert.equal(api.examDateParts(3).weekdayShort, "Kam");
  assert.equal(api.formatExamLong(3), "Kamis, 3 Desember 2026");
  assert.equal(api.formatExamShort(5), "7 Des 2026");
  assert.deepEqual(api.formatExamTile(6), { weekdayShort: "Sel", day: "8", monthShort: "Des" });
});

test("rentang ujian memakai en dash dan tahun sekali", () => {
  const api = loadDateHelpers();
  assert.equal(api.formatExamRange(1, 6), "1 – 8 Des 2026");
  assert.equal(api.formatExamRange(5, 6), "7 – 8 Des 2026");
});

test("wrapper lama tetap memakai formatter baru", () => {
  const api = loadDateHelpers();
  assert.equal(api.examDateOnly(3), "3 Desember 2026");
  assert.equal(api.examDateOnly(3, true), "3 Des 2026");
  assert.equal(api.tDay({ grup: 3, hari: "Jumat" }), "Kamis");
  assert.equal(api.examDateForSubject({ grup: 3, hari: "Jumat" }), "Kamis, 3 Desember 2026");
});

test("EXAM_START 30 November menyeberang bulan dengan benar", () => {
  const rolledSource = app.replace(/month:\s*11,\s*day:\s*1/, "month: 10, day: 30");
  const api = loadDateHelpers(rolledSource);
  assert.equal(api.formatExamLong(1), "Senin, 30 November 2026");
  assert.equal(api.formatExamLong(2), "Selasa, 1 Desember 2026");
  assert.equal(api.formatExamRange(1, 2), "30 Nov – 1 Des 2026");
  assert.equal(api.formatExamRange(1, 4), "30 Nov – 3 Des 2026");
});

test("hari DAY_GROUPS yang salah hanya memberi satu peringatan", () => {
  const warnings = [];
  const groups = [{ id: "pjok", hari: "Jumat", grup: 3 }];
  const api = loadDateHelpers(app, groups, warnings);
  assert.equal(api.subjectExamLabel({ grup: 3, hari: "Jumat" }), "Kamis, 3 Desember 2026");
  assert.equal(api.subjectExamLabel({ grup: 3, hari: "Jumat" }), "Kamis, 3 Desember 2026");
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /pjok/);
});

test("SUBJECTS tidak memakai DAY_LABEL sebagai sumber hari", () => {
  assert.doesNotMatch(app, /hari:\s*DAY_LABEL/);
});
