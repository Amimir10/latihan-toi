import re

text = open("source_materi/extracted_mkk.txt", encoding="utf-8").read()
ans_map = {}
for line in text.splitlines():
    # Example line: "1 B 9 B 17 B 25 B 33 B"
    tokens = line.strip().split()
    if len(tokens) == 10:
        valid = True
        pairs = []
        for i in range(0, 10, 2):
            if tokens[i].isdigit() and tokens[i+1] in "ABCDE":
                pairs.append((int(tokens[i]), tokens[i+1]))
            else:
                valid = False
                break
        if valid:
            for no, ans in pairs:
                ans_map[no] = ans

print("Parsed answers:", len(ans_map), ans_map)
