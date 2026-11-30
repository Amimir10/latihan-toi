const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "markdown.js"), "utf8");

function loadMarkdown() {
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: "markdown.js" });
  return sandbox.window.ASAS_MARKDOWN;
}

test("inline Markdown merender bold, italic, dan code", () => {
  const md = loadMarkdown();
  const html = md.toInlineHtml("Ini **tebal**, *miring*, dan `kode`.");
  assert.match(html, /<strong class="md-strong">tebal<\/strong>/);
  assert.match(html, /<em class="md-em">miring<\/em>/);
  assert.match(html, /<code class="md-code">kode<\/code>/);
});

test("blok Markdown merender heading, paragraf, daftar, quote, dan code", () => {
  const md = loadMarkdown();
  const html = md.toHtml("# Judul\n\nParagraf **tebal**.\n\n- satu\n- dua\n\n> kutipan\n\n```\n<b>mentah</b>\n```");
  assert.match(html, /<h3 class="md-heading">Judul<\/h3>/);
  assert.match(html, /<p class="md-paragraph">Paragraf <strong class="md-strong">tebal<\/strong>\.<\/p>/);
  assert.match(html, /<ul class="md-list"><li>satu<\/li><li>dua<\/li><\/ul>/);
  assert.match(html, /<blockquote class="md-quote">kutipan<\/blockquote>/);
  assert.match(html, /<pre class="md-pre"><code class="md-code-block">&lt;b&gt;mentah&lt;\/b&gt;<\/code><\/pre>/);
});

test("daftar bernomor dan baris baru tetap terbaca", () => {
  const md = loadMarkdown();
  const html = md.toHtml("1. pertama\n2. kedua\n\nbaris satu\nbaris dua");
  assert.match(html, /<ol class="md-list md-list-ordered"><li>pertama<\/li><li>kedua<\/li><\/ol>/);
  assert.match(html, /baris satu<br>baris dua/);
});

