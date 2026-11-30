const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const app = read("app.js");
const css = read("styles/components.css");

function section(source, start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from);
  if (from < 0 || to < 0) throw new Error(`Bagian tidak ditemukan: ${start}`);
  return source.slice(from, to);
}

const render = section(app, "function renderStudyFlashcards(", "\n  function renderStudyPoin(");
const clickHandler = section(app, '$("studyBody").addEventListener("click"', '$("studyBody").addEventListener("change"');
const keydownHandler = section(app, "function handleKeydown(event)", "\n  function bindEvents()");
const flashcardCss = section(css, ".flashcard {", ".ai-tutor-panel {");
const reducedMotionCss = css.slice(css.lastIndexOf("@media (prefers-reduced-motion: reduce)"));
const flipBranch = section(clickHandler, 'if (action === "flip" || flipCard)', 'if (action === "master")');

test("flashcard merender dua sisi sekaligus tanpa class revealed lama", () => {
  assert.match(render, /class="flashcard[^"]*"/);
  assert.match(render, /flashcard-inner/);
  assert.match(render, /flashcard-face is-front/);
  assert.match(render, /flashcard-face is-back/);
  assert.match(render, /renderKeyTerms\(card\.pertanyaan/);
  assert.match(render, /renderKeyTerms\(card\.jawaban/);
  assert.match(render, /Pertanyaan/);
  assert.match(render, />Jawaban</);
  assert.doesNotMatch(render, /revealed/);
});

test("flashcard bisa difokuskan dan sisi tersembunyi tidak terbaca", () => {
  assert.match(render, /role="button"/);
  assert.match(render, /tabindex="0"/);
  assert.match(render, /aria-label="Balik kartu"/);
  assert.match(render, /aria-pressed="/);
  assert.match(render, /aria-hidden="/);
  assert.match(render, /inert/);
  assert.match(render, /dir="auto"/);
});

test("aksi flip hanya mengubah class dan ARIA tanpa render ulang", () => {
  assert.match(flipBranch, /state\.studyRevealed = !state\.studyRevealed/);
  assert.match(flipBranch, /classList\.toggle\(["']is-flipped["']/);
  assert.match(flipBranch, /aria-hidden/);
  assert.match(flipBranch, /inert/);
  assert.match(flipBranch, /Tampilkan Pertanyaan/);
  assert.match(flipBranch, /Tampilkan Jawaban/);
  assert.match(flipBranch, /return/);
  assert.doesNotMatch(flipBranch, /renderStudy\(\)/);
  assert.doesNotMatch(flipBranch, /renderShell\(\)/);
});

test("kartu bisa diklik untuk flip berulang", () => {
  assert.match(clickHandler, /closest\(["']\.flashcard["']\)/);
  assert.match(clickHandler, /classList\.toggle\(["']is-flipped["']/);
  assert.doesNotMatch(clickHandler, /\.flashcard\.revealed/);
});

test("kartu baru dari aksi lain mulai dari sisi depan", () => {
  for (const action of ['"prev"', '"next"']) {
    const start = clickHandler.indexOf(`if (action === ${action}`);
    const branch = clickHandler.slice(start, clickHandler.indexOf("if (action === ", start + 8));
    assert.match(branch, /state\.studyRevealed = false/);
  }
  assert.match(clickHandler, /renderStudy\(\)/);
});

test("Enter dan Spasi pada kartu membalik tanpa bentrok dengan handler global", () => {
  assert.match(keydownHandler, /closest\(["']\.flashcard["']\)/);
  assert.match(keydownHandler, /event\.key === "Enter" \|\| event\.key === " "/);
  assert.match(keydownHandler, /event\.preventDefault\(\)/);
});

test("CSS flip memakai 3D transform dengan tinggi fleksibel", () => {
  assert.match(flashcardCss, /perspective:\s*1200px/);
  assert.match(flashcardCss, /\.flashcard-inner\s*\{[^}]*display:\s*grid/);
  assert.match(flashcardCss, /\.flashcard-inner\s*\{[^}]*transform-style:\s*preserve-3d/);
  assert.match(flashcardCss, /transition:\s*transform\s+520ms\s+var\(--fx-ease\)/);
  assert.match(flashcardCss, /\.flashcard\.is-flipped\s+\.flashcard-inner\s*\{[^}]*rotateY\(180deg\)/);
  assert.match(flashcardCss, /\.flashcard-face\.is-back\s*\{[^}]*rotateY\(180deg\)/);
  assert.match(flashcardCss, /backface-visibility:\s*hidden/);
  assert.match(flashcardCss, /-webkit-backface-visibility:\s*hidden/);
  assert.match(flashcardCss, /grid-area:\s*1\s*\/\s*1/);
  assert.doesNotMatch(flashcardCss, /(?<!min-)height:\s*\d+px/);
  assert.match(flashcardCss, /\.flashcard-face\s*\{[^}]*overflow:\s*auto/);
});

test("reduced motion mengganti flip dengan crossfade 180ms tanpa rotasi", () => {
  assert.match(reducedMotionCss, /\.flashcard-inner[\s\S]{0,240}transition:\s*opacity\s+180ms/);
  assert.match(reducedMotionCss, /\.flashcard[\s\S]{0,400}opacity:\s*0/);
  assert.match(reducedMotionCss, /\.flashcard[\s\S]{0,400}opacity:\s*1/);
  assert.doesNotMatch(reducedMotionCss, /\.flashcard[\s\S]{0,400}rotateY/);
});

test("tampilan flashcard ringkas secara global dan tipografinya tidak berlebihan", () => {
  assert.match(render, /text-sm font-semibold leading-7/);
  assert.match(flashcardCss, /\.flashcard\s*\{[^}]*min-height:\s*176px/);
  assert.match(flashcardCss, /\.flashcard-face\s*\{[^}]*min-height:\s*176px/);
  assert.match(flashcardCss, /\.flashcard-face\s*\{[^}]*padding:\s*1rem/);
  assert.doesNotMatch(flashcardCss, /\.flashcard-face\s*\{[^}]*padding:\s*1\.25rem/);
  assert.doesNotMatch(flashcardCss, /@media \(max-width: 640px\)/);
});

test("kartu memenuhi lebar panelnya di desktop", () => {
  assert.match(flashcardCss, /\.flashcard\s*\{[^}]*display:\s*block/);
  assert.match(flashcardCss, /\.flashcard\s*\{[^}]*width:\s*100%/);
});

test("CSS revealed lama sudah dihapus", () => {
  assert.doesNotMatch(css, /\.flashcard\.revealed/);
});
