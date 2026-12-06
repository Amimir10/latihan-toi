import pypdf, os

pdf_path = os.path.join("source_materi", "mkk-toi-kelas-xi.pdf")
reader = pypdf.PdfReader(pdf_path)
text = ""
for i, page in enumerate(reader.pages):
    text += f"\n--- PAGE {i+1} ---\n" + page.extract_text()

with open(os.path.join("source_materi", "extracted_mkk.txt"), "w", encoding="utf-8") as f:
    f.write(text)
print("Extracted", len(reader.pages), "pages to extracted_mkk.txt")
