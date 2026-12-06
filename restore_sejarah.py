import subprocess, os

ROOT = os.path.dirname(os.path.abspath(__file__))

# Get sejarah block from 5cad137
out = subprocess.run(['git', 'show', '5cad137:content-import.js'], capture_output=True, cwd=ROOT).stdout.decode('utf-8')
i = out.find('"sejarah": [')
j = out.find('"matematika": [', i)
sejarah_block = out[i:j].strip()
if sejarah_block.endswith(','):
    sejarah_block = sejarah_block[:-1]

with open("content-import.js", "r", encoding="utf-8") as f:
    current = f.read()

cur_i = current.find('"sejarah": [')
cur_j = current.find('"matematika": [', cur_i)

current = current[:cur_i] + sejarah_block + ",\n  " + current[cur_j:]

with open("content-import.js", "w", encoding="utf-8") as f:
    f.write(current)

print("Restored sejarah block from 5cad137 successfully.")
