const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const readJson = (relative) => JSON.parse(read(relative));

test("Task 1 menyiapkan probe computed style Fase 3", () => {
  const source = read("test/helpers/fase3-style-probe.js");
  assert.match(source, /--capture/);
  assert.match(source, /--compare/);
  assert.match(source, /375/);
  assert.match(source, /640/);
  assert.match(source, /768/);
  assert.match(source, /1280/);
  assert.match(source, /light/);
  assert.match(source, /dark/);
  for (const selector of [
    "[data-subject-card]",
    ".subject-card-visible",
    ".nav-btn",
    ".option-btn",
    ".ai-tutor-message",
    ".result-actions .ink-btn"
  ]) {
    assert.ok(source.includes(selector), `Probe style harus mencakup ${selector}`);
  }
});

test("Task 1 menyiapkan probe interaksi deterministik Fase 3", () => {
  const source = read("test/helpers/fase3-interaction-probe.js");
  assert.match(source, /--capture/);
  assert.match(source, /--compare/);
  assert.match(source, /\/v1\/ai\/tutor/);
  assert.match(source, /Fetch\.fulfillRequest/);
  assert.match(source, /aiTutorInput/);
  assert.match(source, /finishBtn/);
  assert.match(source, /resultView/);
  assert.match(source, /dataset\.page/);
  assert.match(source, /location\.hash/);
});

test("Fixture baseline Fase 3 mengunci style dan interaksi Fase 2", () => {
  const style = readJson("test/fixtures/fase3-style-baseline.json");
  const interaction = readJson("test/fixtures/fase3-interaction-baseline.json");
  const manifest = readJson("test/fixtures/fase2-css-manifest.json");

  assert.ok(Array.isArray(style.scenarios) && style.scenarios.length > 0);
  assert.ok(Array.isArray(interaction.scenarios) && interaction.scenarios.length > 0);
  assert.ok(manifest.files && Array.isArray(manifest.files) && manifest.files.length > 0);
  assert.equal(style.phase, "fase2");
  assert.equal(interaction.phase, "fase2");
});

test("Helper browser Fase 3 tidak mengubah server atau backend", () => {
  const source = read("test/helpers/fase3-browser.js");
  assert.match(source, /dev-server\.js/);
  assert.match(source, /Fetch\.enable/);
  assert.doesNotMatch(source, /GROQ|sk-[A-Za-z0-9]/i);
});
