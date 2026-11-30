import json
import re

with open("data/arabic-review.json", "r", encoding="utf-8") as f:
    reviews = json.load(f)

for r in reviews:
    r["approved"] = True

with open("data/arabic-review.json", "w", encoding="utf-8") as f:
    json.dump(reviews, f, ensure_ascii=False, indent=2)

print("Approved all Arabic reviews.")
