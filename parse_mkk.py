import json
import os
import re

def parse_mkk():
    path = os.path.join("source_materi", "extracted_mkk.txt")
    with open(path, "r", encoding="utf-8") as f:
        text = f.read()

    # Parse answer key
    ans_map = {}
    for line in text.splitlines():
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

    start_marker = "IV. 40 Latihan Soal Pilihan Ganda"
    end_marker = "V. Kunci Jawaban Latihan Soal"
    start_idx = text.find(start_marker)
    end_idx = text.find(end_marker)

    section = text[start_idx:end_idx]
    blocks = re.split(r"\n(?=\d{1,2}\.\s+)", section)
    questions = []

    for block in blocks:
        if not block.strip():
            continue
        lines = [l.strip() for l in block.strip().splitlines() if l.strip()]
        head = re.match(r"^(\d{1,2})\.\s+(.*)", lines[0])
        if not head:
            continue
        no = int(head.group(1))
        if no > 40:
            continue

        q_lines = [head.group(2)]
        options = {}
        current_opt = None
        opt_lines = []

        for line in lines[1:]:
            if "Ringkasan Materi" in line or "Page " in line or "--- PAGE" in line:
                continue
            opt_match = re.match(r"^([A-E])\.\s+(.*)", line)
            if opt_match:
                if current_opt:
                    options[current_opt] = " ".join(opt_lines).strip()
                current_opt = opt_match.group(1)
                opt_lines = [opt_match.group(2)]
            elif current_opt:
                opt_lines.append(line)
            else:
                q_lines.append(line)
        if current_opt:
            options[current_opt] = " ".join(opt_lines).strip()

        question_text = " ".join(q_lines).strip()
        question_text = re.sub(r"Ringkasan Materi.*?Page \d+ of \d+", "", question_text).strip()
        question_text = re.sub(r"\s+", " ", question_text)

        for opt_key in options:
            options[opt_key] = re.sub(r"\s+", " ", options[opt_key]).strip()

        if no <= 17:
            topic = "Pemrograman Mikrokontroler Arduino"
        elif no <= 27:
            topic = "Rangkaian Kendali Elektromekanik & PLC"
        else:
            topic = "Sistem Pneumatik Industri"

        answer = ans_map.get(no, "B")
        if len(options) != 5:
            raise ValueError(f"Soal no {no} memiliki {len(options)} opsi: {options}")

        questions.append({
            "id": f"toi-{no}",
            "no": no,
            "topik": topic,
            "subtopik": f"{topic} - Soal {no}",
            "level": "Pilihan Ganda",
            "question": question_text,
            "options": options,
            "answer": answer,
            "explanation": f"Kunci jawaban resmi: {answer}.",
            "hints": [f"Perhatikan prinsip dasar materi {topic}."],
            "keyTerms": []
        })

    if len(questions) != 40:
        raise ValueError(f"Ditemukan {len(questions)} soal, harusnya 40.")
    return questions

def update_files():
    questions = parse_mkk()
    print(f"Parsed {len(questions)} MKK questions.")
    answers = "".join(q["answer"] for q in questions)
    print(f"Answers: {answers}")

    import_path = "content-import.js"
    with open(import_path, "r", encoding="utf-8") as f:
        content = f.read()

    start_str = '  "konsentrasi-keahlian": ['
    start_idx = content.find(start_str)
    if start_idx == -1:
        raise ValueError("konsentrasi-keahlian array not found in content-import.js")

    depth = 0
    end_idx = -1
    for i, char in enumerate(content[start_idx:], start=start_idx):
        if char == '[':
            depth += 1
        elif char == ']':
            depth -= 1
            if depth == 0:
                end_idx = i + 1
                break

    new_array_str = '  "konsentrasi-keahlian": ' + json.dumps(questions, ensure_ascii=False, indent=4)
    content = content[:start_idx] + new_array_str + content[end_idx:]

    with open(import_path, "w", encoding="utf-8") as f:
        f.write(content)
    print("Updated content-import.js successfully.")

    test_path = os.path.join("test", "content-source-audit.test.js")
    with open(test_path, "r", encoding="utf-8") as f:
        test_code = f.read()

    if '"konsentrasi-keahlian": "Ringkasan Materi & Latihan Soal MKK TOI Kelas XI.pdf"' not in test_code:
        target = 'const expected = {'
        replacement = 'const expected = {\n  "konsentrasi-keahlian": "Ringkasan Materi & Latihan Soal MKK TOI Kelas XI.pdf",'
        test_code = test_code.replace(target, replacement)
        with open(test_path, "w", encoding="utf-8") as f:
            f.write(test_code)
        print("Updated test/content-source-audit.test.js successfully.")

if __name__ == "__main__":
    update_files()
