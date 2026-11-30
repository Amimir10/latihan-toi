const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const LAYERS = [
  ["layout", "styles/layout.css"],
  ["components", "styles/components.css"],
  ["pages", "styles/pages.css"],
  ["utilities", "styles/utilities.css"]
];

test("Task 2 membuat file layer Fase 3 kosong", () => {
  for (const [layer, file] of LAYERS) {
    const css = read(file);
    assert.ok(css.startsWith(`@layer ${layer};\n`));
    assert.doesNotMatch(css, /!important/);
  }
});

test("Task 2 mengimpor layer Fase 3 setelah base tanpa mengubah urutan", () => {
  const css = read("styles/main.css").replace(/\?v=[^"')]*/g, "");
  const imports = [
    '@import url("../style.css") layer(legacy);',
    '@import url("tokens.css") layer(tokens);',
    '@import url("themes.css") layer(themes);',
    '@import url("base.css") layer(base);',
    '@import url("layout.css") layer(layout);',
    '@import url("components.css") layer(components);',
    '@import url("pages.css") layer(pages);',
    '@import url("utilities.css") layer(utilities);'
  ];
  let cursor = 0;
  for (const statement of imports) {
    const index = css.indexOf(statement, cursor);
    assert.notEqual(index, -1, `Import harus ada: ${statement}`);
    cursor = index + statement.length;
  }
});
