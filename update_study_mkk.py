"""Properly format konsentrasi-keahlian in content-import.js."""

import json
import os

ROOT = os.path.dirname(os.path.abspath(__file__))

def main():
    import_path = os.path.join(ROOT, "content-import.js")
    with open(import_path, "r", encoding="utf-8") as f:
        content = f.read()

    # Let's read the current konsentrasi-keahlian STUDY_CONTENT object and fix it.
    # We can replace the konsentrasi-keahlian STUDY_CONTENT part with the correct schema.
    
    study_data = {
        "status": "tersedia",
        "sumber": "Disusun dari PDF sumber: Ringkasan Materi & Latihan Soal MKK TOI Kelas XI.pdf.",
        "topik": [
            "Pemrograman Mikrokontroler Arduino",
            "Rangkaian Kendali Elektromekanik & PLC",
            "Sistem Pneumatik Industri"
        ],
        "materiRingkas": [
            {
                "judul": "Pemrograman Mikrokontroler Arduino",
                "isi": "Membahas fungsi delay(ms) untuk jeda waktu, analogWrite() untuk PWM 8-bit (0-255) pengatur kecerahan/kecepatan, troubleshooting LED (polaritas, pinMode, resistor 220-330Ω), pembacaan sensor analog (analogRead 0-1023) dan digital (digitalRead), input push button (INPUT_PULLUP), kontrol motor servo (Servo.h, attach(), write()), driver motor DC H-Bridge L293D (Enable, IN1/IN2, pengereman dinamis), serta sensor jarak ultrasonik HC-SR04."
            },
            {
                "judul": "Rangkaian Kendali Elektromekanik & PLC",
                "isi": "Membahas Magnetic Contactor (koil A1-A2, kontak utama 1-2, 3-4, 5-6, kontak bantu NO 13-14 untuk pengunci/self-holding paralel START, kontak NC 21-22 untuk interlock/pengunci silang seri koil), Thermal Overload Relay (TOR 95-96 NC beban lebih), konfigurasi motor 3 fasa Hubungan Bintang (Star/Y), serta analisis gangguan system failure PLC."
            },
            {
                "judul": "Sistem Pneumatik Industri",
                "isi": "Membahas Air Service Unit FRL (Filter, Regulator, Lubricator), Katup Kontrol Arah 3/2 dan 5/2, Katup Kontrol Kecepatan One-Way Flow Control (Throttle Valve), Katup Logika AND dan OR, Quick Exhaust Valve, Time Delay Valve, silinder kerja tunggal & ganda, serta roller limit switch untuk urutan otomatis A+ B+ A- B-."
            }
        ],
        "mindMap": {
            "pusat": "MKK Teknik Otomasi Industri",
            "cabang": [
                {
                    "judul": "Pemrograman Mikrokontroler Arduino",
                    "topik": "Pemrograman Mikrokontroler Arduino",
                    "anak": [
                        "delay() & PWM analogWrite()",
                        "Troubleshooting LED",
                        "analogRead() & digitalRead()",
                        "Push Button INPUT_PULLUP",
                        "Motor Servo (Servo.h)",
                        "Driver Motor DC L293D",
                        "Sensor HC-SR04"
                    ]
                },
                {
                    "judul": "Rangkaian Kendali & PLC",
                    "topik": "Rangkaian Kendali Elektromekanik & PLC",
                    "anak": [
                        "Magnetic Contactor",
                        "Self-Holding & Interlock",
                        "Thermal Overload Relay (TOR)",
                        "Hubungan Bintang (Star/Y)",
                        "System Failure PLC"
                    ]
                },
                {
                    "judul": "Sistem Pneumatik Industri",
                    "topik": "Sistem Pneumatik Industri",
                    "anak": [
                        "Unit FRL (Filter, Regulator, Lubricator)",
                        "Katup 3/2 & 5/2",
                        "Katup Logika AND & OR",
                        "Quick Exhaust & Flow Control",
                        "Silinder Kerja Tunggal & Ganda",
                        "Roller Limit Switch (A+ B+ A- B-)"
                    ]
                }
            ]
        },
        "flashcards": [
            {"id": "toi-f1", "topik": "Pemrograman Mikrokontroler Arduino", "jenis": "Pengertian", "pertanyaan": "Fungsi analogWrite() pada Arduino", "jawaban": "Mengatur sinyal PWM 8-bit (0-255) untuk kecerahan LED atau kecepatan motor."},
            {"id": "toi-f2", "topik": "Pemrograman Mikrokontroler Arduino", "jenis": "Pengertian", "pertanyaan": "Fungsi pin Enable (EN1/EN2) pada IC L293D", "jawaban": "Mengaktifkan kanal driver motor dan mengatur kecepatan jika diberi sinyal PWM."},
            {"id": "toi-f3", "topik": "Pemrograman Mikrokontroler Arduino", "jenis": "Pengertian", "pertanyaan": "Kondisi Both Inputs HIGH pada L293D", "jawaban": "Kedua terminal motor berpotensi sama, menyebabkan pengereman dinamis cepat."},
            {"id": "toi-f4", "topik": "Rangkaian Kendali Elektromekanik & PLC", "jenis": "Pengertian", "pertanyaan": "Pemasangan Self-Holding (Pengunci)", "jawaban": "Kontak bantu NO (13-14) kontaktor dipasang paralel dengan tombol START."},
            {"id": "toi-f5", "topik": "Rangkaian Kendali Elektromekanik & PLC", "jenis": "Pengertian", "pertanyaan": "Pemasangan Interlock (Pengunci Silang)", "jawaban": "Kontak bantu NC kontaktor dipasang seri dengan koil kontaktor lawan agar tidak menyala bersamaan."},
            {"id": "toi-f6", "topik": "Sistem Pneumatik Industri", "jenis": "Pengertian", "pertanyaan": "Fungsi Katup Two-Pressure Valve (AND)", "jawaban": "Keluaran aktif hanya jika kedua masukan (X dan Y) mendapat tekanan bersamaan (pengaman dua tangan)."},
            {"id": "toi-f7", "topik": "Sistem Pneumatik Industri", "jenis": "Pengertian", "pertanyaan": "Fungsi Katup Shuttle Valve (OR)", "jawaban": "Keluaran aktif jika salah satu atau kedua masukan mendapat tekanan (kendali dari dua lokasi)."}
        ],
        "poinPenting": [
            "Kuasai fungsi Servo.write(sudut) dan pulseIn(echoPin, HIGH) untuk sensor HC-SR04.",
            "Ingat penomoran kontak bantu: NO (13-14) untuk pengunci, NC (21-22) untuk interlock.",
            "Katup 3/2 untuk silinder kerja tunggal, katup 5/2 untuk silinder kerja ganda."
        ],
        "istilahPenting": [
            {"istilah": "PWM", "arti": "Pulse Width Modulation, teknik modulasi lebar pulsa (0-255) untuk mensimulasikan tegangan analog."},
            {"istilah": "Self-Holding", "arti": "Pengunci, pemasangan kontak bantu NO paralel dengan tombol START agar koil tetap aktif."},
            {"istilah": "Interlock", "arti": "Pengunci silang, pemasangan kontak NC seri dengan koil lawan untuk mencegah kerja bersamaan."},
            {"istilah": "Two-Pressure Valve", "arti": "Katup logika AND pneumatik yang memerlukan kedua input aktif untuk mengeluarkan output."},
            {"istilah": "Shuttle Valve", "arti": "Katup logika OR pneumatik yang mengeluarkan output jika salah satu input aktif."}
        ]
    }

    # Replace konsentrasi-keahlian STUDY_CONTENT block in content-import.js
    start_str = '  "konsentrasi-keahlian": {'
    start_idx = content.find(start_str)
    if start_idx == -1:
        raise ValueError("konsentrasi-keahlian object not found")

    depth = 0
    end_idx = -1
    for i, char in enumerate(content[start_idx:], start=start_idx):
        if char == '{':
            depth += 1
        elif char == '}':
            depth -= 1
            if depth == 0:
                end_idx = i + 1
                break

    new_block = '  "konsentrasi-keahlian": ' + json.dumps(study_data, ensure_ascii=False, indent=2)
    content = content[:start_idx] + new_block + content[end_idx:]

    with open(import_path, "w", encoding="utf-8") as f:
        f.write(content)
    print("Updated konsentrasi-keahlian STUDY_CONTENT successfully.")

if __name__ == "__main__":
    main()
