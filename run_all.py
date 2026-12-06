import subprocess

print("1. Running update-sejarah.py...")
subprocess.run(["python", "scripts/update-sejarah.py"], check=True)

print("2. Running update_study_mkk.py...")
subprocess.run(["python", "update_study_mkk.py"], check=True)

print("3. Running parse_mkk.py...")
subprocess.run(["python", "parse_mkk.py"], check=True)

print("4. Running tests...")
res = subprocess.run(["node", "--test", "test/"], capture_output=True, text=True)
print(res.stdout)
print(res.stderr)