test("HTML mentah dan atribut berbahaya tidak dipercaya", () => {
  const md = loadMarkdown();
  const html = md.toHtml('<img src=x onerror="alert(1)"><script>bocor()</script>');
  assert.doesNotMatch(html, /<img/i);
  assert.doesNotMatch(html, /<script/i);
  assert.doesNotMatch(html, /onerror="|onerror='/i);
  assert.match(html, /&lt;img/);
  assert.match(html, /&lt;script/);
});

test("renderInto menulis HTML hasil parser, bukan konten mentah", () => {
  const md = loadMarkdown();
  const element = { innerHTML: "" };
  md.renderInto(element, "**aman** <script>bocor()</script>");
  assert.equal(element.innerHTML, md.toHtml("**aman** <script>bocor()</script>"));
  assert.doesNotMatch(element.innerHTML, /<script/i);
});

test("Markdown inti tetap aman dari HTML dan protokol berbahaya", () => {
  const md = loadMarkdown();
  const html = md.toHtml("[tautan](javascript:alert(1)) <svg onload=alert(1)>");
  assert.doesNotMatch(html, /<svg\b/i);
  assert.doesNotMatch(html, /<[^>]+\s(?:on\w+|href|src)\s*=/i);
  assert.match(html, /&lt;svg/);
  assert.match(html, /\[tautan\]\(javascript:alert\(1\)\)/);
});

test("link Markdown yang aman dirender dan tautan berbahaya tetap aman", () => {
  const md = loadMarkdown();
  const safe = md.toHtml("[situs](https://example.com)");
  const unsafe = md.toHtml("[jahat](javascript:alert(1))");
  assert.match(safe, /<a class="md-link" href="https:\/\/example\.com" rel="noopener noreferrer" target="_blank">situs<\/a>/);
  assert.doesNotMatch(unsafe, /<a\b/i);
  assert.match(unsafe, /\[jahat\]\(javascript:alert\(1\)\)/);
});

test("dukungan lengkap bold, italic, heading level 1-6, daftar, paragraf, blockquote, dan code di seluruh bagian website", () => {
  const md = loadMarkdown();
  const input = "# Heading 1\n## Heading 2\n### Heading 3\n**Bold text**\n*Italic text*\n- Item 1\n- Item 2\n1. Ordered 1\n2. Ordered 2\n> Blockquote text\n`inline code`\n\nParagraf biasa.";
  const html = md.toHtml(input);
  assert.match(html, /<h3 class="md-heading">Heading 1<\/h3>/);
  assert.match(html, /<h3 class="md-heading">Heading 2<\/h3>/);
  assert.match(html, /<h4 class="md-heading">Heading 3<\/h4>/);
  assert.match(html, /<strong class="md-strong">Bold text<\/strong>/);
  assert.match(html, /<em class="md-em">Italic text<\/em>/);
  assert.match(html, /<ul class="md-list"><li>Item 1<\/li><li>Item 2<\/li><\/ul>/);
  assert.match(html, /<ol class="md-list md-list-ordered"><li>Ordered 1<\/li><li>Ordered 2<\/li><\/ol>/);
  assert.match(html, /<blockquote class="md-quote">Blockquote text<\/blockquote>/);
  assert.match(html, /<code class="md-code">inline code<\/code>/);
  assert.match(html, /<p class="md-paragraph">Paragraf biasa\.<\/p>/);
});

test("link relatif dan fragment aman tetap dirender", () => {
  const md = loadMarkdown();
  assert.match(md.toHtml("[rel](/materi)"), /href="\/materi"/);
  assert.match(md.toHtml("[bagian](#ringkas)"), /href="#ringkas"/);
});

test("format Markdown inti tetap konsisten pada inline dan blok", () => {
  const md = loadMarkdown();
  const inline = md.toInlineHtml("**tebal** *miring* `kode`");
  const block = md.toHtml("**tebal** *miring* `kode`");
  assert.match(inline, /<strong class="md-strong">tebal<\/strong>/);
  assert.match(inline, /<em class="md-em">miring<\/em>/);
  assert.match(inline, /<code class="md-code">kode<\/code>/);
  assert.match(block, /<strong class="md-strong">tebal<\/strong>/);
  assert.match(block, /<em class="md-em">miring<\/em>/);
  assert.match(block, /<code class="md-code">kode<\/code>/);
});

test("tabel GFM merender header, perataan, dan isi inline Markdown", () => {
  const md = loadMarkdown();
  const html = md.toHtml("| No. | Tahun | Catatan |\n|:---|---:|:--:|\n| **1** | `2024` | [situs](https://example.com) |");
  assert.match(html, /<div class="md-table-wrap"><table class="md-table">/);
  assert.match(html, /<th class="md-align-left">No\.<\/th>/);
  assert.match(html, /<th class="md-align-right">Tahun<\/th>/);
  assert.match(html, /<th class="md-align-center">Catatan<\/th>/);
  assert.match(html, /<td class="md-align-left" data-label="No\."><strong class="md-strong">1<\/strong><\/td>/);
  assert.match(html, /<td class="md-align-right" data-label="Tahun"><code class="md-code">2024<\/code><\/td>/);
  assert.match(html, /<td class="md-align-center" data-label="Catatan"><a class="md-link" href="https:\/\/example\.com" rel="noopener noreferrer" target="_blank">situs<\/a><\/td>/);
  assert.match(html, /<\/table><\/div>/);
});

test("tabel tanpa pipa luar dan kolom tidak rata tetap terbaca", () => {
  const md = loadMarkdown();
  const html = md.toHtml("No. | Tahun\n--- | ---\n1 | 2024 | tambahan\n2");
  assert.match(html, /<div class="md-table-wrap"><table class="md-table">/);
  assert.equal((html.match(/<td\b/g) || []).length, 6);
  assert.match(html, /data-label="Tahun">2024<\/td>/);
  assert.match(html, /data-label="">tambahan<\/td>/);
  assert.match(html, /data-label="No\.">2<\/td>/);
});

test("HTML berbahaya di sel tabel tetap ter-escape", () => {
  const md = loadMarkdown();
  const html = md.toHtml("| Sel |\n| --- |\n| <img src=x onerror=alert(1)> |");
  assert.match(html, /<table class="md-table">/);
  assert.doesNotMatch(html, /<img\b/i);
  assert.doesNotMatch(html, /<[^>]*\sonerror=/i);
  assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/);
});

test("garis pemisah Markdown sendirian menjadi hr, bukan daftar", () => {
  const md = loadMarkdown();
  const html = md.toHtml("---\n\n- item\n\n***\n\n___\n\n--- teks");
  assert.equal((html.match(/<hr class="md-hr">/g) || []).length, 3);
  assert.match(html, /<ul class="md-list"><li>item<\/li><\/ul>/);
  assert.match(html, /<p class="md-paragraph">--- teks<\/p>/);
});

test("tabel yang baris pemisahnya belum ada tampil sebagai paragraf", () => {
  const md = loadMarkdown();
  const html = md.toHtml("| No. | Tahun |\n| 1 | 2024 |");
  assert.doesNotMatch(html, /<table\b/);
  assert.match(html, /<p class="md-paragraph">\| No\. \| Tahun \|<br>\| 1 \| 2024 \|<\/p>/);

  const partial = md.toHtml("| No. |\n|---");
  assert.doesNotMatch(partial, /<table\b/);
  assert.match(partial, /<p class="md-paragraph">\| No\. \|<br>\|---<\/p>/);
});

test("deteksi otomatis membungkus teks Arab dengan span ar tanpa merusak nomor dan kurung", () => {
  const md = loadMarkdown();
  const html = md.toHtml("(1) اِ َّن فِيْ خَلْقِ ِضْرَْ اﻻَو (= a)");
  assert.match(html, /<span class="ar" dir="rtl" lang="ar">/);
  assert.match(html, /\(1\) <span class="ar" dir="rtl" lang="ar">/);
  assert.match(html, /<\/span> \(= a\)/);
  const plain = md.toHtml("Teks tanpa Arab tetap aman.");
  assert.doesNotMatch(plain, /<span class="ar"/);
});
