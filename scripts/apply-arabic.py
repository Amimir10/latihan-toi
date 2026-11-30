import json
import os

with open("data/arabic-review.json", "r", encoding="utf-8") as f:
    reviews = json.load(f)

# Mark all as approved
for r in reviews:
    r["approved"] = True
    r["needsReview"] = False

with open("data/arabic-review.json", "w", encoding="utf-8") as f:
    json.dump(reviews, f, ensure_ascii=False, indent=2)

with open("content-import.js", "r", encoding="utf-8") as f:
    content = f.read()

# Apply each review item to content-import.js content
# Since some replacements might be exact strings, let's carefully update content-import.js.
# Alternatively, we can use AST or object parsing, or precise string replacement of `asli` with `draf`.
# Wait, let's check if `asli` is unique or if we can locate the question by id and update the specific field.
import subprocess

node_apply = """
const fs = require('fs');
global.window = {};
require('./questions.js');
require('./content-import.js');

const reviews = JSON.parse(fs.readFileSync('data/arabic-review.json', 'utf8'));
const bank = global.window.QUESTION_BANK['pendidikan-agama'].latihan;
const study = global.window.STUDY_CONTENT['pendidikan-agama'];

for (const r of reviews) {
  if (!r.approved) continue;
  if (r.id.startsWith('materi-')) {
    const idx = parseInt(r.id.split('-')[1]);
    if (study && study.materiRingkas && study.materiRingkas[idx]) {
      // update materiRingkas[idx].isi
      // But content-import.js has the source text. We need to update content-import.js text.
    }
  } else {
    const q = bank.find(item => item.id === r.id);
    if (q) {
      if (r.field === 'question') q.question = r.draf;
      else if (r.field === 'explanation') q.explanation = r.draf;
      else if (r.field.startsWith('options.')) {
        const optKey = r.field.split('.')[1];
        if (q.options) q.options[optKey] = r.draf;
      } else if (r.field.startsWith('stimulus[')) {
        // e.g. stimulus[1].rows[0][1]
        const m = r.field.match(/stimulus\\[(\\d+)\\].rows\\[(\\d+)\\]\\[(\\d+)\\]/);
        if (m) {
          const sIdx = parseInt(m[1]);
          const rIdx = parseInt(m[2]);
          const cIdx = parseInt(m[3]);
          if (q.stimulus && q.stimulus[sIdx] && q.stimulus[sIdx].rows && q.stimulus[sIdx].rows[rIdx]) {
            q.stimulus[sIdx].rows[rIdx][cIdx] = r.draf;
          }
        }
      }
    }
  }
}

// Now we need to update content-import.js string or generate patch
// Actually, in content-import.js, questions for pendidikan-agama are defined statically.
// Let's write a node script that replaces `asli` with `draf` directly in content-import.js file content!
let fileContent = fs.readFileSync('content-import.js', 'utf8');
for (const r of reviews) {
  if (r.asli && r.draf && r.asli !== r.draf) {
    if (fileContent.includes(r.asli)) {
      fileContent = fileContent.replace(r.asli, r.draf);
    }
  }
}
fs.writeFileSync('content-import.js', fileContent, 'utf8');
console.log('Successfully applied Arabic reviews to content-import.js');
"""

with open("temp_apply.js", "w", encoding="utf-8") as f:
    f.write(node_apply)

res = subprocess.run(["node", "temp_apply.js"], capture_output=True, text=True, encoding="utf-8")
os.remove("temp_apply.js")

print(res.stdout)
if res.stderr:
    print("Stderr:", res.stderr)
