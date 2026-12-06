import json
import re
import unicodedata
import os
import subprocess

os.makedirs("data", exist_ok=True)

node_script = """
global.window = {};
require('./questions.js');
require('./content-import.js');
const bank = global.window.QUESTION_BANK;
const study = global.window.STUDY_CONTENT;

const arabicPresRegex = /[\\uFB50-\\uFDFF\\uFE70-\\uFEFF]/;
const results = [];

// 1. Check QUESTION_BANK['pendidikan-agama']
const paiBank = bank['pendidikan-agama'];
if (paiBank && paiBank.latihan) {
  paiBank.latihan.forEach(q => {
    const fieldsToCheck = [];
    if (q.question) fieldsToCheck.push({ field: 'question', val: q.question });
    if (q.explanation) fieldsToCheck.push({ field: 'explanation', val: q.explanation });
    if (q.hints && Array.isArray(q.hints)) {
      q.hints.forEach((h, idx) => fieldsToCheck.push({ field: `hints[${idx}]`, val: h }));
    }
    if (q.options && typeof q.options === 'object') {
      for (const [optKey, optVal] of Object.entries(q.options)) {
        fieldsToCheck.push({ field: `options.${optKey}`, val: optVal });
      }
    }
    if (q.stimulus && Array.isArray(q.stimulus)) {
      q.stimulus.forEach((s, idx) => {
        if (s.text) fieldsToCheck.push({ field: `stimulus[${idx}].text`, val: s.text });
        if (s.rows && Array.isArray(s.rows)) {
          s.rows.forEach((row, rIdx) => {
            row.forEach((cell, cIdx) => {
              fieldsToCheck.push({ field: `stimulus[${idx}].rows[${rIdx}][${cIdx}]`, val: cell });
            });
          });
        }
      });
    }

    let matched = false;
    const matches = [];
    fieldsToCheck.forEach(f => {
      if (arabicPresRegex.test(f.val)) {
        matched = true;
        matches.push(f);
      }
    });

    if (matched) {
      results.push({ id: q.id, type: 'question', matches });
    }
  });
}

// 2. Check STUDY_CONTENT['pendidikan-agama']
const paiStudy = study['pendidikan-agama'];
if (paiStudy) {
  if (paiStudy.materiRingkas) {
    paiStudy.materiRingkas.forEach((m, idx) => {
      if (arabicPresRegex.test(m.isi)) {
        results.push({ id: `materi-${idx}`, type: 'materi', matches: [{ field: `materiRingkas[${idx}].isi`, val: m.isi }] });
      }
    });
  }
}

console.log(JSON.stringify(results, null, 2));
"""

with open("temp_ext_all.js", "w", encoding="utf-8") as f:
    f.write(node_script)

res = subprocess.run(["node", "temp_ext_all.js"], capture_output=True, text=True, encoding="utf-8")
os.remove("temp_ext_all.js")

if res.returncode != 0:
    print("Node error:", res.stderr)
    exit(1)

items = json.loads(res.stdout)
review_data = []
arabic_seq_regex = re.compile(r'([\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:\s+[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*)')

for item in items:
    for m in item["matches"]:
        original = m["val"]
        def fix_frag(match_obj):
            frag = match_obj.group(1)
            if re.search(r'[\uFB50-\uFDFF\uFE70-\uFEFF]', frag):
                return unicodedata.normalize('NFKC', ''.join(reversed(frag)))
            return frag

        draft = arabic_seq_regex.sub(fix_frag, original)
        review_data.append({
            "id": item["id"],
            "field": m["field"],
            "asli": original,
            "draf": draft,
            "needsReview": True,
            "approved": False
        })

with open("data/arabic-review.json", "w", encoding="utf-8") as f:
    json.dump(review_data, f, ensure_ascii=False, indent=2)

print(f"Generated {len(review_data)} review entries in data/arabic-review.json")
