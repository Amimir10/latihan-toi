const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const app = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");

test("permukaan ujian memakai formatter terpusat", () => {
  assert.match(app, /landingExamRange"\);[\s\S]{0,120}textContent\s*=\s*`Ujian \$\{formatExamRange\(1,\s*6\)\}`/);
  assert.match(app, /scheduleDateBadge"\)\.textContent\s*=\s*formatExamShort\(1\)/);
  assert.match(app, /activeSubjectHari"\)\.textContent\s*=\s*`\$\{subjectExamLabel\(subject\)\}\s*·\s*Grup/);
  assert.match(app, /examDateLabel"\)\.textContent\s*=\s*formatExamLong\(subject\.grup\)/);
  assert.match(app, /introSubjectSchedule"\)\.textContent\s*=\s*`\$\{formatExamLong\(meta\.grup\)\}\s*·\s*Grup/);
  assert.match(app, /introExamBadge"\)\.innerHTML\s*=\s*dateTileHtml\(meta\.grup\)/);
  assert.doesNotMatch(app, /Jadwal \$\{examDateOnly/);
});

test("badge intro memakai date tile dan status badge tetap terpisah", () => {
  assert.doesNotMatch(html, /id="introExamBadge"[^>]*class="study-status"/);
  assert.match(html, /id="introExamBadge"[^>]*class="date-tile-wrap"/);
  assert.match(html, /id="studyStatusBadge"[^>]*class="study-status"/);
});
