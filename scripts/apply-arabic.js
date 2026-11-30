const fs = require('fs');

const reviews = JSON.parse(fs.readFileSync('data/arabic-review.json', 'utf8'));
let content = fs.readFileSync('content-import.js', 'utf8');

// For each approved review, we replace `asli` with `draf` in content-import.js
let count = 0;
for (const r of reviews) {
  if (!r.approved) continue;
  // Make sure asli exists in content
  if (content.includes(r.asli)) {
    content = content.replace(r.asli, r.draf);
    count++;
    console.log(`Applied fix for ${r.id} (${r.field})`);
  } else {
    console.warn(`Warning: Could not find exact string for ${r.id} (${r.field})`);
  }
}

fs.writeFileSync('content-import.js', content, 'utf8');
console.log(`Successfully applied ${count} Arabic text fixes.`);
