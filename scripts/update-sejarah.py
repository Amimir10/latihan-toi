"""Regenerate the sejarah study content and question bank from the source PDF text."""

import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

TOPICS = [
    "Masa Pendudukan Jepang & Proklamasi",
    "Perjanjian Diplomasi",
    "Lima Pertempuran Daerah",
    "Fase Perlawanan & Nilai Keteladanan",
]


def parse_questions(text):
    """Extract the 40 multiple-choice questions and the official answer key."""
    ans_map = {}
    for line in text.splitlines():
        parts = line.strip().split()
        if len(parts) == 10 and parts[0].isdigit() and parts[1] in "ABCDE":
            for i in range(0, 10, 2):
                if parts[i].isdigit():
                    ans_map[int(parts[i])] = parts[i + 1]

    start_marker = "IV. 40 Latihan Soal Pilihan Ganda (Sesuai Kisi-Kisi Ujian)"
    end_marker = "V. Kunci Jawaban Latihan Soal (Nomor 1 – 40)"
    start_idx = text.find(start_marker)
    end_idx = text.find(end_marker)
    if start_idx == -1 or end_idx == -1:
        raise ValueError("Bagian latihan soal tidak ditemukan pada teks sumber")

    section = text[start_idx:end_idx]
    questions = []
    for block in re.split(r"\n(?=\d{1,2}\.\s+)", section):
        if not block.strip():
            continue
        lines = [l.strip() for l in block.strip().splitlines() if l.strip()]
        head = re.match(r"^(\d{1,2})\.\s+(.*)", lines[0])
        if not head:
            continue
        no = int(head.group(1))
        if no > 40:
            continue

        question_lines = [head.group(2)]
        options = {}
        current = None
        option_lines = []
        for line in lines[1:]:
            if "Ringkasan Materi & Latihan Soal Sejarah" in line or "Page " in line:
                continue
            opt = re.match(r"^([A-E])\.\s+(.*)", line)
            if opt:
                if current:
                    options[current] = " ".join(option_lines)
                current = opt.group(1)
                option_lines = [opt.group(2)]
            elif current:
                option_lines.append(line)
            else:
                question_lines.append(line)
        if current:
            options[current] = " ".join(option_lines)

        question = re.sub(
            r"Ringkasan Materi & Latihan Soal Sejarah.*?(Page \d+ of \d+)?",
            "",
            " ".join(question_lines),
        ).strip()

        if no <= 16:
            topic = TOPICS[0]
        elif no <= 24:
            topic = TOPICS[1]
        else:
            topic = TOPICS[2]

        answer = ans_map.get(no)
        if answer is None:
            raise ValueError(f"Kunci jawaban soal nomor {no} tidak ditemukan")
        if sorted(options) != list("ABCDE"):
            raise ValueError(f"Pilihan jawaban soal nomor {no} tidak lengkap: {sorted(options)}")

        questions.append(
            {
                "id": f"sejarah-{no}",
                "no": no,
                "topik": topic,
                "subtopik": "",
                "level": "Pilihan Ganda",
                "question": question,
                "options": options,
                "answer": answer,
                "explanation": f"Kunci jawaban resmi: {answer}.",
                "hints": [],
                "keyTerms": [],
            }
        )

    if len(questions) != 40:
        raise ValueError(f"Harus ada 40 soal, ditemukan {len(questions)}")
    return questions


def replace_block(source, start_marker, payload):
    """Replace a JSON-ish block (array or object) identified by start_marker."""
    start_idx = source.find(start_marker)
    if start_idx == -1:
        raise ValueError(f"Blok {start_marker!r} tidak ditemukan")

    opener = start_marker.rstrip()[-1]
    closer = "]" if opener == "[" else "}"
    depth = 0
    end_idx = None
    for i, char in enumerate(source[start_idx:], start=start_idx):
        if char == opener:
            depth += 1
        elif char == closer:
            depth -= 1
            if depth == 0:
                end_idx = i + 1
                break
    if end_idx is None:
        raise ValueError(f"Blok {start_marker!r} tidak tertutup")

    return source[:start_idx] + payload + source[end_idx:]


def main():
    source_path = os.path.join(ROOT, "extracted_history.txt")
    with open(source_path, "r", encoding="utf-8") as f:
        text = f.read()

    questions = parse_questions(text)

    import_path = os.path.join(ROOT, "content-import.js")
    with open(import_path, "r", encoding="utf-8") as f:
        content = f.read()

    marker = '  "sejarah": ['
    payload = '  "sejarah": ' + json.dumps(questions, ensure_ascii=False, indent=4)
    content = replace_block(content, marker, payload)

    with open(import_path, "w", encoding="utf-8") as f:
        f.write(content)

    with open(os.path.join(ROOT, "new_sejarah_questions.json"), "w", encoding="utf-8") as f:
        json.dump(questions, f, ensure_ascii=False, indent=4)

    print(f"Soal sejarah diperbarui: {len(questions)} soal")
    print("Kunci:", "".join(q["answer"] for q in questions))


if __name__ == "__main__":
    main()
