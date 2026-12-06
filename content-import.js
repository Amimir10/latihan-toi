window.STUDY_CONTENT = Object.assign(window.STUDY_CONTENT || {}, {
  "konsentrasi-keahlian": {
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
    {
      "id": "toi-f1",
      "topik": "Pemrograman Mikrokontroler Arduino",
      "jenis": "Pengertian",
      "pertanyaan": "Fungsi analogWrite() pada Arduino",
      "jawaban": "Mengatur sinyal PWM 8-bit (0-255) untuk kecerahan LED atau kecepatan motor."
    },
    {
      "id": "toi-f2",
      "topik": "Pemrograman Mikrokontroler Arduino",
      "jenis": "Pengertian",
      "pertanyaan": "Fungsi pin Enable (EN1/EN2) pada IC L293D",
      "jawaban": "Mengaktifkan kanal driver motor dan mengatur kecepatan jika diberi sinyal PWM."
    },
    {
      "id": "toi-f3",
      "topik": "Pemrograman Mikrokontroler Arduino",
      "jenis": "Pengertian",
      "pertanyaan": "Kondisi Both Inputs HIGH pada L293D",
      "jawaban": "Kedua terminal motor berpotensi sama, menyebabkan pengereman dinamis cepat."
    },
    {
      "id": "toi-f4",
      "topik": "Rangkaian Kendali Elektromekanik & PLC",
      "jenis": "Pengertian",
      "pertanyaan": "Pemasangan Self-Holding (Pengunci)",
      "jawaban": "Kontak bantu NO (13-14) kontaktor dipasang paralel dengan tombol START."
    },
    {
      "id": "toi-f5",
      "topik": "Rangkaian Kendali Elektromekanik & PLC",
      "jenis": "Pengertian",
      "pertanyaan": "Pemasangan Interlock (Pengunci Silang)",
      "jawaban": "Kontak bantu NC kontaktor dipasang seri dengan koil kontaktor lawan agar tidak menyala bersamaan."
    },
    {
      "id": "toi-f6",
      "topik": "Sistem Pneumatik Industri",
      "jenis": "Pengertian",
      "pertanyaan": "Fungsi Katup Two-Pressure Valve (AND)",
      "jawaban": "Keluaran aktif hanya jika kedua masukan (X dan Y) mendapat tekanan bersamaan (pengaman dua tangan)."
    },
    {
      "id": "toi-f7",
      "topik": "Sistem Pneumatik Industri",
      "jenis": "Pengertian",
      "pertanyaan": "Fungsi Katup Shuttle Valve (OR)",
      "jawaban": "Keluaran aktif jika salah satu atau kedua masukan mendapat tekanan (kendali dari dua lokasi)."
    }
  ],
  "poinPenting": [
    "Kuasai fungsi Servo.write(sudut) dan pulseIn(echoPin, HIGH) untuk sensor HC-SR04.",
    "Ingat penomoran kontak bantu: NO (13-14) untuk pengunci, NC (21-22) untuk interlock.",
    "Katup 3/2 untuk silinder kerja tunggal, katup 5/2 untuk silinder kerja ganda."
  ],
  "istilahPenting": [
    {
      "istilah": "PWM",
      "arti": "Pulse Width Modulation, teknik modulasi lebar pulsa (0-255) untuk mensimulasikan tegangan analog."
    },
    {
      "istilah": "Self-Holding",
      "arti": "Pengunci, pemasangan kontak bantu NO paralel dengan tombol START agar koil tetap aktif."
    },
    {
      "istilah": "Interlock",
      "arti": "Pengunci silang, pemasangan kontak NC seri dengan koil lawan untuk mencegah kerja bersamaan."
    },
    {
      "istilah": "Two-Pressure Valve",
      "arti": "Katup logika AND pneumatik yang memerlukan kedua input aktif untuk mengeluarkan output."
    },
    {
      "istilah": "Shuttle Valve",
      "arti": "Katup logika OR pneumatik yang mengeluarkan output jika salah satu input aktif."
    }
  ]
},
  "bahasa-jawa": {
    "status": "tersedia",
    "sumber": "Disusun dari PDF sumber: Ringkasan Materi Bahasa Jawa Kelas XI.txt.",
    "topik": [
      "Serat Piwulang",
      "Cerkak",
      "Pariwara"
    ],
    "materiRingkas": [
      {
        "judul": "Serat Piwulang",
        "isi": "Serat piwulang Jawa berisi pitutur luhur tentang tata krama, kaprajan, dan kahanan jaman. Serat Sasana Sunu membahas patraping lare, Serat Tripama memuat telu tuladha satriya, Serat Wulang Sunu mengingatkan bekti lan piwulang agama, sedangkan Serat Kalatidha menggambarkan jaman edan lan eling waspada."
      },
      {
        "judul": "Cerkak",
        "isi": "Cerkak yaiku gancaran ingkang nyariyosaken sapérangan lelampahaning gesang paraga kanthi ringkes. Unsur intrinsikipun wonten tema, paraga lan watak, alur, latar, sudut pandang, saha amanat. Struktur cerkak dumados abstract, orientation, complication, evaluation, resolution, lan koda."
      },
      {
        "judul": "Pariwara",
        "isi": "Pariwara inggih punika pesen kangge nawakaken barang, jasa, utawi ngajak masyarakat. Basanipun persuasif, cekak aos, cetha, jujur, narik kawigaten, lan komunikatif. Jinising pariwara wonten komersial, layanan masyarakat, saha pengumuman, kanthi analisis target audience, slogan, unsur visual, lan kontradiksi."
      }
    ],
    "mindMap": {
      "pusat": "Bahasa Jawa",
      "cabang": [
        {
          "judul": "Serat Piwulang",
          "topik": "Serat Piwulang",
          "anak": [
            "Serat Sasana Sunu (Yasadipura II)",
            "Serat Tripama (Mangkunegara IV)",
            "Serat Wulang Sunu (Pakubuwana IV)",
            "Serat Kalatidha (Ranggawarsita)",
            "Isi piwulang & akibat boten nindakaken",
            "Patriotisme Kumbakarna",
            "Guru lagu & guru wilangan",
            "Konteks \"Jaman Edan\" & makna tembung"
          ]
        },
        {
          "judul": "Cariyos Cekak",
          "topik": "Cerkak",
          "anak": [
            "Unsur Intrinsik",
            "Unsur Ekstrinsik",
            "Struktur Teks Cerkak",
            "Tema, watak, & fungsi paraga",
            "Alur, klimaks, & sudut pandang",
            "Amanat cariyos",
            "Urutan struktur (Orientasi – Koda)"
          ]
        },
        {
          "judul": "Pariwara (Iklan)",
          "topik": "Pariwara",
          "anak": [
            "Ancas, Prinsip, & Basa Persuasif",
            "Jinis Pariwara",
            "Unsur Visual & Teks Gambar",
            "Komersial vs Layanan Masyarakat",
            "Teknik persuasi & target audience",
            "Slogan, kekhasan gambar, & arti tembung",
            "Bab ingkang kontradiksi ing gambar"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "id": "bahasa-jawa-fc-1",
        "pertanyaan": "Apa yang dimaksud dengan Serat Piwulang?",
        "jawaban": "Serat piwulang Jawa berisi pitutur luhur tentang tata krama, kaprajan, dan kahanan jaman.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-jawa-fc-2",
        "pertanyaan": "Apa poin penting dalam Serat Piwulang?",
        "jawaban": "Serat Sasana Sunu membahas patraping lare, Serat Tripama memuat telu tuladha satriya, Serat Wulang Sunu mengingatkan bekti lan piwulang agama, sedangkan Serat Kalatidha menggambarkan jaman edan lan eling waspada.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-jawa-fc-3",
        "pertanyaan": "Apa yang dimaksud dengan Cerkak?",
        "jawaban": "Cerkak yaiku gancaran ingkang nyariyosaken sapérangan lelampahaning gesang paraga kanthi ringkes.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-jawa-fc-4",
        "pertanyaan": "Apa poin penting dalam Cerkak?",
        "jawaban": "Unsur intrinsikipun wonten tema, paraga lan watak, alur, latar, sudut pandang, saha amanat.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-jawa-fc-5",
        "pertanyaan": "Apa yang dimaksud dengan Pariwara?",
        "jawaban": "Pariwara inggih punika pesen kangge nawakaken barang, jasa, utawi ngajak masyarakat.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-jawa-fc-6",
        "pertanyaan": "Apa poin penting dalam Pariwara?",
        "jawaban": "Basanipun persuasif, cekak aos, cetha, jujur, narik kawigaten, lan komunikatif.",
        "jenis": "Ringkasan"
      }
    ],
    "poinPenting": [
      "Bedakaken Sekawan Serat Piwulang: Sasana Sunu bab tata krama lare; Wulang Sunu bab bekti dhateng tiyang sepuh lan agama; Tripama bab tuladha 3 satriya (Suwanda, Kumbakarna, Karna); Kalatidha bab kahanan jaman edan. 2.",
      "Motif Kumbakarna: Kumbakarna maju perang sanes amargi mbelani angkaranipun Rahwana/Dasamuka, nanging amargi etika patriotisme njagi kawilujengan negara Ngalengka minangka tanah wutah rahipun. 3.",
      "Cara Ngetang Guru Wilangan & Guru Lagu: Pedhoten saben gatra adhedhasar wandanipun (suku kata) kanthi tliti, lajeng tingali huruf vokal ing wanda pungkasanipun. 4.",
      "Nganalisis Cerkak: Wacanen pethikan cerkak kanthi premati. Kangge nemtokaken sudut pandang, tingali tembung sesulih (kata ganti) ingkang dipunginakaken. Kangge amanat, padosi pitutur sae ingkang saged kapendhet saking konflik cariyos. 5.",
      "Nganalisis Gambar Pariwara (Soal 30–40): Tingali kanthi tliti detail gambar, ekspresi paraga, saha tulisanipun. Bilih wonten pitakenan bab kontradiksi, padosi perangan ingkang boten cocog antawisipun slogan/ukara kaliyan tumindak wonten ing gambar."
    ],
    "istilahPenting": [
      {
        "istilah": "Guru Wilangan",
        "arti": "Cacahing wanda (suku kata) saben sakgatra (saklarik) wonten ing tembang macapat."
      },
      {
        "istilah": "Guru Lagu",
        "arti": "Tibaning swara vokal (a, i, u, e, o) ing pungkasaning gatra tembang macapat."
      },
      {
        "istilah": "Jaman Edan",
        "arti": "Kahanan masyarakat ingkang risak tatanan moralipun, kathah tiyang nebihi bebener (ing Serat Kalatidha)."
      },
      {
        "istilah": "Eling lan Waspada",
        "arti": "Sikep tansah emut dhateng Gusti saha ngati-ati supados boten katut arus tumindak ala."
      },
      {
        "istilah": "Patriotisme",
        "arti": "Watak tresna saha lila berkorban kangge mbelani tanah wutah rah (tuladha: Kumbakarna ing Serat Tripama)."
      },
      {
        "istilah": "Paraga & Watak",
        "arti": "Paraga inggih punika tokoh ing cariyos; watak inggih punika sipat utawi karakteripun paraga kasebut."
      },
      {
        "istilah": "Klimaks",
        "arti": "Puncaking prakara utawi konflik paling gawat wonten ing alur cariyos cekak (cerkak)."
      },
      {
        "istilah": "Sudut Pandang",
        "arti": "Papanipun pangripta nalika nyariyosaken cariyos (purusa kapisan \"aku\" utawi purusa katelu \"dheweke\")."
      },
      {
        "istilah": "Unsur Ekstrinsik",
        "arti": "Unsur saking njawi cariyos (sosial, budaya, biografi pangripta) ingkang mangaribawani isining cerkak."
      },
      {
        "istilah": "Persuasif",
        "arti": "Sipat ukara ingkang ngajak, mbujuk, utawi mangaribawani tiyang sanes supados purun nindakaken isining pariwara. Istilah Tegesipun (Makna)"
      },
      {
        "istilah": "Target Audience",
        "arti": "Golongan masyarakat tartamtu ingkang dados sasaran utawi tujuan dipundamelipun pariwara."
      },
      {
        "istilah": "Kontradiksi",
        "arti": "Bab ingkang kosok balen utawi boten jumbuh antawisipun unsur setunggal lan sanesipun ing gambar pariwara."
      }
    ]
  },
  "bahasa-indonesia": {
    "status": "tersedia",
    "sumber": "Disusun dari PDF sumber: Ringkasan Materi & Latihan Soal Bahasa Indonesia Kelas XI.txt.",
    "topik": [
      "Teks Argumentasi",
      "Teks Persuasi dan Poster",
      "Teks Berita",
      "Cerpen Sejarah dan Majas"
    ],
    "materiRingkas": [
      {
        "judul": "Teks Argumentasi",
        "isi": "Teks argumentasi bertujuan membuktikan kebenaran pendapat penulis agar pembaca meyakininya. Gagasan pokok menjadi inti paragraf, sedangkan argumen kuat harus didukung fakta proporsional seperti data, hasil penelitian, pendapat ahli, atau peristiwa nyata. Simpulan harus merangkum esensi argumen tanpa keluar dari topik, dan fakta dibedakan dari opini melalui objektivitas serta bukti yang dapat diverifikasi."
      },
      {
        "judul": "Teks Persuasi dan Poster",
        "isi": "Teks persuasi bertujuan membujuk pembaca agar melakukan sesuatu sesuai keinginan penulis. Kalimat ajakan memakai kata persuasif seperti ayo, mari, hendaknya, atau janganlah, slogan yang baik harus menarik, santun, dan logis. Poster dibedakan menjadi poster niaga yang bersifat komersial dan poster layanan masyarakat yang bertujuan mengedukasi atau menyadarkan publik."
      },
      {
        "judul": "Teks Berita",
        "isi": "Berita menyajikan peristiwa faktual dan aktual serta disusun dengan pola piramida terbalik. Teras berita memuat unsur ADIKSIMBA, yaitu Apa, Di mana, Kapan, Siapa, Mengapa, dan Bagaimana, lalu dilanjutkan tubuh berita dan ekor berita. Bagian rumpang harus dilengkapi dengan diksi yang tepat dan koherensi antarkalimat, serta pembaca perlu mendeteksi ketidaksesuaian angka, lokasi, atau pernyataan."
      },
      {
        "judul": "Cerpen Sejarah dan Majas",
        "isi": "Cerpen sejarah memadukan fakta masa lampau dengan unsur imajinatif pengarang. Unsur intrinsik yang dianalisis meliputi tema, penokohan, alur, latar, sudut pandang, dan amanat, sementara nilainya mencakup moral, sosial, budaya, patriotisme, dan religius. Majas yang sering muncul antara lain personifikasi, asosiasi atau simile, dan ironi."
      }
    ],
    "mindMap": {
      "pusat": "Bahasa Indonesia",
      "cabang": [
        {
          "judul": "Teks Argumentasi",
          "topik": "Teks Argumentasi",
          "anak": [
            "Gagasan Pokok & Rincian Argumen",
            "Proporsi Fakta Pendukung",
            "Simpulan & Fakta vs Opini",
            "Fondasi argumen tema pendidikan/teknologi",
            "Menilai kesesuaian isi & kekuatan bukti",
            "Membedakan kalimat fakta dan opini"
          ]
        },
        {
          "judul": "Persuasi & Poster",
          "topik": "Teks Persuasi dan Poster",
          "anak": [
            "Kalimat Ajakan & Kriteria Slogan",
            "Poster Niaga vs Layanan Masyarakat",
            "Alasan Implisit Ajakan",
            "Mengidentifikasi unsur bujukan/ajakan",
            "Mengelompokkan tujuan pembuatan poster",
            "Menilai kalimat persuasi santun & logis"
          ]
        },
        {
          "judul": "Teks Berita",
          "topik": "Teks Berita",
          "anak": [
            "Ide Pokok, Proses, & Akurasi Data",
            "Melengkapi Bagian Rumpang",
            "Pola Piramida Terbalik (ADIKSIMBA)",
            "Berita industri kendaraan listrik & SPKLU",
            "Mendeteksi kekeliruan informasi teks",
            "Mengurutkan kalimat/paragraf acak"
          ]
        },
        {
          "judul": "Cerpen Sejarah & Majas",
          "topik": "Cerpen Sejarah dan Majas",
          "anak": [
            "Fakta Sejarah vs Unsur Fiktif",
            "Unsur Intrinsik & Nilai Kehidupan",
            "Majas Personifikasi, Simile, Ironi",
            "Latar, watak, alur, sudut pandang, amanat",
            "Nilai moral, sosial, budaya, patriotisme, religius",
            "Identifikasi jenis majas dalam kutipan"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "id": "bahasa-indonesia-fc-1",
        "pertanyaan": "Apa yang dimaksud dengan Teks Argumentasi?",
        "jawaban": "Teks argumentasi bertujuan membuktikan kebenaran pendapat penulis agar pembaca meyakininya.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-indonesia-fc-2",
        "pertanyaan": "Apa poin penting dalam Teks Argumentasi?",
        "jawaban": "Gagasan pokok menjadi inti paragraf, sedangkan argumen kuat harus didukung fakta proporsional seperti data, hasil penelitian, pendapat ahli, atau peristiwa nyata.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-indonesia-fc-3",
        "pertanyaan": "Apa yang dimaksud dengan Teks Persuasi dan Poster?",
        "jawaban": "Teks persuasi bertujuan membujuk pembaca agar melakukan sesuatu sesuai keinginan penulis.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-indonesia-fc-4",
        "pertanyaan": "Apa poin penting dalam Teks Persuasi dan Poster?",
        "jawaban": "Kalimat ajakan memakai kata persuasif seperti ayo, mari, hendaknya, atau janganlah, slogan yang baik harus menarik, santun, dan logis.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-indonesia-fc-5",
        "pertanyaan": "Apa yang dimaksud dengan Teks Berita?",
        "jawaban": "Berita menyajikan peristiwa faktual dan aktual serta disusun dengan pola piramida terbalik.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-indonesia-fc-6",
        "pertanyaan": "Apa poin penting dalam Teks Berita?",
        "jawaban": "Teras berita memuat unsur ADIKSIMBA, yaitu Apa, Di mana, Kapan, Siapa, Mengapa, dan Bagaimana, lalu dilanjutkan tubuh berita dan ekor berita.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-indonesia-fc-7",
        "pertanyaan": "Apa yang dimaksud dengan Cerpen Sejarah dan Majas?",
        "jawaban": "Cerpen sejarah memadukan fakta masa lampau dengan unsur imajinatif pengarang.",
        "jenis": "Ringkasan"
      },
      {
        "id": "bahasa-indonesia-fc-8",
        "pertanyaan": "Apa poin penting dalam Cerpen Sejarah dan Majas?",
        "jawaban": "Unsur intrinsik yang dianalisis meliputi tema, penokohan, alur, latar, sudut pandang, dan amanat, sementara nilainya mencakup moral, sosial, budaya, patriotisme, dan religius.",
        "jenis": "Ringkasan"
      }
    ],
    "poinPenting": [
      "Cermati Kata Kunci Opini vs Fakta: Fakta memuat data terukur dan peristiwa nyata; opini memuat penilaian subjektif, saran, atau prediksi.",
      "Mengurutkan Berita Acak: Cari terlebih dahulu kalimat atau paragraf yang memuat unsur Apa, Siapa, Kapan, dan Di mana sebagai teras berita (awal), lalu ikuti hubungan sebab-akibat antarkalimat.",
      "Membedakan Nilai dalam Cerpen Sejarah: Nilai sosial berfokus pada interaksi/kepedulian antarmanusia; nilai moral pada etika/akhlak pribadi; nilai budaya pada adat/tradisi; nilai patriotisme pada pembelaan tanah air; dan nilai religius pada hubungan dengan Tuhan."
    ],
    "istilahPenting": [
      {
        "istilah": "Gagasan Pokok",
        "arti": "Ide utama atau inti bahasan yang menjadi dasar pengembangan seluruh kalimat penjelas dalam satu paragraf."
      },
      {
        "istilah": "Poster Niaga",
        "arti": "Media publikasi visual yang bertujuan menawarkan produk atau jasa untuk kepentingan bisnis/komersial."
      },
      {
        "istilah": "Poster Layanan Masyarakat",
        "arti": "Poster nonkomersial yang berisi ajakan atau edukasi demi kesejahteraan dan kesadaran publik."
      },
      {
        "istilah": "Piramida Terbalik",
        "arti": "Struktur penulisan berita yang menempatkan informasi paling penting (ADIKSIMBA) pada bagian awal (teras berita)."
      },
      {
        "istilah": "Teknik Penokohan Dramatik",
        "arti": "Penggambaran watak tokoh secara tidak langsung melalui dialog, tingkah laku, pikiran, atau reaksi tokoh lain."
      },
      {
        "istilah": "Majas Personifikasi",
        "arti": "Gaya bahasa yang melekatkan sifat atau tindakan insani (manusia) pada benda mati atau makhluk tak bernyawa."
      },
      {
        "istilah": "Majas Asosiasi (Simile)",
        "arti": "Perbandingan langsung dua hal yang berbeda dengan kata pembanding (seperti, bagai, laksana, bak, ibarat)."
      },
      {
        "istilah": "Majas Ironi",
        "arti": "Gaya bahasa sindiran halus yang mengungkapkan makna berlawanan dengan fakta atau keadaan sebenarnya."
      }
    ]
  },
  "bahasa-inggris": {
    "status": "tersedia",
    "sumber": "Disusun dari PDF sumber: Ringkasan Materi & Latihan Soal Bahasa Inggris Kelas XI Semester Gasal.pdf.",
    "topik": [
      "Expressing Opinions, Agreement, and Disagreement",
      "Analytical Exposition Text",
      "Hortatory Exposition Text",
      "Digital Literacy & Social Media Ethics (Netiquette)"
    ],
    "materiRingkas": [
      {
        "judul": "Expressing Opinions, Agreement, and Disagreement",
        "topik": "Expressing Opinions, Agreement, and Disagreement",
        "isi": "Fungsi sosialnya adalah menyampaikan sudut pandang, gagasan, atau penilaian terhadap suatu isu aktual secara santun dalam diskusi maupun interaksi sehari-hari. Asking for Opinion: What do you think about...?, What is your point of view on...?, How do you feel about...?, Do you have any thoughts on...? Giving Opinion: In my opinion,..., From my perspective,..., I strongly believe that..., As far as I am concerned,..., It seems to me that... Agreeing: I couldn't agree more., That's a valid point., I am entirely on your side. Disagreeing Politely: I see your point, however..., I respectfully disagree because..., Not necessarily, because..., I'm afraid I have a different view on that."
      },
      {
        "judul": "Analytical Exposition Text",
        "topik": "Analytical Exposition Text",
        "isi": "Tujuan komunikatifnya adalah meyakinkan pembaca atau pendengar bahwa suatu topik atau fenomena penting untuk diperhatikan lewat argumen logis dari satu sudut pandang. Struktur teksnya Thesis (memperkenalkan topik dan posisi penulis), Arguments (alasan, fakta, data, atau bukti pendukung), dan Reiteration (menegaskan kembali posisi penulis, biasanya ditandai In conclusion, Therefore, atau Based on the arguments above). Ciri bahasanya: Simple Present Tense, mental verbs (believe, realize, consider, assume), causal conjunctions (because, consequently, due to, therefore, as a result), dan internal conjunctions pengurut argumen (firstly, furthermore, in addition, moreover)."
      },
      {
        "judul": "Hortatory Exposition Text",
        "topik": "Hortatory Exposition Text",
        "isi": "Tujuan komunikatifnya adalah membujuk atau memengaruhi pembaca agar melakukan atau tidak melakukan suatu tindakan tertentu. Struktur teksnya Thesis (pengenalan isu dan pandangan penulis), Arguments (alasan logis mengapa tindakan perlu dilakukan atau dihindari), dan Recommendation (saran, ajakan, atau rekomendasi konkret). Recommendation menjadi pembeda utama dengan Analytical Exposition yang diakhiri Reiteration. Ciri bahasanya: Simple Present Tense, modal auxiliaries (should, must, ought to, had better), Passive Voice, dan action verbs."
      },
      {
        "judul": "Digital Literacy & Social Media Ethics (Netiquette)",
        "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
        "isi": "Konsep utamanya adalah kemampuan mengevaluasi informasi digital secara kritis, menghindari hoaks dan clickbait, melindungi digital footprint serta data pribadi, dan menerapkan etika berkomunikasi di ruang siber. Kosakata kunci: credible source, fact-checking, cyberbullying, phishing, echo chamber, dan two-factor authentication. Netiquette mengutamakan penghormatan terhadap pendapat orang lain, bahasa yang sopan dan konstruktif, serta tidak menyebarkan informasi yang belum diverifikasi."
      }
    ],
    "mindMap": {
      "pusat": "Bahasa Inggris Kelas XI",
      "cabang": [
        {
          "judul": "Expressing Opinion",
          "topik": "Expressing Opinions, Agreement, and Disagreement",
          "anak": [
            "Asking for Opinion",
            "Giving Opinion",
            "Agreeing & Polite Disagreeing",
            "In my perspective, I strongly believe",
            "I couldn't agree more",
            "I see your point, however..."
          ]
        },
        {
          "judul": "Analytical Exposition",
          "topik": "Analytical Exposition Text",
          "anak": [
            "Thesis (Posisi penulis)",
            "Arguments (Fakta & alasan)",
            "Reiteration (Penegasan ulang)",
            "Simple Present Tense",
            "Firstly, Furthermore, Therefore",
            "Mental verbs (believe, realize)"
          ]
        },
        {
          "judul": "Hortatory Exposition",
          "topik": "Hortatory Exposition Text",
          "anak": [
            "Thesis (Pernyataan isu)",
            "Arguments (Alasan pendukung)",
            "Recommendation (Saran/ajakan)",
            "Modal verbs: should, must, ought to",
            "Persuasive tone (It is crucial that...)",
            "Passive voice & action verbs"
          ]
        },
        {
          "judul": "Digital Literacy",
          "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
          "anak": [
            "Fact-Checking & Anti-Hoax",
            "Digital Footprint & Privacy",
            "Cyber Ethics (Netiquette)",
            "Credible, verify, phishing, footprint",
            "Cyberbullying, plagiarism, privacy"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "id": "bahasa-inggris-fc-1",
        "topik": "Expressing Opinions, Agreement, and Disagreement",
        "pertanyaan": "Apa fungsi sosial expressing opinions, agreement, and disagreement?",
        "jawaban": "Menyampaikan sudut pandang, gagasan, atau penilaian terhadap suatu isu aktual secara santun dalam diskusi maupun interaksi sehari-hari.",
        "jenis": "Fungsi Sosial"
      },
      {
        "id": "bahasa-inggris-fc-2",
        "topik": "Expressing Opinions, Agreement, and Disagreement",
        "pertanyaan": "Apa ungkapan untuk meminta pendapat?",
        "jawaban": "What do you think about...?, What is your point of view on...?, How do you feel about...?, dan Do you have any thoughts on...?",
        "jenis": "Ungkapan"
      },
      {
        "id": "bahasa-inggris-fc-3",
        "topik": "Expressing Opinions, Agreement, and Disagreement",
        "pertanyaan": "Apa ungkapan setuju dan tidak setuju secara santun?",
        "jawaban": "Setuju: I couldn't agree more., That's a valid point., I am entirely on your side. Tidak setuju santun: I see your point, however..., I respectfully disagree because..., I'm afraid I have a different view on that.",
        "jenis": "Ungkapan"
      },
      {
        "id": "bahasa-inggris-fc-4",
        "topik": "Analytical Exposition Text",
        "pertanyaan": "Apa tujuan komunikatif Analytical Exposition Text?",
        "jawaban": "Meyakinkan pembaca bahwa suatu topik atau fenomena penting diperhatikan dengan memaparkan argumen logis dari satu sudut pandang.",
        "jenis": "Tujuan Teks"
      },
      {
        "id": "bahasa-inggris-fc-5",
        "topik": "Analytical Exposition Text",
        "pertanyaan": "Apa struktur Analytical Exposition Text?",
        "jawaban": "Thesis, Arguments, dan Reiteration. Reiteration menegaskan kembali posisi penulis di akhir teks.",
        "jenis": "Struktur"
      },
      {
        "id": "bahasa-inggris-fc-6",
        "topik": "Analytical Exposition Text",
        "pertanyaan": "Apa ciri bahasa Analytical Exposition Text?",
        "jawaban": "Simple Present Tense, mental verbs (believe, realize, consider, assume), causal conjunctions (because, consequently, due to, therefore), dan pengurut argumen (firstly, furthermore, moreover).",
        "jenis": "Ciri Bahasa"
      },
      {
        "id": "bahasa-inggris-fc-7",
        "topik": "Hortatory Exposition Text",
        "pertanyaan": "Apa tujuan komunikatif Hortatory Exposition Text?",
        "jawaban": "Membujuk atau memengaruhi pembaca agar melakukan atau tidak melakukan suatu tindakan tertentu.",
        "jenis": "Tujuan Teks"
      },
      {
        "id": "bahasa-inggris-fc-8",
        "topik": "Hortatory Exposition Text",
        "pertanyaan": "Apa pembeda Hortatory dan Analytical Exposition?",
        "jawaban": "Hortatory Exposition diakhiri Recommendation berisi saran atau ajakan, sedangkan Analytical Exposition diakhiri Reiteration berisi penegasan ulang pendapat.",
        "jenis": "Perbandingan"
      },
      {
        "id": "bahasa-inggris-fc-9",
        "topik": "Hortatory Exposition Text",
        "pertanyaan": "Modal verbs apa yang sering dipakai dalam Hortatory Exposition?",
        "jawaban": "Should, must, ought to, dan had better, disertai passive voice serta action verbs.",
        "jenis": "Ciri Bahasa"
      },
      {
        "id": "bahasa-inggris-fc-10",
        "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
        "pertanyaan": "Apa yang dimaksud digital literacy?",
        "jawaban": "Kemampuan mengevaluasi informasi digital secara kritis, menghindari hoaks dan clickbait, serta melindungi jejak digital dan data pribadi.",
        "jenis": "Kosakata Kunci"
      },
      {
        "id": "bahasa-inggris-fc-11",
        "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
        "pertanyaan": "Apa yang dimaksud digital footprint?",
        "jawaban": "Jejak data atau riwayat aktivitas seseorang di internet yang bersifat permanen dan memengaruhi reputasi.",
        "jenis": "Kosakata Kunci"
      },
      {
        "id": "bahasa-inggris-fc-12",
        "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
        "pertanyaan": "Apa contoh praktik netiquette yang baik?",
        "jawaban": "Menghormati pendapat orang lain, memakai bahasa sopan dan konstruktif, serta tidak menyebarkan informasi yang belum diverifikasi.",
        "jenis": "Etika Digital"
      }
    ],
    "poinPenting": [
      "Bedakan Tujuan Teks Eksposisi: jika paragraf terakhir berisi ringkasan atau penegasan pendapat (Thus, it is clear that...), teks tersebut adalah Analytical Exposition. Jika paragraf terakhir berisi saran atau ajakan (Therefore, students should...), teks tersebut adalah Hortatory Exposition.",
      "Perhatikan Kata Hubung (Conjunctions): bedakan konjungsi yang diikuti klausa atau kalimat (because, although) dengan yang diikuti frasa benda (because of, due to, despite).",
      "Identifikasi Ide Pokok & Informasi Tersirat: baca kalimat pertama dan terakhir setiap paragraf untuk menemukan main idea dengan cepat sebelum membaca opsi jawaban secara detail.",
      "Analytical Exposition diakhiri Reiteration, sedangkan Hortatory Exposition diakhiri Recommendation yang berisi saran tindakan yang harus dilakukan pembaca.",
      "Dalam Digital Literacy, selalu lakukan fact-checking sebelum membagikan informasi, lindungi data pribadi, dan terapkan netiquette agar jejak digital tetap positif."
    ],
    "istilahPenting": [
      {
        "topik": "Analytical Exposition Text",
        "istilah": "Thesis Statement",
        "arti": "Kalimat utama pada paragraf pembuka teks eksposisi yang memuat topik sekaligus sikap atau posisi penulis terhadap isu tersebut."
      },
      {
        "topik": "Analytical Exposition Text",
        "istilah": "Reiteration vs Recommendation",
        "arti": "Reiteration pada Analytical Exposition menegaskan kembali pendapat penulis, sedangkan Recommendation pada Hortatory Exposition memberikan saran tindakan."
      },
      {
        "topik": "Analytical Exposition Text",
        "istilah": "Causal Conjunction",
        "arti": "Kata penghubung sebab-akibat yang sering diuji dalam teks eksposisi, seperti because, since, due to, consequently, therefore, dan thus."
      },
      {
        "topik": "Analytical Exposition Text",
        "istilah": "Mental Verb",
        "arti": "Kata kerja yang menyatakan proses berpikir atau keyakinan, seperti believe, realize, consider, dan assume."
      },
      {
        "topik": "Expressing Opinions, Agreement, and Disagreement",
        "istilah": "Polite Disagreeing",
        "arti": "Cara menyatakan ketidaksetujuan secara sopan, misalnya I see your point, however... atau I respectfully disagree because..."
      },
      {
        "topik": "Hortatory Exposition Text",
        "istilah": "Modal Auxiliary",
        "arti": "Kata bantu modal yang menyatakan keharusan atau saran, seperti should, must, ought to, dan had better."
      },
      {
        "topik": "Hortatory Exposition Text",
        "istilah": "Passive Voice",
        "arti": "Konstruksi kalimat yang menempatkan objek tindakan sebagai subjek dengan pola to be + Verb 3, sering dipakai pada rekomendasi."
      },
      {
        "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
        "istilah": "Digital Footprint",
        "arti": "Jejak data atau riwayat aktivitas seseorang di internet, seperti unggahan, komentar, dan riwayat pencarian, yang bersifat permanen."
      },
      {
        "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
        "istilah": "Credible Source",
        "arti": "Sumber informasi yang tepercaya dan dapat diverifikasi, misalnya situs resmi atau media yang memiliki reputasi baik."
      },
      {
        "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
        "istilah": "Fact-Checking",
        "arti": "Proses memverifikasi kebenaran informasi sebelum mempercayai atau membagikannya."
      },
      {
        "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
        "istilah": "Phishing",
        "arti": "Penipuan yang mencuri data dengan mengumpulkan kredensial atau informasi pribadi melalui tautan atau pesan palsu."
      },
      {
        "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
        "istilah": "Two-Factor Authentication (2FA)",
        "arti": "Lapisan keamanan akun yang membutuhkan dua bentuk verifikasi sebelum pengguna dapat masuk."
      }
    ]
  },
  "pendidikan-pancasila": {
    "status": "tersedia",
    "sumber": "Disusun dari PDF sumber: Ringkasan Materi & Latihan Soal Pendidikan Pancasila Kelas XI.txt.",
    "topik": [
      "Pancasila dan Ideologi Terbuka",
      "Dinamika Konstitusi",
      "Amandemen UUD dan Demokrasi"
    ],
    "materiRingkas": [
      {
        "judul": "Pancasila dan Ideologi Terbuka",
        "isi": "Pancasila diwujudkan dalam toleransi beragama, keseimbangan hak dan kewajiban, persatuan, musyawarah, dan etika digital. Ideologi terbuka berarti nilai dasarnya tetap, tetapi nilai instrumental dan praksisnya menyesuaikan perkembangan zaman. Pancasila berfungsi sebagai filter terhadap budaya asing dan globalisasi."
      },
      {
        "judul": "Dinamika Konstitusi",
        "isi": "Konstitusi Indonesia berubah dari UUD 1945 naskah asli, Konstitusi RIS, hingga UUDS 1950. UUD 1945 asli berlaku 18 Agustus 1945 sampai 27 Desember 1949 dengan KNIP sebagai pembantu Presiden sebelum MPR dan DPR terbentuk. Konstitusi RIS membersarkan bentuk negara serikat, sedangkan UUDS 1950 bersifat sementara menunggu Konstituante."
      },
      {
        "judul": "Amandemen UUD dan Demokrasi",
        "isi": "Amandemen UUD 1945 dilakukan empat kali pada 1999, 2000, 2001, dan 2002 berdasarkan Pasal 37. Amandemen II menambah Bab XA tentang HAM dan otonomi daerah, sedangkan Amandemen III membentuk DPD, MK, dan KY serta pemilihan Presiden secara langsung. Perilaku demokratis menuntut persamaan hak, kebebasan bertanggung jawab, dan penerimaan terhadap hasil musyawarah."
      }
    ],
    "mindMap": {
      "pusat": "Pendidikan Pancasila",
      "cabang": [
        {
          "judul": "Pancasila & Ideologi Terbuka",
          "topik": "Pancasila dan Ideologi Terbuka",
          "anak": [
            "Nilai Sila 1 s.d. Sila 5",
            "Etika Digital & Musyawarah",
            "Ideologi Terbuka & Globalisasi",
            "Toleransi beragama & Pasal 29 UUD 1945",
            "Makna \"hikmat kebijaksanaan\"",
            "Keseimbangan hak-kewajiban & keterkaitan sila",
            "Fungsi filter Pancasila terhadap budaya asing"
          ]
        },
        {
          "judul": "Dinamika Konstitusi RI",
          "topik": "Dinamika Konstitusi",
          "anak": [
            "UUD 1945 Asli (1945–1949)",
            "Konstitusi RIS (1949–1950)",
            "UUDS 1950 & Dekrit (1950–1959)",
            "Sistematika UUD 1945 asli & peran KNIP",
            "KMB, penyerahan kedaulatan, negara serikat",
            "UU Federal No. 7/1950 & alasan kata \"Sementara\"",
            "Mundurnya Moh. Hatta & isi Dekrit 5 Juli 1959"
          ]
        },
        {
          "judul": "Amandemen UUD & Demokrasi",
          "topik": "Amandemen UUD dan Demokrasi",
          "anak": [
            "Mekanisme Pasal 37 UUD 1945",
            "Tahap Amandemen (1999–2002)",
            "Fungsi DPR & Sikap Demokratis",
            "Syarat kuorum (1/3 usul, 2/3 hadir, 50%+1 sah)",
            "Hasil Amandemen II (HAM) & III (MK, KY, DPD)",
            "Fungsi legislasi DPR (Pasal 20 & 21)",
            "Etika dan hakikat perilaku demokratis"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "id": "pendidikan-pancasila-fc-1",
        "pertanyaan": "Apa yang dimaksud dengan Pancasila dan Ideologi Terbuka?",
        "jawaban": "Pancasila diwujudkan dalam toleransi beragama, keseimbangan hak dan kewajiban, persatuan, musyawarah, dan etika digital.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pendidikan-pancasila-fc-2",
        "pertanyaan": "Apa poin penting dalam Pancasila dan Ideologi Terbuka?",
        "jawaban": "Ideologi terbuka berarti nilai dasarnya tetap, tetapi nilai instrumental dan praksisnya menyesuaikan perkembangan zaman.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pendidikan-pancasila-fc-3",
        "pertanyaan": "Apa yang dimaksud dengan Dinamika Konstitusi?",
        "jawaban": "Konstitusi Indonesia berubah dari UUD 1945 naskah asli, Konstitusi RIS, hingga UUDS 1950.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pendidikan-pancasila-fc-4",
        "pertanyaan": "Apa poin penting dalam Dinamika Konstitusi?",
        "jawaban": "UUD 1945 asli berlaku 18 Agustus 1945 sampai 27 Desember 1949 dengan KNIP sebagai pembantu Presiden sebelum MPR dan DPR terbentuk.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pendidikan-pancasila-fc-5",
        "pertanyaan": "Apa yang dimaksud dengan Amandemen UUD dan Demokrasi?",
        "jawaban": "Amandemen UUD 1945 dilakukan empat kali pada 1999, 2000, 2001, dan 2002 berdasarkan Pasal 37.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pendidikan-pancasila-fc-6",
        "pertanyaan": "Apa poin penting dalam Amandemen UUD dan Demokrasi?",
        "jawaban": "Amandemen II menambah Bab XA tentang HAM dan otonomi daerah, sedangkan Amandemen III membentuk DPD, MK, dan KY serta pemilihan Presiden secara langsung.",
        "jenis": "Ringkasan"
      }
    ],
    "poinPenting": [
      "Tanggal Penting Konstitusi: UUD 1945 Asli (18 Agu 1945 – 27 Des 1949) → Konstitusi RIS (27 Des 1949 – 17 Agu 1950) → UUDS 1950 (17 Agu 1950 – 5 Jul 1959) → Kembali ke UUD 1945 via Dekrit Presiden (5 Juli 1959).",
      "Angka Kunci Pasal 37 (Amandemen): Pengusul minimal 1/3 anggota MPR; Kuorum sidang minimal 2/3 anggota MPR; Persetujuan sah minimal 50% + 1 dari seluruh anggota MPR.",
      "Tahun Amandemen UUD 1945: Pertama (1999), Kedua (2000), Ketiga (2001), Keempat (2002)."
    ],
    "istilahPenting": [
      {
        "istilah": "Ideologi Terbuka",
        "arti": "Ideologi yang nilai dasarnya tetap, tetapi mampu berinteraksi dan menyesuaikan diri dengan perkembangan zaman."
      },
      {
        "istilah": "Hikmat Kebijaksanaan",
        "arti": "Sikap mengutamakan akal sehat, kejernihan budi, dan hati nurani luhur dalam bermusyawarah."
      },
      {
        "istilah": "KNIP",
        "arti": "Komite Nasional Indonesia Pusat; lembaga yang membantu Presiden dan menjalankan fungsi legislatif sebelum MPR/DPR terbentuk."
      },
      {
        "istilah": "Negara Serikat (Federal)",
        "arti": "Bentuk negara yang terdiri atas beberapa negara bagian; berlaku di Indonesia pada masa Konstitusi RIS (1949–1950)."
      },
      {
        "istilah": "Badan Konstituante",
        "arti": "Lembaga negara hasil Pemilu 1955 yang bertugas menyusun UUD tetap pengganti UUDS 1950, namun gagal bersidang hingga dibubarkan Dekrit 1959."
      },
      {
        "istilah": "Amandemen",
        "arti": "Perubahan resmi terhadap pasal-pasal UUD tanpa mengubah Pembukaan UUD NRI Tahun 1945."
      },
      {
        "istilah": "Checks and Balances",
        "arti": "Sistem saling mengawasi dan mengimbangi antarlembaga negara agar tidak terjadi pemusatan kekuasaan."
      },
      {
        "istilah": "Fungsi Legislasi DPR",
        "arti": "Kewenangan DPR dalam membentuk undang-undang bersama Presiden (diatur dalam Pasal 20 dan 21 UUD 1945)."
      }
    ]
  },
  "mata-pelajaran-pilihan": {
    "status": "tersedia",
    "sumber": "Disusun dari PDF sumber: Ringkasan Materi & Latihan Soal Mapel Pilihan TOI Kelas XI.txt.",
    "topik": [
      "Design Thinking dan Kendali Elektronika",
      "Berpikir Komputasional dan Algoritma",
      "Kecerdasan Artifisial",
      "Pemrograman dan Catu Daya"
    ],
    "materiRingkas": [
      {
        "judul": "Design Thinking dan Kendali Elektronika",
        "isi": "Design Thinking terdiri atas Empathize, Define, Ideate, Prototype, dan Test untuk merancang solusi berpusat pada pengguna. Sistem kontrol elektronika terdiri atas input sensor, proses kontroler, dan output aktuator, baik open-loop maupun closed-loop. Mikrokontroler menggabungkan CPU, memori, dan port I/O dalam satu chip, berbeda dengan mikroprosesor."
      },
      {
        "judul": "Berpikir Komputasional dan Algoritma",
        "isi": "Empat pilar berpikir komputasional adalah dekomposisi, pengenalan pola, abstraksi, dan algoritma. Algoritma dasar mencakup sorting, searching, dan rekursi. Efisiensi diukur dari kompleksitas waktu dan ruang, misalnya Binary Search lebih cepat dari Linear Search pada data besar yang sudah terurut."
      },
      {
        "judul": "Kecerdasan Artifisial",
        "isi": "Sistem KA bekerja melalui pengumpulan data latih, ekstraksi fitur, pelatihan model, dan inferensi pada data baru. Penerapannya mencakup rekomendasi, filter spam, asisten virtual, sortir cacat produk, dan navigasi cerdas. Computer Vision memproses citra, sementara Speech Recognition dan NLP memproses suara serta bahasa."
      },
      {
        "judul": "Pemrograman dan Catu Daya",
        "isi": "Program mikrokontroler memiliki setup() untuk inisialisasi dan loop() untuk membaca sensor serta mengendalikan aktuator. Catu daya DC linier terdiri atas trafo step-down, penyearah, filter kapasitor, dan regulator tegangan. Pada prototipe dengan beban berbeda, jalur 5V dan 12V perlu diregulasi terpisah dengan ground yang disatukan."
      }
    ],
    "mindMap": {
      "pusat": "Mata Pelajaran Pilihan TOI",
      "cabang": [
        {
          "judul": "Prototipe KA & Kendali",
          "topik": "Design Thinking dan Kendali Elektronika",
          "anak": [
            "Design Thinking (5 Tahap)",
            "Sistem Kendali (Sensor–Proses– Aktuator)",
            "Mikrokontroler & Pemrograman",
            "Merancang prototipe kendali berbasis KA",
            "Fungsi port I/O mikrokontroler & aktuator",
            "Struktur kode program kendali (setup, loop, logika)"
          ]
        },
        {
          "judul": "Berpikir Komputasional & Algoritma",
          "topik": "Berpikir Komputasional dan Algoritma",
          "anak": [
            "Dekomposisi, Pola, Abstraksi, Algoritma",
            "Sorting, Searching, Rekursi",
            "Efisiensi Waktu & Ruang + Mikroprosesor",
            "Penerapan 4 pilar pada masalah sehari-hari",
            "Membandingkan kecepatan waktu & memori algoritma",
            "Perbedaan arsitektur mikroprosesor vs mikrokontroler"
          ]
        },
        {
          "judul": "Kecerdasan Artifisial (AI)",
          "topik": "Kecerdasan Artifisial",
          "anak": [
            "Prinsip Pengenalan Pola AI",
            "Pengolahan Citra & Suara",
            "Profesi Bidang KA",
            "Penerapan KA di kehidupan sehari-hari & industri",
            "Analisis pemanfaatan citra (vision) & suara",
            "Identifikasi peran profesi bidang KA"
          ]
        },
        {
          "judul": "Catu Daya (Power Supply)",
          "topik": "Pemrograman dan Catu Daya",
          "anak": [
            "Blok Catu Daya DC",
            "Penyearah, Filter, & Regulator",
            "Analisis Troubleshooting Catu Daya",
            "Fungsi trafo, dioda bridge, kapasitor, IC regulator",
            "Perhitungan & pemilihan tegangan suplai prototipe",
            "Analisis multi-jawaban (PGK) pada sistem catu daya"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "id": "mata-pelajaran-pilihan-fc-1",
        "pertanyaan": "Apa yang dimaksud dengan Design Thinking dan Kendali Elektronika?",
        "jawaban": "Design Thinking terdiri atas Empathize, Define, Ideate, Prototype, dan Test untuk merancang solusi berpusat pada pengguna.",
        "jenis": "Ringkasan"
      },
      {
        "id": "mata-pelajaran-pilihan-fc-2",
        "pertanyaan": "Apa poin penting dalam Design Thinking dan Kendali Elektronika?",
        "jawaban": "Sistem kontrol elektronika terdiri atas input sensor, proses kontroler, dan output aktuator, baik open-loop maupun closed-loop.",
        "jenis": "Ringkasan"
      },
      {
        "id": "mata-pelajaran-pilihan-fc-3",
        "pertanyaan": "Apa yang dimaksud dengan Berpikir Komputasional dan Algoritma?",
        "jawaban": "Empat pilar berpikir komputasional adalah dekomposisi, pengenalan pola, abstraksi, dan algoritma.",
        "jenis": "Ringkasan"
      },
      {
        "id": "mata-pelajaran-pilihan-fc-4",
        "pertanyaan": "Apa poin penting dalam Berpikir Komputasional dan Algoritma?",
        "jawaban": "Algoritma dasar mencakup sorting, searching, dan rekursi.",
        "jenis": "Ringkasan"
      },
      {
        "id": "mata-pelajaran-pilihan-fc-5",
        "pertanyaan": "Apa yang dimaksud dengan Kecerdasan Artifisial?",
        "jawaban": "Sistem KA bekerja melalui pengumpulan data latih, ekstraksi fitur, pelatihan model, dan inferensi pada data baru.",
        "jenis": "Ringkasan"
      },
      {
        "id": "mata-pelajaran-pilihan-fc-6",
        "pertanyaan": "Apa poin penting dalam Kecerdasan Artifisial?",
        "jawaban": "Penerapannya mencakup rekomendasi, filter spam, asisten virtual, sortir cacat produk, dan navigasi cerdas.",
        "jenis": "Ringkasan"
      },
      {
        "id": "mata-pelajaran-pilihan-fc-7",
        "pertanyaan": "Apa yang dimaksud dengan Pemrograman dan Catu Daya?",
        "jawaban": "Program mikrokontroler memiliki setup() untuk inisialisasi dan loop() untuk membaca sensor serta mengendalikan aktuator.",
        "jenis": "Ringkasan"
      },
      {
        "id": "mata-pelajaran-pilihan-fc-8",
        "pertanyaan": "Apa poin penting dalam Pemrograman dan Catu Daya?",
        "jawaban": "Catu daya DC linier terdiri atas trafo step-down, penyearah, filter kapasitor, dan regulator tegangan.",
        "jenis": "Ringkasan"
      }
    ],
    "poinPenting": [
      "Urutan Blok Catu Daya DC: Tegangan Jala-Jala AC → Trafo Step-Down → Penyearah (Dioda) → Filter (Kapasitor) → Regulator Tegangan → Beban DC (Mikrokontroler/Sensor).",
      "Perbandingan Algoritma Pencarian: Binary Search jauh lebih cepat (efisien waktu) dibanding Linear Search untuk data besar, namun mensyaratkan data harus sudah terurut terlebih dahulu.",
      "Perhatikan Soal Nomor 38–40 (PGK): Tiga nomor terakhir berbentuk Pilihan Ganda Kompleks (PGK) yang memiliki lebih dari satu pernyataan benar. Baca setiap opsi secara teliti sebelum menentukan kombinasi jawaban."
    ],
    "istilahPenting": [
      {
        "istilah": "Mikrokontroler",
        "arti": "IC tunggal yang memuat CPU, memori (RAM/ROM), dan port I/O terpadu untuk mengendalikan sistem otomasi."
      },
      {
        "istilah": "Mikroprosesor",
        "arti": "Chip pemroses utama (CPU) yang membutuhkan komponen memori dan antarmuka I/O eksternal agar dapat bekerja."
      },
      {
        "istilah": "Aktuator",
        "arti": "Komponen keluaran yang mengubah sinyal listrik dari kontroler menjadi gerak mekanik atau aksi fisik (motor, relai, solenoid)."
      },
      {
        "istilah": "Abstraksi",
        "arti": "Proses menyaring informasi penting yang relevan dengan solusi dan mengabaikan detail yang tidak diperlukan."
      },
      {
        "istilah": "Kompleksitas Waktu",
        "arti": "Ukuran seberapa cepat sebuah algoritma menyelesaikan tugas berdasarkan jumlah langkah operasi terhadap ukuran data."
      },
      {
        "istilah": "Computer Vision",
        "arti": "Cabang kecerdasan artifisial yang melatih komputer untuk mengenali dan memproses informasi dari gambar atau video. Istilah Penting Pengertian Teknis"
      },
      {
        "istilah": "Rectifier (Penyearah)",
        "arti": "Rangkaian dioda pada catu daya yang berfungsi mengubah arus bolak- balik (AC) menjadi arus searah (DC)."
      },
      {
        "istilah": "Regulator Tegangan",
        "arti": "Komponen elektronika (seperti IC seri 78xx) yang menjaga tegangan keluaran DC tetap konstan dan stabil."
      }
    ]
  },
  "pjok": {
    "status": "tersedia",
    "sumber": "Disusun dari PDF sumber: Ringkasan Materi & Latihan Soal PJOK Kelas XI.txt.",
    "topik": [
      "Softball",
      "Sepak Bola",
      "Futsal",
      "Bola Basket",
      "Kebugaran Jasmani",
      "Renang Gaya Bebas"
    ],
    "materiRingkas": [
      {
        "judul": "Softball",
        "isi": "Softball menekankan teknik melempar, menangkap, dan memukul. Lemparan terdiri atas overhand, sidearm, dan underhand pitching; penangkapan disesuaikan dengan arah bola, sedangkan pukulan dibedakan menjadi ayunan penuh dan bunt. Pelari wajib menyentuh base secara berurutan dan dinyatakan out melalui strike out, fly out, force out, atau tag out. Strategi bertahan memprioritaskan mematikan pelari terdepan, double play, dan back-up."
      },
      {
        "judul": "Sepak Bola",
        "isi": "Teknik dasar sepak bola meliputi passing dengan kaki bagian dalam, punggung kaki, atau kaki luar, dribbling dengan sentuhan rapat, dan heading dengan dahi. Pemain offside jika berada di area lawan, lebih dekat ke gawang daripada bola dan pemain bertahan kedua terakhir, serta terlibat aktif; aturan ini tidak berlaku pada throw-in, goal kick, dan corner kick. Strategi menyerang memakai formasi dan wing play, sedangkan bertahan memakai zona marking atau man-to-man marking."
      },
      {
        "judul": "Futsal",
        "isi": "Lapangan futsal yang sempit menuntut control dengan telapak kaki, passing cepat satu-dua sentuhan, dan shooting dengan toe poke atau punggung kaki. Formasi 5 lawan 5 memakai kiper, anchor, dua flank, dan pivot dengan rotasi posisi terus-menerus. Bertahan dapat memakai high pressing atau compact defense. Kick-in dan penguasaan bola oleh kiper maksimal 4 detik, back-pass dibatasi, dan pelanggaran akumulasi ke-6 menghasilkan tendangan penalti titik kedua."
      },
      {
        "judul": "Bola Basket",
        "isi": "Passing meliputi chest pass, bounce pass, dan overhead pass; dribbling memakai jari-jari, bukan telapak tangan. Lay-up shoot diawali ritme dua langkah sebelum melompat dekat ring. Pivot memakai satu kaki sebagai poros yang tidak boleh bergeser; pelanggaran terjadi bila poros bergeser sebelum bola lepas (travelling) atau bola digiring dua tangan/digiring ulang (double dribble). Strategi menyerang memakai pick and roll dan fast break, sedangkan bertahan memakai man-to-man atau zone defense."
      },
      {
        "judul": "Kebugaran Jasmani",
        "isi": "Daya tahan kardiorespirasi adalah kemampuan jantung, paru-paru, dan pembuluh darah menyuplai oksigen selama aktivitas lama. Program latihan diatur dengan prinsip FITT, yaitu Frequency 3–5 kali per minggu, Intensity berdasarkan zona denyut jantung, Time atau durasi, dan Type berupa latihan aerobik. Denyut Nadi Maksimal dihitung 220 dikurangi usia, dengan zona latihan 60%–80% DNM. Sebelum tes lari 2 km wajib pemanasan dinamis, pace dijaga konstan, sprint dilakukan pada 200–300 meter terakhir, lalu hasil dibandingkan dengan norma sesuai usia dan jenis kelamin."
      },
      {
        "judul": "Renang Gaya Bebas",
        "isi": "Posisi tubuh harus horizontal dan streamline dengan kepala menghadap dasar kolam agar hambatan air sekecil mungkin. Flutter kick dilakukan bergantian dari pangkal paha dengan lutut rileks dan pergelangan lentur; kayuhan meliputi entry, pull, push, dan recovery. Pernapasan dilakukan dengan menoleh ke samping saat lengan pada sisi itu mendorong atau memulai recovery, menghirup udara di atas air dan mengembuskannya di dalam air. Koordinasi tangan, kaki, dan napas menjaga laju stabil. Keselamatan kolam mencakup pemanasan, mematuhi rambu kedalaman, tidak berlari di tepi licin, serta mengenali penanganan kram."
      }
    ],
    "mindMap": {
      "pusat": "PJOK",
      "cabang": [
        {
          "judul": "Softball",
          "topik": "Softball",
          "anak": [
            "Throwing, Catching, Batting",
            "Base Running & Aturan Out",
            "Strategi Bertahan (Defense)",
            "Analisis situasi force out vs tag out",
            "Keputusan penjaga mematikan pelari terdepan",
            "Teknik pukulan (swing & bunt)"
          ]
        },
        {
          "judul": "Sepak Bola",
          "topik": "Sepak Bola",
          "anak": [
            "Passing, Dribbling, Shooting, Heading",
            "Peraturan Offside",
            "Taktik Menyerang & Bertahan",
            "Penerapan teknik sesuai jarak & situasi",
            "Analisis posisi offside dan pengecualiannya",
            "Strategi membongkar pertahanan lawan"
          ]
        },
        {
          "judul": "Futsal",
          "topik": "Futsal",
          "anak": [
            "Control (Sole), Passing, Shooting",
            "Rotasi Pemain & Pertahanan",
            "Aturan Khusus (4 Detik, Foul)",
            "Efektivitas kontrol bola telapak kaki",
            "Tujuan rotasi posisi (anchor, flank, pivot)",
            "Aturan kick-in, kiper, & akumulasi pelanggaran"
          ]
        },
        {
          "judul": "Bola Basket",
          "topik": "Bola Basket",
          "anak": [
            "Passing, Dribbling, Lay-up Shoot",
            "Pivot, Travelling, Double Dribble",
            "Strategi Offense & Defense",
            "Mekanika langkah lay-up & tumpuan pivot",
            "Analisis pelanggaran langkah & dribel",
            "Penerapan zone vs man-to-man defense"
          ]
        },
        {
          "judul": "Kebugaran Jasmani",
          "topik": "Kebugaran Jasmani",
          "anak": [
            "Daya Tahan & Prinsip FITT",
            "Pace Lari 2 Km & Pemanasan",
            "Denyut Jantung & Evaluasi Hasil",
            "Penerapan komponen FITT dalam latihan",
            "Strategi pengaturan pace lari jarak 2 km",
            "Perhitungan zona latihan denyut nadi"
          ]
        },
        {
          "judul": "Renang Gaya Bebas",
          "topik": "Renang Gaya Bebas",
          "anak": [
            "Streamline, Kaki, Tangan, Napas",
            "Koordinasi & Efisiensi Gerak",
            "Keselamatan & Evaluasi Teknik",
            "Analisis kesalahan posisi kepala & kaki",
            "Sinkronisasi pengambilan napas ke samping",
            "Prosedur keselamatan & pencegahan cedera air"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "id": "pjok-fc-1",
        "pertanyaan": "Apa yang dimaksud dengan Softball?",
        "jawaban": "Softball menekankan teknik melempar, menangkap, dan memukul.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pjok-fc-2",
        "pertanyaan": "Apa poin penting dalam Softball?",
        "jawaban": "Lemparan terdiri atas overhand, sidearm, dan underhand pitching; penangkapan disesuaikan dengan arah bola, sedangkan pukulan dibedakan menjadi ayunan penuh dan bunt.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pjok-fc-3",
        "pertanyaan": "Apa yang dimaksud dengan Sepak Bola?",
        "jawaban": "Teknik dasar sepak bola meliputi passing dengan kaki bagian dalam, punggung kaki, atau kaki luar, dribbling dengan sentuhan rapat, dan heading dengan dahi.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pjok-fc-4",
        "pertanyaan": "Apa poin penting dalam Sepak Bola?",
        "jawaban": "Pemain offside jika berada di area lawan, lebih dekat ke gawang daripada bola dan pemain bertahan kedua terakhir, serta terlibat aktif; aturan ini tidak berlaku pada throw-in, goal kick, dan corner kick.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pjok-fc-5",
        "pertanyaan": "Apa yang dimaksud dengan Futsal?",
        "jawaban": "Lapangan futsal yang sempit menuntut control dengan telapak kaki, passing cepat satu-dua sentuhan, dan shooting dengan toe poke atau punggung kaki.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pjok-fc-6",
        "pertanyaan": "Apa poin penting dalam Futsal?",
        "jawaban": "Formasi 5 lawan 5 memakai kiper, anchor, dua flank, dan pivot dengan rotasi posisi terus-menerus.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pjok-fc-7",
        "pertanyaan": "Apa yang dimaksud dengan Bola Basket?",
        "jawaban": "Passing meliputi chest pass, bounce pass, dan overhead pass; dribbling memakai jari-jari, bukan telapak tangan.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pjok-fc-8",
        "pertanyaan": "Apa poin penting dalam Bola Basket?",
        "jawaban": "Lay-up shoot diawali ritme dua langkah sebelum melompat dekat ring.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pjok-fc-9",
        "pertanyaan": "Apa yang dimaksud dengan Kebugaran Jasmani?",
        "jawaban": "Daya tahan kardiorespirasi adalah kemampuan jantung, paru-paru, dan pembuluh darah menyuplai oksigen selama aktivitas lama.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pjok-fc-10",
        "pertanyaan": "Apa poin penting dalam Kebugaran Jasmani?",
        "jawaban": "Program latihan diatur dengan prinsip FITT, yaitu Frequency 3–5 kali per minggu, Intensity berdasarkan zona denyut jantung, Time atau durasi, dan Type berupa latihan aerobik.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pjok-fc-11",
        "pertanyaan": "Apa yang dimaksud dengan Renang Gaya Bebas?",
        "jawaban": "Posisi tubuh harus horizontal dan streamline dengan kepala menghadap dasar kolam agar hambatan air sekecil mungkin.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pjok-fc-12",
        "pertanyaan": "Apa poin penting dalam Renang Gaya Bebas?",
        "jawaban": "Flutter kick dilakukan bergantian dari pangkal paha dengan lutut rileks dan pergelangan lentur; kayuhan meliputi entry, pull, push, dan recovery.",
        "jenis": "Ringkasan"
      }
    ],
    "poinPenting": [
      "Analisis Situasi Permainan: Dalam softball, basket, sepak bola, maupun futsal, jawaban taktik yang paling tepat selalu mengutamakan efektivitas tim, keamanan penguasaan bola, dan penutupan ruang gerak lawan.",
      "Rumus Denyut Nadi Latihan: Hitung terlebih dahulu DNM = 220 − Usia, lalu kalikan dengan persentase intensitas (misal 70% × DNM) untuk mengetahui target denyut jantung latihan daya tahan aerobik.",
      "Evaluasi Kesalahan Teknik Renang: Jika pinggul dan kaki perenang tenggelam saat gaya bebas, penyebab utamanya adalah kepala terlalu terangkat (mendongak ke depan) sehingga keseimbangan horizontal tubuh terganggu."
    ],
    "istilahPenting": [
      {
        "istilah": "Force Out (Softball)",
        "arti": "Kondisi pelari wajib berpindah ke base berikutnya karena base sebelumnya diisi pelari lain, sehingga penjaga cukup menginjak base sambil memegang bola."
      },
      {
        "istilah": "Offside (Sepak Bola)",
        "arti": "Posisi pemain penyerang di wilayah lawan yang lebih dekat ke gawang lawan daripada bola dan pemain bertahan kedua terakhir saat bola dioper kepadanya."
      },
      {
        "istilah": "Sole Control (Futsal)",
        "arti": "Teknik menghentikan bola mendatar menggunakan bagian bawah telapak sepatu untuk menjaga bola tetap dekat di bawah kendali. Istilah Penting Pengertian dan Penerapan"
      },
      {
        "istilah": "Pivot (Bola Basket)",
        "arti": "Gerakan memutar tubuh dengan bertumpu pada satu kaki sebagai poros untuk melindungi bola dari rebutan lawan tanpa melanggar aturan langkah."
      },
      {
        "istilah": "Prinsip FITT",
        "arti": "Pedoman penyusunan program latihan kebugaran yang mencakup Frequency (frekuensi), Intensity (intensitas), Time (durasi), dan Type (jenis latihan)."
      },
      {
        "istilah": "Pace Lari",
        "arti": "Kecepatan rata-rata atau pengaturan ritme waktu tempuh per kilometer saat berlari jarak menengah/jauh agar stamina tetap terjaga hingga garis finis."
      },
      {
        "istilah": "Streamline (Renang)",
        "arti": "Posisi tubuh lurus, ramping, dan sejajar permukaan air guna meminimalkan hambatan (tahanan) air saat meluncur dan berenang."
      },
      {
        "istilah": "Flutter Kick (Renang)",
        "arti": "Gerakan tendangan kaki naik-turun secara bergantian dan ritmis dalam renang gaya bebas yang digerakkan dari pangkal paha."
      }
    ]
  },
  "pendidikan-agama": {
    "status": "tersedia",
    "sumber": "Disusun dari PDF sumber: Ringkasan Materi & Latihan Soal PAI & BP Kelas XI.txt.",
    "topik": [
      "Berpikir Kritis & Mencintai Iptek",
      "Cabang-Cabang Iman / Syu'abul Iman",
      "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba"
    ],
    "materiRingkas": [
      {
        "judul": "Berpikir Kritis & Mencintai Iptek",
        "isi": "A. Berpikir Kritis & Mencintai Iptek (Soal No. 1 – 13) Q.S. Ali 'Imran/3: 190–191 (Berpikir Kritis & Tanda Ulil Albab): Ayat 190 menegaskan bahwa dalam penciptaan langit dan bumi serta pergantian malam dan siang terdapat tanda-tanda kebesaran Allah bagi Ulil Albab (orang-orang yang berakal sehat dan jernih). Ayat 191 menjelaskan ciri utama Ulil Albab, yaitu senantiasa berzikir mengingat Allah dalam keadaan berdiri, duduk, maupun berbaring, serta memikirkan (tafakkur) penciptaan langit dan bumi seraya menyimpulkan bahwa tidak ada satu pun ciptaan Allah yang sia-sia. Hukum Tajwid Penting pada Q.S. Ali 'Imran/3: 190–191 (Soal 3): Alif Lam Syamsiyah (Idgham Syamsiyah): Pada lafaz ِتٰﻮٰاﻟﺴﱠﻤ ِﻖْﻠَﺧ ﻲِﻓ( huruf lam tidak dibaca, langsung masuk ke huruf sin bertasydid). Alif Lam Qamariyah (Izhar Qamariyah): Pada lafaz ِضْرَْ اﻻَو dan ِﺎبَﺒْﻟَْ اﻻ( huruf lam sukun dibaca jelas). Ghunnah Musyaddadah: Pada lafaz نﱠِا( huruf nun bertasydid dibaca dengung 2 harakat). Mad Thabi'i / Mad Asli: Pada lafaz ِفَﻼِﺘْاﺧَو ,ِﺎرَاﻟﻨﱠﮭَو ِﻞْاﻟﱠﯿ. Qalqalah Sughra: Pada lafaz ِﻖْﻠَﺧ( huruf qaf kasrah berada di tengah bacaan; jika diwakafkan menjadi Qalqalah Kubra) dan َﻚَﻨٰﺤْﺒُﺳ( huruf ba sukun di tengah kata). Q.S. ar-Rahman/55: 33 & Hadis tentang Iptek (Soal 2, 4–6, 8, 10): Q.S. ar-Rahman/55: 33 menyeru golongan jin dan manusia (یٰمَعْشَرَ لاْجِ ِّن وَلاا ِْنْسِ )bahwa apabila mereka sanggup menembus penjuru langit dan bumi, silakan menembusnya, namun mereka tidak akan mampu menembusnya kecuali dengan kekuatan/kekuasaan ( اِ َّلا بِسُلْطٰنٍ ,)yang ditafsirkan para ulama sebagai kekuatan ilmu pengetahuan dan teknologi yang diridai Allah. Hadis Nabi saw. juga menegaskan kewajiban menuntut ilmu: \"Thalabul 'ilmi faridhatun 'ala kulli muslim\" (Menuntut ilmu itu wajib atas setiap muslim) serta hadis riwayat Muslim bahwa barang siapa menempuh jalan untuk mencari ilmu, Allah akan memudahkan baginya jalan menuju surga. Etika & Dampak Negatif Berpikir Kritis yang Keliru (Soal 7, 9, 13): Berpikir kritis dalam Islam harus dibingkai iman dan adab. Apabila berpikir kritis tidak dilandasi akhlak dan petunjuk wahyu, dampak negatifnya antara lain munculnya sikap sombong merasa paling pintar, mudah meremehkan pendapat orang lain, perdebatan tanpa solusi, hingga keraguan terhadap kebenaran agama."
      },
      {
        "judul": "Cabang-Cabang Iman / Syu'abul Iman",
        "isi": "B. Cabang-Cabang Iman / Syu'abul Iman (Soal No. 14 – 27) Hakikat Islam & Syu'abul Iman (Soal 23, 27): Hakikat agama Islam adalah ketundukan dan kepatuhan total kepada Allah Swt. yang mendatangkan keselamatan dan kedamaian bagi seluruh alam (rahmatan lil 'alamin). Iman memiliki lebih dari 70 cabang (Syu'abul Iman) yang meliputi keyakinan hati, ucapan lisan, dan perbuatan anggota badan. Mensyukuri Nikmat Allah (Soal 14, 19): Syukur diwujudkan melalui hati (mengakui nikmat berasal dari Allah), lisan (mengucap alhamdulillah), dan perbuatan (menggunakan nikmat untuk ketaatan). Manfaat bersyukur adalah ketenangan batin dan ditambahnya nikmat oleh Allah (Q.S. Ibrahim/14: 7), sedangkan akibat kufur nikmat adalah kegelisahan hati dan azab Allah yang pedih. Memenuhi Janji (Soal 15, 25): Menepati janji merupakan ciri orang beriman dan tanda kejujuran. Manfaatnya antara lain menumbuhkan kepercayaan orang lain, mempererat ukhuwah, dan menghindarkan diri dari sifat munafik. Memelihara Lisan & Bijak Bermedia Sosial (Soal 16, 18, 20, 22, 24, 26): Menjaga lisan berarti bertutur kata yang baik atau diam (falyaqul khairan au liyasmut). Di era digital, lisan diwakili oleh jari di media sosial; umat Islam wajib melakukan tabayyun (klarifikasi/cek kebenaran berita) sebelum membagikan informasi agar terhindar dari penyebaran berita bohong (hoaks), fitnah, dan ujaran kebencian. Menutup Aib Orang Lain (Soal 17, 21): Menutup aib sesama muslim mendatangkan balasan berupa ditutupnya aib pelakunya oleh Allah di dunia dan akhirat. Namun, para ulama membolehkan membuka keburukan/aib seseorang dalam kondisi darurat tertentu demi kemaslahatan, seperti: (1) mengadukan kezaliman kepada hakim/pihak berwenang untuk mencari keadilan; (2) meminta fatwa atau nasihat penyelesaian masalah kepada ulama/konselor; (3) memperingatkan masyarakat agar terhindar dari bahaya penipuan atau kejahatan; dan (4) menjadi saksi di pengadilan."
      },
      {
        "judul": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
        "isi": "C. Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba (Soal No. 28 – 40) Perkelahian Pelajar & Perundungan / Bullying (Soal 28, 30, 31, 35–38): Menurut psikolog Sarlito Wirawan Sarwono, kenakalan remaja (pelajar) adalah semua perilaku yang menyimpang dari norma-norma hukum pidana yang dilakukan oleh remaja dan merugikan dirinya sendiri maupun orang lain. Faktor penyebabnya meliputi krisis identitas, kontrol diri yang lemah, pengaruh lingkungan/teman sebaya, dan kurangnya perhatian keluarga. Dampaknya merusak masa depan, menimbulkan trauma fisik/psikis, dan melanggar tujuan syariat Islam (Maqashid Syariah, khususnya menjaga jiwa/hifzhun nafs dan kehormatan). Langkah preventif efektif memutus perundungan meliputi penguatan pendidikan karakter, budaya lapor yang aman, keteladanan guru/orang tua, dan pendampingan konseling bagi pelaku maupun korban. Larangan Khamr, Narkoba, & Perjudian / Maysir (Soal 29, 32–34, 39, 40): Tahapan Pengharaman Khamr & Ayat Terakhir: Larangan khamr diturunkan secara bertahap dan ditutup secara tegas oleh Q.S. al-Ma'idah/5: 90–91 yang mengharamkan secara mutlak khamr (minuman memabukkan), maysir (perjudian), berkorban untuk berhala, dan mengundi nasib sebagai perbuatan keji termasuk perbuatan setan. Pengertian & Bahan Dasar Khamr: Setiap zat yang memabukkan dan menutup akal sehat hukumnya haram, baik sedikit maupun banyak. Secara historis dan fikih, khamr dibuat dari perasan buah-buahan yang difermentasi hingga memabukkan, seperti anggur, kurma, kismis, gandum, maupun buah-buahan manis lainnya. Akibat Buruk & Cara Menghindari: Minum khamr dan menyalahgunakan narkoba merusak akal (hifzhul 'aql), menghancurkan kesehatan saraf/organ tubuh, memicu tindak kriminalitas, dan menghalangi zikir serta salat. Cara menghindarinya adalah memperkuat iman, memilih lingkungan pergaulan yang saleh, mengisi waktu dengan kegiatan positif, serta berani menolak ajakan teman. Perjudian (Maysir): Setiap aktivitas permainan atau taruhan yang mengandung unsur untung- untungan (spekulasi) di mana satu pihak diuntungkan dan pihak lain dirugikan secara batil, termasuk judi daring (slot/taruhan online) maupun taruhan pertandingan."
      }
    ],
    "mindMap": {
      "pusat": "PAI & BP",
      "cabang": [
        {
          "judul": "Berpikir Kritis & Iptek",
          "topik": "Berpikir Kritis & Mencintai Iptek",
          "anak": [
            "Q.S. Ali 'Imran/3: 190–191 & Tajwid",
            "Q.S. ar-Rahman/55: 33 & Hadis Ilmu",
            "Ciri Ulil Albab & Dampak Berpikir",
            "Melengkapi ayat/hadis & mencocokkan arti",
            "Identifikasi hukum bacaan tajwid",
            "Penerapan ayat, ciri Ulil Albab, & etika berpikir"
          ]
        },
        {
          "judul": "Cabang-Cabang Iman",
          "topik": "Cabang-Cabang Iman / Syu'abul Iman",
          "anak": [
            "Mensyukuri Nikmat Allah",
            "Memenuhi Janji & Hakikat Islam",
            "Menjaga Lisan, Tabayyun, & Menutup Aib",
            "Manfaat syukur & akibat kufur nikmat",
            "Keutamaan menepati janji & menjaga lisan",
            "Pengecualian membuka aib & etika media sosial"
          ]
        },
        {
          "judul": "Menghindari Perilaku Menyimpang",
          "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
          "anak": [
            "Perkelahian Pelajar & Perundungan",
            "Larangan Khamr & Narkoba (Q.S. al-Ma'idah: 90)",
            "Larangan Perjudian (Maysir)",
            "Definisi kenakalan remaja (Sarlito W. Sarwono)",
            "Pencegahan perundungan & perbandingan bahaya",
            "Ayat pengharaman khamr, bahan dasar, & pencegahannya"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "id": "pai-bp-fc-1",
        "pertanyaan": "Apa yang dimaksud dengan Berpikir Kritis & Mencintai Iptek?",
        "jawaban": "A. Berpikir Kritis & Mencintai Iptek (Soal No.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pai-bp-fc-2",
        "pertanyaan": "Apa poin penting dalam Berpikir Kritis & Mencintai Iptek?",
        "jawaban": "1 – 13) Q.S. Ali 'Imran/3: 190–191 (Berpikir Kritis & Tanda Ulil Albab): Ayat 190 menegaskan bahwa dalam penciptaan langit dan bumi serta pergantian malam dan siang terdapat tanda-tanda kebesaran Allah bagi Ulil Albab (orang-orang yang berakal sehat dan jernih).",
        "jenis": "Ringkasan"
      },
      {
        "id": "pai-bp-fc-3",
        "pertanyaan": "Apa yang dimaksud dengan Cabang-Cabang Iman / Syu'abul Iman?",
        "jawaban": "B. Cabang-Cabang Iman / Syu'abul Iman (Soal No.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pai-bp-fc-4",
        "pertanyaan": "Apa poin penting dalam Cabang-Cabang Iman / Syu'abul Iman?",
        "jawaban": "14 – 27) Hakikat Islam & Syu'abul Iman (Soal 23, 27): Hakikat agama Islam adalah ketundukan dan kepatuhan total kepada Allah Swt. yang mendatangkan keselamatan dan kedamaian bagi seluruh alam (rahmatan lil 'alamin).",
        "jenis": "Ringkasan"
      },
      {
        "id": "pai-bp-fc-5",
        "pertanyaan": "Apa yang dimaksud dengan Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba?",
        "jawaban": "C. Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba (Soal No.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pai-bp-fc-6",
        "pertanyaan": "Apa poin penting dalam Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba?",
        "jawaban": "28 – 40) Perkelahian Pelajar & Perundungan / Bullying (Soal 28, 30, 31, 35–38): Menurut psikolog Sarlito Wirawan Sarwono, kenakalan remaja (pelajar) adalah semua perilaku yang menyimpang dari norma-norma hukum pidana yang dilakukan oleh remaja dan merugikan dirinya sendiri maupun orang lain. Faktor penyebabnya meliputi krisis identitas, kontrol diri yang lemah, pengaruh lingkungan/teman sebaya, dan kurangnya perhatian keluarga.",
        "jenis": "Ringkasan"
      }
    ],
    "poinPenting": [
      "Kunci Q.S. Ali 'Imran/3: 190–191: Fokus pada penciptaan langit-bumi, pergantian siang-malam, serta karakter Ulil Albab (berzikir dalam segala posisi dan bertafakur bahwa tiada ciptaan Allah yang sia-sia).",
      "Pengecualian Membuka Aib Teman: Pada dasarnya menutup aib adalah wajib, kecuali untuk tujuan syar'i yang dibenarkan: melapor kepada pihak berwenang untuk mencegah kejahatan/kezaliman, meminta nasihat/konseling kepada ahli, atau kesaksian hukum.",
      "Ayat Pamungkas Larangan Khamr & Judi: Hafalkan kandungan Q.S. al-Ma'idah/5: 90–91 yang menegaskan bahwa khamr, berjudi, berkorban untuk berhala, dan mengundi nasib adalah perbuatan keji dan termasuk perbuatan setan."
    ],
    "istilahPenting": [
      {
        "istilah": "Ulil Albab",
        "arti": "Orang yang memiliki akal pikiran jernih dan hati bersih; memadukan zikir (mengingat Allah) dan pikir (meneliti alam semesta)."
      },
      {
        "istilah": "Bi Sulthan",
        "arti": "Lafaz dalam Q.S. ar-Rahman/55: 33 yang berarti kekuatan atau kekuasaan, ditafsirkan sebagai penguasaan ilmu pengetahuan dan teknologi."
      },
      {
        "istilah": "Syu'abul Iman",
        "arti": "Cabang-cabang keimanan yang terwujud dalam keyakinan hati, ucapan lisan, dan tindakan nyata sehari-hari."
      },
      {
        "istilah": "Tabayyun",
        "arti": "Meneliti, memverifikasi, dan mencari kejelasan atas suatu berita sebelum mempercayai atau menyebarkannya agar terhindar dari hoaks."
      },
      {
        "istilah": "Khamr",
        "arti": "Segala jenis minuman atau zat yang memabukkan dan menghilangkan kesadaran akal sehat, hukumnya haram mutlak."
      },
      {
        "istilah": "Maysir",
        "arti": "Perjudian atau segala bentuk taruhan yang mengandalkan spekulasi untung-untungan dan merugikan salah satu pihak."
      },
      {
        "istilah": "Maqashid Syariah",
        "arti": "Tujuan utama ditetapkannya hukum Islam untuk menjaga agama, jiwa (nafs), akal ('aql), keturunan (nasl), dan harta (mal)."
      }
    ]
  },
  "kreativitas-inovasi-kewirausahaan": {
    "status": "tersedia",
    "sumber": "Disusun dari PDF sumber: Ringkasan Materi & Latihan Soal PKK Kelas XI (Bab 1–3).txt.",
    "topik": [
      "Sikap dan Perilaku Wirausaha",
      "Peluang Usaha",
      "Hak Atas Kekayaan Intelektual (HAKI)"
    ],
    "materiRingkas": [
      {
        "judul": "Sikap dan Perilaku Wirausaha",
        "isi": "Bab 1: Sikap dan Perilaku Wirausaha Pengertian Wirausaha: Secara etimologis berasal dari kata wira (pejuang, pahlawan, manusia unggul, teladan) dan usaha (perbuatan untuk mencapai tujuan). Istilah entrepreneur pertama kali dikenalkan oleh ekonom Prancis Richard Cantillon pada awal abad ke-18. Menurut Joseph Schumpeter, wirausaha adalah inovator yang melakukan perubahan di pasar melalui pengenalan produk baru, metode produksi baru, pembukaan pasar baru, sumber pasokan baru, atau organisasi baru. Karakter Wirausaha & 10 D Bygrave: Karakter dasar wirausaha mencakup kreatif, inovatif, berani mengambil risiko terukur, kepemimpinan, mampu berkomunikasi, kerja sama, mandiri, percaya diri, jujur, dan pantang menyerah. Menurut Bygrave, terdapat 10 karakter wirausaha (10 D): Dream (impian), Decisiveness (keputusan cepat dan tepat), Doers (tindak lanjut nyata), Determination (tekad dan tanggung jawab), Dedication (dedikasi tinggi), Devotion (fokus dan tak kenal lelah), Details (analisis rinci), Destiny (merumuskan tujuan), Dollars (uang bukan semata tujuan utama), dan Distribute (membagi tugas/wewenang). Cara Mengembangkan Kreativitas: Dilakukan melalui mindset continuous improvement (perbaikan berkelanjutan), diskusi dan interaksi, sesi brainstorming (adu ide bersama tim), traveling dan bertemu orang baru, membuat Idea Bank (wadah pencatatan ide), serta pantang menyerah. Manfaat & Peran Wirausaha dalam Perekonomian: Manfaat pribadi meliputi menciptakan lapangan kerja, kebebasan mencapai tujuan, tidak terikat jam kerja kaku, menunjukkan potensi diri, dan meraih laba optimal. Dalam perekonomian nasional, wirausaha berperan membuka lapangan kerja, meningkatkan pendapatan nasional, mengurangi kesenjangan ekonomi, mendorong masyarakat adil makmur, menghasilkan devisa ekspor, meningkatkan investasi dalam negeri, serta menyumbang penerimaan pajak negara. Perilaku & Aspek Kerja Prestatif: Kerja prestatif adalah perilaku selalu ingin maju, antusias, tidak mudah mengeluh, dan tidak cepat puas (menurut Stephen Covey ditopang 4 sisi potensial: , , , dan ). Lima aspek kerja prestatif meliputi: (1) (bekerja tulus penuh pengabdian); (2) (tidak tergesa-gesa dan tidak mencampuradukkan masalah pribadi dengan pekerjaan); (3) (menggunakan pikiran tajam, kalkulasi, komunikasi, dan negosiasi); (4) (mengerahkan sumber daya secara optimal); dan (5) (mengorganisasikan pekerjaan secara terpadu hingga selesai sempurna).self awarenessconscienceindependent willcreative imaginationKerja ikhlasKerja mawas diriKerja cerdasKerja kerasKerja tuntas"
      },
      {
        "judul": "Peluang Usaha",
        "isi": "Bab 2: Peluang Usaha Pengertian & Ciri Peluang Usaha: Peluang usaha adalah kesempatan yang dimiliki seseorang untuk mencapai tujuan usaha (laba, kepuasan, kemandirian) dengan memanfaatkan sumber daya yang ada (modal, pengetahuan, keterampilan, relasi). Peluang usaha yang baik bersifat orisinal, mengantisipasi perubahan pasar, sesuai minat, teruji kelayakannya, kreatif, dan diyakini dapat diwujudkan. Peluang usaha yang potensial memiliki nilai jual, bukan ambisi pribadi semata, mampu bertahan lama di pasar, tidak menghabiskan modal berlebihan, serta dapat ditingkatkan skalanya menjadi industri. Faktor Keberhasilan & Kegagalan Usaha: Keberhasilan dipengaruhi oleh faktor manusia (kepribadian, ilmu pengetahuan, pengalaman), keuangan (modal), perencanaan matang, pemasaran, serta falsafah DORAEMON menurut Adyaksa Dault (Dream, Opportunity, Reform, Action, Energy, Mapping, Organizing, Network). Sebaliknya, menurut Zimmerer, kegagalan usaha disebabkan oleh ketidakmampuan manajerial, kurang pengalaman, gagal mengelola keuangan, lokasi kurang strategis, gagal perencanaan, sikap kurang sungguh-sungguh, ketidakmampuan melakukan transisi kewirausahaan, dan kurang pengawasan peralatan. Kreativitas & Jenis Inovasi (Kuratko): Pemanfaatan peluang secara kreatif dilakukan melalui to create (menciptakan hal baru dari yang belum ada), to modify (memodifikasi fungsi/bentuk yang sudah ada), dan to combine (mengombinasikan dua hal atau lebih). Menurut Kuratko, terdapat empat jenis inovasi: (1) Invensi (penemuan baru); (2) Ekstensi (pengembangan dari yang sudah ada); (3) Duplikasi (penggandaan produk yang sudah ada dan terkenal); dan (4) Sintesis (penggabungan beberapa konsep/formula menjadi formula baru). Sumber Peluang & Pendekatan Analisis Peluang Usaha: Sumber peluang berasal dari faktor internal (pengetahuan, pengalaman pribadi, pengalaman orang lain, intuisi) dan faktor eksternal (masalah yang belum terpecahkan, kesulitan sehari-hari, kebutuhan yang belum terpenuhi, pemikiran menciptakan hal baru). Pendekatan analisisnya meliputi: (1) Analisis SWOT (faktor internal: Strength/kekuatan dan Weakness/kelemahan; faktor eksternal: Opportunity/peluang dan Threat/ancaman); (2) Analisis 5W + 1H (What, Where, When, Why, Who, How); dan (3) Studi Kelayakan Usaha (penemuan ide, penelitian usaha, evaluasi, pengurutan usulan layak, perencanaan pelaksanaan, dan pelaksanaan) untuk menghindari keterlanjuran investasi besar pada bisnis yang tidak menguntungkan."
      },
      {
        "judul": "Hak Atas Kekayaan Intelektual (HAKI)",
        "isi": "Bab 3: Hak Atas Kekayaan Intelektual (HAKI) Pengertian, Tujuan, Sifat, & Prinsip HAKI: HAKI adalah hak atas kekayaan yang lahir dari kemampuan intelektual manusia di bidang ilmu pengetahuan, seni, sastra, maupun teknologi yang dilindungi hukum. Tujuannya mencegah pelanggaran hak milik orang lain, meningkatkan daya saing dan pangsa pasar, serta menjadi acuan strategi riset bisnis. HAKI memiliki dua sifat: (1) memiliki jangka waktu terbatas (setelah habis menjadi milik umum/public domain, kecuali merek yang dapat diperpanjang); dan (2) bersifat eksklusif dan mutlak (memberi hak monopoli kepada pemilik untuk melarang pihak lain meniru tanpa izin). Empat prinsip HAKI adalah prinsip ekonomi, prinsip keadilan, prinsip kebudayaan, dan prinsip sosial. Klasifikasi HAKI & Dasar Hukum di Indonesia: Berdasarkan WIPO, HAKI terbagi menjadi dua kelompok besar: 1. Hak Cipta (Copyright — UU No. 19 Tahun 2002): Hak eksklusif bagi pencipta di bidang ilmu pengetahuan, seni, dan sastra (buku, program komputer, ceramah, alat peraga, lagu/musik, drama/tari, seni rupa, arsitektur, peta, batik, fotografi, sinematografi). Mencakup hak ekonomi (manfaat finansial) dan hak moral (hak yang melekat abadi pada pencipta dan tidak dapat dihilangkan meski hak ciptanya dialihkan). 2. Hak Kekayaan Industri (Industrial Property Right): Meliputi Hak Paten (UU No. 14 Tahun 2001 — perlindungan invensi teknologi), Hak Merek (UU No. 15 Tahun 2001 — tanda pembeda berupa gambar, nama, kata, huruf, angka, susunan warna), Perlindungan Varietas Tanaman / PVT (UU No. 29 Tahun 2000), Rahasia Dagang (UU No. 30 Tahun 2000 — informasi bisnis/teknologi bernilai ekonomi yang dijaga kerahasiaannya), Desain Industri (UU No. 31 Tahun 2000 — kreasi bentuk, konfigurasi, atau komposisi garis/warna 2D atau 3D yang estetis), Desain Tata Letak Sirkuit Terpadu / DTLST (UU No. 32 Tahun 2000 — peletakan 3D elemen aktif pada bahan semikonduktor), dan Indikasi Geografis (tanda asal muasal barang karena faktor geografis alam/manusia). Syarat Paten, Invensi yang Dikecualikan, & Pemeliharaan Paten: Karya intelektual dapat dipatenkan apabila memenuhi tiga syarat substantif: (1) Bersifat baru (kebaruan) (belum pernah dipublikasikan sebelum tanggal penerimaan permohonan); (2) Bersifat inventif (mengandung langkah inventif yang tidak terduga bagi ahli di bidangnya); dan (3) Bersifat aplikatif (dapat diterapkan berulang kali dalam industri). Invensi yang tidak dapat dipatenkan meliputi: invensi yang bertentangan dengan hukum, moralitas agama, ketertiban umum/kesusilaan; metode pemeriksaan, perawatan, pengobatan, dan pembedahan pada manusia/hewan; teori dan metode ilmu pengetahuan serta rumus matematika; serta semua makhluk hidup (kecuali jasad renik) dan proses biologis esensial. Pemegang paten wajib membayar biaya pemeliharaan tahunan sesuai tanggal pemberian paten; jika tidak dibayar selama 3 tahun berturut-turut, paten dinyatakan batal demi hukum."
      }
    ],
    "mindMap": {
      "pusat": "PKK",
      "cabang": [
        {
          "judul": "Bab 1: Sikap & Perilaku Wirausaha",
          "topik": "Sikap dan Perilaku Wirausaha",
          "anak": [
            "Definisi & Karakter (10 D Bygrave)",
            "Kreativitas & Manfaat Wirausaha",
            "Peran Ekonomi & Kerja Prestatif",
            "Inovasi menurut Schumpeter & 10 D Bygrave",
            "6 cara menumbuhkan kreativitas (Idea Bank, dll.)",
            "5 aspek kerja prestatif (ikhlas, mawas, cerdas, keras, tuntas)"
          ]
        },
        {
          "judul": "Bab 2: Peluang Usaha",
          "topik": "Peluang Usaha",
          "anak": [
            "Ciri Peluang Baik & Potensial",
            "Faktor Sukses & Gagal (Zimmerer)",
            "Jenis Inovasi & Pendekatan Analisis",
            "To create, to modify, to combine & 4 inovasi Kuratko",
            "Sumber peluang internal vs eksternal",
            "Analisis SWOT, 5W+1H, dan Studi Kelayakan Usaha"
          ]
        },
        {
          "judul": "Bab 3: Hak Atas Kekayaan Intelektual",
          "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
          "anak": [
            "Pengertian, Tujuan, Sifat, & Prinsip",
            "Hak Cipta & Hak Kekayaan Industri",
            "Syarat Paten, Pengecualian, & Biaya",
            "Dasar hukum (UU No. 29– 32/2000, 14–15/2001, 19/2002)",
            "3 syarat paten: baru, inventif, aplikatif",
            "Invensi yang tidak bisa dipatenkan & batal paten (3 tahun)"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "id": "pkk-fc-1",
        "pertanyaan": "Apa yang dimaksud dengan Sikap dan Perilaku Wirausaha?",
        "jawaban": "Bab 1: Sikap dan Perilaku Wirausaha Pengertian Wirausaha: Secara etimologis berasal dari kata wira (pejuang, pahlawan, manusia unggul, teladan) dan usaha (perbuatan untuk mencapai tujuan). Istilah entrepreneur pertama kali dikenalkan oleh ekonom Prancis Richard Cantillon pada awal abad ke-18.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pkk-fc-2",
        "pertanyaan": "Apa poin penting dalam Sikap dan Perilaku Wirausaha?",
        "jawaban": "Menurut Joseph Schumpeter, wirausaha adalah inovator yang melakukan perubahan di pasar melalui pengenalan produk baru, metode produksi baru, pembukaan pasar baru, sumber pasokan baru, atau organisasi baru. Karakter Wirausaha & 10 D Bygrave: Karakter dasar wirausaha mencakup kreatif, inovatif, berani mengambil risiko terukur, kepemimpinan, mampu berkomunikasi, kerja sama, mandiri, percaya diri, jujur, dan pantang menyerah.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pkk-fc-3",
        "pertanyaan": "Apa yang dimaksud dengan Peluang Usaha?",
        "jawaban": "Bab 2: Peluang Usaha Pengertian & Ciri Peluang Usaha: Peluang usaha adalah kesempatan yang dimiliki seseorang untuk mencapai tujuan usaha (laba, kepuasan, kemandirian) dengan memanfaatkan sumber daya yang ada (modal, pengetahuan, keterampilan, relasi). Peluang usaha yang baik bersifat orisinal, mengantisipasi perubahan pasar, sesuai minat, teruji kelayakannya, kreatif, dan diyakini dapat diwujudkan.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pkk-fc-4",
        "pertanyaan": "Apa poin penting dalam Peluang Usaha?",
        "jawaban": "Peluang usaha yang potensial memiliki nilai jual, bukan ambisi pribadi semata, mampu bertahan lama di pasar, tidak menghabiskan modal berlebihan, serta dapat ditingkatkan skalanya menjadi industri. Faktor Keberhasilan & Kegagalan Usaha: Keberhasilan dipengaruhi oleh faktor manusia (kepribadian, ilmu pengetahuan, pengalaman), keuangan (modal), perencanaan matang, pemasaran, serta falsafah DORAEMON menurut Adyaksa Dault (Dream, Opportunity, Reform, Action, Energy, Mapping, Organizing, Network).",
        "jenis": "Ringkasan"
      },
      {
        "id": "pkk-fc-5",
        "pertanyaan": "Apa yang dimaksud dengan Hak Atas Kekayaan Intelektual (HAKI)?",
        "jawaban": "Bab 3: Hak Atas Kekayaan Intelektual (HAKI) Pengertian, Tujuan, Sifat, & Prinsip HAKI: HAKI adalah hak atas kekayaan yang lahir dari kemampuan intelektual manusia di bidang ilmu pengetahuan, seni, sastra, maupun teknologi yang dilindungi hukum. Tujuannya mencegah pelanggaran hak milik orang lain, meningkatkan daya saing dan pangsa pasar, serta menjadi acuan strategi riset bisnis.",
        "jenis": "Ringkasan"
      },
      {
        "id": "pkk-fc-6",
        "pertanyaan": "Apa poin penting dalam Hak Atas Kekayaan Intelektual (HAKI)?",
        "jawaban": "HAKI memiliki dua sifat: (1) memiliki jangka waktu terbatas (setelah habis menjadi milik umum/public domain, kecuali merek yang dapat diperpanjang); dan (2) bersifat eksklusif dan mutlak (memberi hak monopoli kepada pemilik untuk melarang pihak lain meniru tanpa izin). Empat prinsip HAKI adalah prinsip ekonomi, prinsip keadilan, prinsip kebudayaan, dan prinsip sosial.",
        "jenis": "Ringkasan"
      }
    ],
    "poinPenting": [
      "Perbedaan Kreatif vs Inovatif: Kreatif adalah kemampuan berpikir untuk menciptakan gagasan/karya yang baru dan berbeda; inovatif adalah proses menerapkan/mengubah gagasan tersebut menjadi produk bernilai jual di pasar.",
      "Pemetaan Faktor SWOT: Jangan tertukar antara faktor internal (Strength & Weakness yang berasal dari dalam usaha) dengan faktor eksternal (Opportunity & Threat yang berasal dari luar usaha/pasar).",
      "Hafalkan Nomor Undang-Undang HAKI: UU No. 29/2000 (Varietas Tanaman), UU No. 30/2000 (Rahasia Dagang), UU No. 31/2000 (Desain Industri), UU No. 32/2000 (Desain Tata Letak Sirkuit Terpadu), UU No. 14/2001 (Paten), UU No. 15/2001 (Merek), dan UU No. 19/2002 (Hak Cipta)."
    ],
    "istilahPenting": [
      {
        "istilah": "Devotion & Details (10 D)",
        "arti": "Devotion: fokus dan tidak mengenal lelah dalam memperhatikan bisnis. Details: mampu menganalisis faktor kritis secara rinci hingga hal kecil."
      },
      {
        "istilah": "Kerja Mawas Diri & Tuntas",
        "arti": "Mawas diri: tidak tergesa-gesa dan tidak terbawa emosi/masalah pribadi saat bekerja. Tuntas: menyelesaikan pekerjaan secara terpadu dari awal sampai akhir."
      },
      {
        "istilah": "Inovasi Ekstensi & Sintesis",
        "arti": "Ekstensi: pengembangan dari produk yang sudah ada. Sintesis: penggabungan konsep dan formula yang sudah ada menjadi formula baru."
      },
      {
        "istilah": "Analisis SWOT",
        "arti": "Pemetaan faktor internal perusahaan (Strength/kekuatan, Weakness/kelemahan) dan faktor eksternal (Opportunity/peluang, Threat/ancaman)."
      },
      {
        "istilah": "Hak Moral vs Hak Ekonomi",
        "arti": "Hak moral: melekat abadi pada pencipta dan tidak dapat dihapus. Hak ekonomi: hak untuk memperoleh keuntungan finansial atas pemanfaatan ciptaan."
      },
      {
        "istilah": "Invensi & Inventor",
        "arti": "Invensi: ide pemecahan masalah spesifik di bidang teknologi (produk/proses). Inventor: orang yang menghasilkan invensi tersebut."
      },
      {
        "istilah": "Rahasia Dagang",
        "arti": "Informasi bisnis/teknologi (metode produksi, pengolahan, penjualan) yang tidak diketahui umum, bernilai ekonomi, dan dijaga kerahasiaannya."
      }
    ]
  },
  "matematika": {
    "status": "tersedia",
    "sumber": "Disusun dari PDF sumber: Ringkasan Materi & Latihan Soal ASAS Matematika Kelas XI.pdf.",
    "topik": [
      "Persamaan Kuadrat",
      "Fungsi Kuadrat",
      "Operasi Aljabar Fungsi",
      "Fungsi Invers",
      "Komposisi Fungsi & Invers Komposisi"
    ],
    "materiRingkas": [
      {
        "judul": "Persamaan Kuadrat",
        "isi": "Bentuk umum persamaan kuadrat adalah ax² + bx + c = 0 dengan a ≠ 0. Untuk a = 1, faktorkan x² + bx + c = (x + p)(x + q) dengan p + q = b dan p × q = c. Untuk a > 1, gunakan pemfaktoran dengan p + q = b dan p × q = a × c atau rumus ABC x₁,₂ = (−b ± √(b² − 4ac)) / 2a. Diskriminan D = b² − 4ac menentukan jenis akar: D > 0 dua akar real berbeda, D = 0 akar real kembar, dan D < 0 tidak memiliki akar real. Jumlah akar x₁ + x₂ = −b/a, hasil kali x₁x₂ = c/a, serta x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂. Persamaan kuadrat baru dengan akar x₁ dan x₂ adalah (x − x₁)(x − x₂) = 0 atau x² − (x₁ + x₂)x + x₁x₂ = 0."
      },
      {
        "judul": "Fungsi Kuadrat",
        "isi": "Grafik f(x) = ax² + bx + c berbentuk parabola. Jika a > 0, parabola terbuka ke atas dan memiliki nilai minimum; jika a < 0, parabola terbuka ke bawah dan memiliki nilai maksimum. Grafik memotong sumbu Y di (0, c). Sumbu simetri x = −b/2a dan titik puncak P(−b/2a, −D/4a). Fungsi definit positif jika a > 0 dan D < 0, sedangkan definit negatif jika a < 0 dan D < 0. Persamaan fungsi kuadrat dapat disusun dari titik potong sumbu X, y = a(x − x₁)(x − x₂), atau dari titik puncak, y = a(x − xₚ)² + yₚ."
      },
      {
        "judul": "Operasi Aljabar Fungsi",
        "isi": "Operasi aljabar fungsi meliputi penjumlahan (f + g)(x) = f(x) + g(x), pengurangan (f − g)(x) = f(x) − g(x), serta kombinasi linear (af − bg)(x) = a·f(x) − b·g(x). Jika (f + g)(x) dan f(x) diketahui, fungsi g dapat dicari dengan g(x) = (f + g)(x) − f(x). Nilai operasi fungsi pada x = a diperoleh dengan menghitung nilai masing-masing fungsi terlebih dahulu, lalu melakukan operasi yang diminta."
      },
      {
        "judul": "Fungsi Invers",
        "isi": "Fungsi f memiliki invers f⁻¹ jika f merupakan fungsi bijektif atau korespondensi satu-satu, yaitu setiap anggota domain berpasangan dengan tepat satu anggota kodomain dan tidak ada nilai yang berulang. Invers fungsi linear f(x) = ax + b adalah f⁻¹(x) = (x − b)/a. Invers fungsi rasional f(x) = (ax + b)/(cx + d) adalah f⁻¹(x) = (−dx + b)/(cx − a) dengan syarat cx − a ≠ 0, sehingga x ≠ a/c. Untuk mencari nilai f⁻¹(k), selesaikan persamaan k = f(x)."
      },
      {
        "judul": "Komposisi Fungsi & Invers Komposisi",
        "isi": "Komposisi fungsi didefinisikan (f ∘ g)(x) = f(g(x)) dan (g ∘ f)(x) = g(f(x)); fungsi di sebelah kanan dikerjakan lebih dahulu. Pada himpunan pasangan berurutan, jika (a, b) ∈ g dan (b, c) ∈ f, maka (a, c) ∈ (f ∘ g). Jika (f ∘ g)(x) dan g(x) diketahui, misalkan p = g(x), nyatakan x = g⁻¹(p), lalu substitusikan ke (f ∘ g)(x). Sifat invers komposisi adalah (f ∘ g)⁻¹(x) = (g⁻¹ ∘ f⁻¹)(x)."
      }
    ],
    "mindMap": {
      "pusat": "Matematika",
      "cabang": [
        {
          "judul": "Persamaan Kuadrat",
          "topik": "Persamaan Kuadrat",
          "anak": [
            "Bentuk umum dan pemfaktoran",
            "Rumus ABC",
            "Jenis akar berdasarkan diskriminan",
            "Jumlah dan hasil kali akar",
            "Bentuk simetri akar",
            "Menyusun persamaan kuadrat baru"
          ]
        },
        {
          "judul": "Fungsi Kuadrat",
          "topik": "Fungsi Kuadrat",
          "anak": [
            "Arah bukaan parabola",
            "Titik potong sumbu Y",
            "Sumbu simetri dan titik puncak",
            "Sifat definit positif dan definit negatif",
            "Menyusun fungsi dari titik potong sumbu X",
            "Menyusun fungsi dari titik puncak"
          ]
        },
        {
          "judul": "Operasi Aljabar Fungsi",
          "topik": "Operasi Aljabar Fungsi",
          "anak": [
            "Penjumlahan (f + g)(x)",
            "Pengurangan (f − g)(x)",
            "Kombinasi linear (af − bg)(x)",
            "Mencari fungsi pembentuk g(x)",
            "Menghitung nilai operasi fungsi"
          ]
        },
        {
          "judul": "Fungsi Invers",
          "topik": "Fungsi Invers",
          "anak": [
            "Syarat fungsi memiliki invers",
            "Korespondensi satu-satu",
            "Invers fungsi linear",
            "Invers fungsi rasional",
            "Daerah asal invers fungsi rasional",
            "Menghitung nilai fungsi invers"
          ]
        },
        {
          "judul": "Komposisi Fungsi & Invers Komposisi",
          "topik": "Komposisi Fungsi & Invers Komposisi",
          "anak": [
            "Definisi (f ∘ g)(x) dan (g ∘ f)(x)",
            "Komposisi pada pasangan berurutan",
            "Menentukan fungsi luar f(x)",
            "Sifat invers komposisi",
            "Invers fungsi komposisi"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "id": "matematika-fc-1",
        "pertanyaan": "Apa bentuk umum persamaan kuadrat?",
        "jawaban": "ax² + bx + c = 0 dengan a ≠ 0.",
        "jenis": "Ringkasan"
      },
      {
        "id": "matematika-fc-2",
        "pertanyaan": "Bagaimana diskriminan menentukan jenis akar persamaan kuadrat?",
        "jawaban": "D = b² − 4ac. Jika D > 0 akar real berbeda, D = 0 akar real kembar, dan D < 0 tidak memiliki akar real.",
        "jenis": "Ringkasan"
      },
      {
        "id": "matematika-fc-3",
        "pertanyaan": "Bagaimana menentukan titik puncak fungsi kuadrat?",
        "jawaban": "Titik puncak P(−b/2a, −D/4a) dengan D = b² − 4ac.",
        "jenis": "Ringkasan"
      },
      {
        "id": "matematika-fc-4",
        "pertanyaan": "Kapan fungsi kuadrat bersifat definit positif atau definit negatif?",
        "jawaban": "Definit positif jika a > 0 dan D < 0; definit negatif jika a < 0 dan D < 0.",
        "jenis": "Ringkasan"
      },
      {
        "id": "matematika-fc-5",
        "pertanyaan": "Bagaimana mencari g(x) jika (f + g)(x) dan f(x) diketahui?",
        "jawaban": "g(x) = (f + g)(x) − f(x).",
        "jenis": "Ringkasan"
      },
      {
        "id": "matematika-fc-6",
        "pertanyaan": "Apa rumus kombinasi linear (af − bg)(x)?",
        "jawaban": "(af − bg)(x) = a·f(x) − b·g(x).",
        "jenis": "Ringkasan"
      },
      {
        "id": "matematika-fc-7",
        "pertanyaan": "Apa syarat suatu fungsi memiliki invers?",
        "jawaban": "Fungsi harus bijektif atau berkorespondensi satu-satu.",
        "jenis": "Ringkasan"
      },
      {
        "id": "matematika-fc-8",
        "pertanyaan": "Apa rumus invers fungsi linear f(x) = ax + b?",
        "jawaban": "f⁻¹(x) = (x − b)/a.",
        "jenis": "Ringkasan"
      },
      {
        "id": "matematika-fc-9",
        "pertanyaan": "Apa rumus invers fungsi rasional f(x) = (ax + b)/(cx + d)?",
        "jawaban": "f⁻¹(x) = (−dx + b)/(cx − a) dengan x ≠ a/c.",
        "jenis": "Ringkasan"
      },
      {
        "id": "matematika-fc-10",
        "pertanyaan": "Apa sifat invers komposisi fungsi?",
        "jawaban": "(f ∘ g)⁻¹(x) = (g⁻¹ ∘ f⁻¹)(x).",
        "jenis": "Ringkasan"
      }
    ],
    "poinPenting": [
      "Ubah persamaan ke bentuk baku ax² + bx + c = 0 sebelum menentukan nilai a, b, c atau menghitung diskriminan.",
      "Periksa tanda a, nilai c, dan tanda diskriminan untuk menentukan arah bukaan, titik potong sumbu Y, serta jumlah titik potong sumbu X.",
      "Gunakan g(x) = (f + g)(x) − f(x) untuk mencari fungsi pembentuk, lalu hitung nilai fungsi pada titik yang diminta secara terpisah.",
      "Fungsi hanya memiliki invers jika berkorespondensi satu-satu; untuk fungsi rasional, tentukan juga syarat penyebut tidak nol.",
      "Pada komposisi fungsi, kerjakan fungsi sebelah kanan terlebih dahulu dan ingat bahwa (f ∘ g)(x) umumnya tidak sama dengan (g ∘ f)(x)."
    ],
    "istilahPenting": [
      {
        "istilah": "Persamaan Kuadrat",
        "arti": "Persamaan polinomial berderajat dua dengan bentuk umum ax² + bx + c = 0 dan a ≠ 0."
      },
      {
        "istilah": "Diskriminan",
        "arti": "Nilai D = b² − 4ac yang menentukan jenis akar persamaan kuadrat."
      },
      {
        "istilah": "Fungsi Kuadrat",
        "arti": "Fungsi berderajat dua yang grafiknya berbentuk parabola."
      },
      {
        "istilah": "Sumbu Simetri",
        "arti": "Garis x = −b/2a yang membagi parabola menjadi dua bagian simetris."
      },
      {
        "istilah": "Fungsi Invers",
        "arti": "Fungsi f⁻¹ yang membalik pasangan domain dan kodomain fungsi f."
      },
      {
        "istilah": "Korespondensi Satu-satu",
        "arti": "Relasi bijektif yang memasangkan setiap anggota domain dengan tepat satu anggota kodomain."
      },
      {
        "istilah": "Komposisi Fungsi",
        "arti": "Penggabungan dua fungsi dengan mensubstitusikan hasil satu fungsi ke fungsi lain."
      }
    ]
  },
  "sejarah": {
    "status": "tersedia",
    "sumber": "Disusun dari PDF sumber: Ringkasan Materi & Latihan Soal Sejarah.txt.",
    "topik": [
      "Latar Belakang & Tujuan Perjuangan",
      "Empat Bentuk Perlawanan",
      "Tokoh & Peristiwa Penting",
      "Fase Perlawanan & Nilai Keteladanan"
    ],
    "materiRingkas": [
      {
        "judul": "Latar Belakang & Tujuan Perjuangan",
        "isi": "Proklamasi Kemerdekaan 17 Agustus 1945 menyatakan Indonesia bebas dari penjajahan, tetapi Belanda tidak mengakuinya dan berusaha kembali menguasai Nusantara dengan dukungan pasukan Sekutu. Ketegangan politik dan bentrokan militer memicu tekad bulat rakyat dengan semboyan \"Merdeka atau Mati!\". Tujuan perjuangan adalah mempertahankan kemerdekaan dan kedaulatan RI, mengusir penjajah, menjaga keutuhan NKRI dari Sabang sampai Merauke, serta mewujudkan cita-cita dalam Pembukaan UUD 1945."
      },
      {
        "judul": "Empat Bentuk Perlawanan",
        "isi": "Perjuangan fisik/bersenjata meliputi pertempuran terbuka, gerilya pimpinan Jenderal Sudirman, dan serangan umum seperti Serangan Umum 1 Maret 1949. Perjuangan diplomasi ditempuh melalui Linggarjati, Renville, Roem–Royen, dan KMB untuk pengakuan kedaulatan de facto maupun de jure. Perjuangan rakyat berupa mobilisasi massa, laskar rakyat, dan PDRI, sedangkan perjuangan internasional menggalang dukungan dunia serta membawa agresi Belanda ke forum PBB."
      },
      {
        "judul": "Tokoh & Peristiwa Penting",
        "isi": "Lima tokoh sentral adalah Ir. Soekarno sebagai Proklamator dan Presiden pertama, Drs. Mohammad Hatta sebagai Wakil Presiden dan diplomat, Jenderal Sudirman sebagai Panglima Besar TNI, KH. Agus Salim sebagai diplomat Timur Tengah, serta Sultan Hamengkubuwono IX yang mendukung logistik, wilayah, strategi, dan Serangan Umum 1 Maret 1949. Delapan peristiwa kunci meliputi Pertempuran Surabaya, Ambarawa, Bandung Lautan Api, Linggarjati, Renville, Agresi Militer I dan II, Serangan Umum 1 Maret 1949, serta KMB."
      },
      {
        "judul": "Fase Perlawanan & Nilai Keteladanan",
        "isi": "Fase 1 Agustus–September 1945 berisi Proklamasi, UUD 1945, pembentukan pemerintahan, dan penyebaran berita kemerdekaan. Fase 2 September 1945–1946 dipenuhi pertempuran fisik, Fase 3 1946–1947 difokuskan pada diplomasi Linggarjati, Fase 4 1947–1949 pada agresi Belanda, PDRI, gerilya, dan Serangan Umum, serta Fase 5 1949–1950 pada Roem–Royen, KMB, pengakuan kedaulatan 27 Desember 1949, dan kembalinya NKRI 17 Agustus 1950. Nilai keteladanannya adalah cinta tanah air, keberanian pantang menyerah, persatuan, toleransi, serta semangat diplomasi dan kerja sama."
      }
    ],
    "mindMap": {
      "pusat": "Sejarah",
      "cabang": [
        {
          "judul": "Latar Belakang & Tujuan",
          "topik": "Latar Belakang & Tujuan Perjuangan",
          "anak": [
            "Proklamasi 17 Agustus 1945",
            "Belanda tidak mengakui kemerdekaan RI",
            "Dukungan pasukan Sekutu",
            "Semboyan \"Merdeka atau Mati!\"",
            "Kedaulatan, wilayah, dan cita-cita UUD 1945"
          ]
        },
        {
          "judul": "Empat Jalur Perjuangan",
          "topik": "Empat Bentuk Perlawanan",
          "anak": [
            "Perjuangan fisik/bersenjata",
            "Perjuangan diplomasi",
            "Perjuangan rakyat dan laskar",
            "Perjuangan internasional dan PBB",
            "PDRI sebagai kelangsungan pemerintahan"
          ]
        },
        {
          "judul": "Tokoh & Peristiwa",
          "topik": "Tokoh & Peristiwa Penting",
          "anak": [
            "Soekarno, Hatta, Sudirman, Agus Salim, Sultan HB IX",
            "Pertempuran Surabaya dan Ambarawa",
            "Bandung Lautan Api",
            "Linggarjati dan Renville",
            "Agresi Militer I dan II",
            "Serangan Umum 1 Maret 1949",
            "Konferensi Meja Bundar"
          ]
        },
        {
          "judul": "Fase & Nilai",
          "topik": "Fase Perlawanan & Nilai Keteladanan",
          "anak": [
            "Fase 1 Proklamasi dan pembentukan negara",
            "Fase 2 perjuangan bersenjata",
            "Fase 3 diplomasi",
            "Fase 4 agresi dan perlawanan rakyat",
            "Fase 5 pengakuan kedaulatan",
            "Cinta tanah air, keberanian, persatuan, toleransi, diplomasi",
            "27 Desember 1949 dan 17 Agustus 1950"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "id": "sejarah-fc-1",
        "pertanyaan": "Apa latar belakang utama perlawanan bangsa Indonesia pada 1945–1950?",
        "jawaban": "Belanda tidak mengakui kemerdekaan Indonesia dan berusaha kembali menguasai Indonesia dengan dukungan pasukan Sekutu.",
        "jenis": "Ringkasan"
      },
      {
        "id": "sejarah-fc-2",
        "pertanyaan": "Apa tujuan perjuangan mempertahankan kemerdekaan Indonesia?",
        "jawaban": "Mempertahankan kedaulatan RI, mengusir penjajah, menjaga keutuhan NKRI, dan mewujudkan cita-cita Pembukaan UUD 1945.",
        "jenis": "Ringkasan"
      },
      {
        "id": "sejarah-fc-3",
        "pertanyaan": "Apa empat bentuk perlawanan bangsa Indonesia?",
        "jawaban": "Perjuangan fisik/bersenjata, diplomasi, rakyat, dan internasional.",
        "jenis": "Ringkasan"
      },
      {
        "id": "sejarah-fc-4",
        "pertanyaan": "Apa beda perjuangan fisik dan diplomasi?",
        "jawaban": "Perjuangan fisik memakai kontak senjata dan gerilya di lapangan, sedangkan diplomasi memakai perundingan politik untuk pengakuan kedaulatan.",
        "jenis": "Ringkasan"
      },
      {
        "id": "sejarah-fc-5",
        "pertanyaan": "Siapa Panglima Besar TNI yang memimpin perang gerilya?",
        "jawaban": "Jenderal Sudirman memimpin perang gerilya meskipun dalam kondisi sakit parah.",
        "jenis": "Ringkasan"
      },
      {
        "id": "sejarah-fc-6",
        "pertanyaan": "Apa tujuan Serangan Umum 1 Maret 1949?",
        "jawaban": "Membuktikan kepada dunia internasional bahwa Republik Indonesia dan TNI masih eksis meski Yogyakarta diduduki Belanda.",
        "jenis": "Ringkasan"
      },
      {
        "id": "sejarah-fc-7",
        "pertanyaan": "Kapan Belanda mengakui kedaulatan RI dan kapan Indonesia kembali ke NKRI?",
        "jawaban": "Belanda mengakui kedaulatan RI pada 27 Desember 1949, sedangkan Indonesia kembali ke NKRI pada 17 Agustus 1950.",
        "jenis": "Ringkasan"
      },
      {
        "id": "sejarah-fc-8",
        "pertanyaan": "Apa nilai keteladanan dari perjuangan 1945–1950?",
        "jawaban": "Cinta tanah air, keberanian pantang menyerah, persatuan dan kesatuan, toleransi, serta semangat diplomasi dan kerja sama.",
        "jenis": "Ringkasan"
      }
    ],
    "poinPenting": [
      "Urutan kronologis: Perjanjian Linggarjati (25 Maret 1947) → Agresi Militer Belanda I (21 Juli 1947) → Perjanjian Renville (Januari 1948) → Agresi Militer Belanda II (19 Desember 1948) → Serangan Umum 1 Maret 1949 → Perundingan Roem–Royen → KMB (23 Agustus–2 November 1949).",
      "Bedakan dua tonggak akhir: 27 Desember 1949 adalah pengakuan kedaulatan RI oleh Belanda dalam bentuk RIS, sedangkan 17 Agustus 1950 adalah kembalinya Indonesia ke bentuk NKRI.",
      "PDRI dibentuk di Bukittinggi ketika Agresi Militer Belanda II menawan Soekarno–Hatta di Yogyakarta agar pemerintahan RI tetap berjalan.",
      "Serangan Umum 1 Maret 1949 bertujuan membuktikan kepada dunia dan PBB bahwa RI serta TNI masih kuat, bukan sekadar merebut kembali kota.",
      "Keberhasilan mempertahankan kemerdekaan lahir dari sinergi perjuangan fisik rakyat dan TNI, diplomasi pemimpin bangsa, serta dukungan masyarakat internasional."
    ],
    "istilahPenting": [
      {
        "istilah": "PDRI (Pemerintahan Darurat Republik Indonesia)",
        "arti": "Pemerintahan sementara RI di Bukittinggi yang dibentuk saat Agresi Militer Belanda II menawan Soekarno–Hatta di Yogyakarta agar negara tetap berjalan."
      },
      {
        "istilah": "Perang Gerilya",
        "arti": "Taktik berpindah-pindah secara sembunyi-sembunyi dan menyerang secara tiba-tiba yang dipimpin Panglima Besar Jenderal Sudirman untuk menguras kekuatan Belanda."
      },
      {
        "istilah": "Bandung Lautan Api",
        "arti": "Peristiwa pembumihangusan Kota Bandung bagian selatan pada Maret 1946 agar fasilitas kota tidak dipakai Sekutu dan NICA sebagai markas militer."
      },
      {
        "istilah": "Serangan Umum 1 Maret 1949",
        "arti": "Serangan serentak TNI dan rakyat ke Yogyakarta selama enam jam untuk membuktikan kepada dunia internasional dan PBB bahwa RI serta TNI masih kuat."
      },
      {
        "istilah": "Konferensi Meja Bundar (KMB)",
        "arti": "Perundingan puncak di Den Haag, 23 Agustus–2 November 1949, yang menghasilkan pengakuan kedaulatan Indonesia oleh Belanda pada 27 Desember 1949."
      },
      {
        "istilah": "Kembali ke NKRI (17 Agustus 1950)",
        "arti": "Momentum pembubaran Republik Indonesia Serikat hasil KMB dan kembalinya Indonesia menjadi Negara Kesatuan Republik Indonesia."
      }
    ]
  }
});

(function () {
  const bank = window.QUESTION_BANK || (window.QUESTION_BANK = {});
  const patches = {
  "konsentrasi-keahlian": [
    {
        "id": "toi-1",
        "no": 1,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 1",
        "level": "Pilihan Ganda",
        "question": "Perhatikan potongan kode program Arduino berikut! digitalWrite(8, HIGH); delay(2500); digitalWrite(8, LOW); delay(1500); Jika program tersebut dijalankan pada rangkaian LED di pin 8, analisis durasi kerja LED dalam satu siklus penuh adalah ....",
        "options": {
            "A": "LED menyala selama 25 detik dan mati selama 15 detik",
            "B": "LED menyala selama 2,5 detik dan mati selama 1,5 detik dengan total siklus 4 detik",
            "C": "LED menyala selama 1,5 detik dan mati selama 2,5 detik",
            "D": "LED berkedip sebanyak 2.500 kali dalam satu detik",
            "E": "LED menyala terus-menerus selama 4.000 detik tanpa padam"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-2",
        "no": 2,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 2",
        "level": "Pilihan Ganda",
        "question": "Untuk membaca nilai keluaran sensor yang menghasilkan sinyal tegangan kontinu (seperti sensor suhu LM35, potensiometer, atau sensor cahaya LDR) pada papan Arduino Uno, jenis pin input yang harus digunakan adalah ....",
        "options": {
            "A": "Pin Digital Output (D0–D13)",
            "B": "Pin Analog Input (A0–A5) menggunakan instruksi analogRead()",
            "C": "Pin Power 3.3V dan VIN",
            "D": "Pin AREF dan RESET",
            "E": "Pin Komunikasi TX dan RX saja"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-3",
        "no": 3,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 3",
        "level": "Pilihan Ganda",
        "question": "Seorang siswa merangkai tombol tekan (push button) pada pin 2 Arduino tanpa menggunakan resistor eksternal (memanfaatkan resistor internal mikrokontroler). Baris kode yang tepat pada fungsi void setup() untuk mengonfigurasi pin tombol tersebut adalah ....",
        "options": {
            "A": "pinMode(2, OUTPUT);",
            "B": "pinMode(2, INPUT_PULLUP);",
            "C": "digitalWrite(2, INPUT);",
            "D": "analogRead(2, PULLUP);",
            "E": "attachInterrupt(2, HIGH);"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-4",
        "no": 4,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 4",
        "level": "Pilihan Ganda",
        "question": "Sebuah program pengendalian LED berhasil diunggah (Done uploading) tanpa pesan kesalahan pada Arduino IDE, tetapi LED pada breadboard sama sekali tidak menyala. Langkah analisis troubleshooting yang paling tepat dilakukan pertama kali adalah ....",
        "options": {
            "A": "mengganti kabel USB komputer dengan kabel daya AC 220V",
            "B": "memeriksa polaritas kaki LED (anoda ke sinyal/resistor dan katoda ke GND) serta memastikan deklarasi pinMode(..., OUTPUT) sesuai dengan pin fisik yang terpasang",
            "C": "menghapus seluruh baris perintah void loop() pada program",
            "D": "mengubah nilai baud rate Serial Monitor menjadi 115200 bps",
            "E": "melepas resistor pembatas arus dan menghubungkan LED langsung ke pin VIN"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-5",
        "no": 5,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 5",
        "level": "Pilihan Ganda",
        "question": "Kode program yang paling tepat untuk membuat LED yang terhubung ke pin 10 menyala selama 1 detik kemudian mati selama 0,5 detik secara berulang adalah ....",
        "options": {
            "A": "digitalWrite(10, HIGH); delay(1000); digitalWrite(10, LOW); delay(500);",
            "B": "digitalWrite(10, LOW); delay(1000); digitalWrite(10, HIGH); delay(500);",
            "C": "analogWrite(10, 1); delay(1000); analogWrite(10, 0); delay(500);",
            "D": "digitalRead(10, HIGH); delay(1); digitalRead(10, LOW); delay(0.5);",
            "E": "pinMode(10, HIGH); delay(1000); pinMode(10, LOW); delay(500);"
        },
        "answer": "A",
        "explanation": "Kunci jawaban resmi: A.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-6",
        "no": 6,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 6",
        "level": "Pilihan Ganda",
        "question": "Dalam pengendalian tingkat kecerahan LED menggunakan sinyal PWM (Pulse Width Modulation) melalui instruksi analogWrite(pin, nilai) pada Arduino Uno, nilai maksimal yang menghasilkan kecerahan 100% adalah ....",
        "options": {
            "A": "100",
            "B": "255",
            "C": "512",
            "D": "1023",
            "E": "4095"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-7",
        "no": 7,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 7",
        "level": "Pilihan Ganda",
        "question": "Jika objek motor servo telah dideklarasikan dengan nama servoLengan, perintah kode program Arduino yang digunakan untuk memutar poros motor servo ke posisi sudut 135 derajat adalah ....",
        "options": {
            "A": "servoLengan.attach(135);",
            "B": "servoLengan.write(135);",
            "C": "analogWrite(servoLengan, 135);",
            "D": "servoLengan.read(135);",
            "E": "digitalWrite(servoLengan, 135);"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-8",
        "no": 8,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 8",
        "level": "Pilihan Ganda",
        "question": "Perintah yang tepat pada bagian void setup() untuk menginisialisasi objek motor servo bernama servoPintu yang dihubungkan pada pin digital 9 Arduino adalah ....",
        "options": {
            "A": "servoPintu.write(9);",
            "B": "servoPintu.attach(9);",
            "C": "pinMode(servoPintu, 9);",
            "D": "Servo.begin(9);",
            "E": "servoPintu.connect(9);"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-9",
        "no": 9,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 9",
        "level": "Pilihan Ganda",
        "question": "Perbedaan utama antara motor servo dan motor DC standar dalam aplikasi kendali berbasis Arduino adalah ....",
        "options": {
            "A": "motor servo hanya dapat berputar searah jarum jam, sedangkan motor DC dapat berputar dua arah",
            "B": "motor servo memiliki sistem umpan balik (closed-loop) untuk mengatur dan mengunci sudut posisi secara presisi, sedangkan motor DC berputar kontinu 360° yang diatur kecepatan dan arahnya",
            "C": "motor servo menggunakan tegangan AC 220V, sedangkan motor DC menggunakan tegangan DC 5V",
            "D": "motor servo tidak memerlukan sinyal kontrol, sedangkan motor DC memerlukan sinyal PWM",
            "E": "motor servo berputar lebih dari 10.000 rpm tanpa beban, sedangkan motor DC tidak dapat berputar"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-10",
        "no": 10,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 10",
        "level": "Pilihan Ganda",
        "question": "Sebelum menggunakan perintah-perintah pengendalian motor servo pada pemrograman Arduino IDE, baris pustaka (library) standar yang wajib disertakan di bagian paling atas kode program adalah ....",
        "options": {
            "A": "#include <LiquidCrystal.h>",
            "B": "#include <Servo.h>",
            "C": "#include <Stepper.h>",
            "D": "#include <SPI.h>",
            "E": "#include <Wire.h>"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-11",
        "no": 11,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 11",
        "level": "Pilihan Ganda",
        "question": "Pada rangkaian pengendali motor DC menggunakan IC driver L293D, fungsi utama pin Enable (EN1 atau EN2) terhadap kerja motor DC adalah ....",
        "options": {
            "A": "membalik polaritas kutub positif dan negatif baterai",
            "B": "mengaktifkan atau menonaktifkan kanal driver motor serta mengatur kecepatan putar motor jika diberi sinyal PWM",
            "C": "mengukur suhu kerja IC L293D saat beban penuh",
            "D": "menyimpan program cadangan apabila Arduino mengalami reset",
            "E": "mengubah tegangan DC menjadi tegangan AC tiga fasa"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-12",
        "no": 12,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 12",
        "level": "Pilihan Ganda",
        "question": "Prinsip perubahan arah putaran motor DC berdasarkan kombinasi sinyal logika pada pin input IN1 dan IN2 driver IC L293D (dengan kondisi pin Enable berlogika HIGH) adalah ....",
        "options": {
            "A": "motor berputar CW jika IN1 = HIGH dan IN2 = LOW, serta berbalik arah (CCW) jika IN1 = LOW dan IN2 = HIGH",
            "B": "motor berputar CW jika IN1 = LOW dan IN2 = LOW, serta berbalik arah jika IN1 = HIGH dan IN2 = HIGH",
            "C": "arah putaran motor hanya ditentukan oleh besar kecilnya tegangan pada pin GND",
            "D": "motor selalu berputar searah jarum jam tanpa dipengaruhi kondisi logika IN1 dan IN2",
            "E": "perubahan arah putaran terjadi otomatis setiap 5 detik tanpa sinyal kontrol"
        },
        "answer": "A",
        "explanation": "Kunci jawaban resmi: A.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-13",
        "no": 13,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 13",
        "level": "Pilihan Ganda",
        "question": "Ketika pin Enable aktif (HIGH) pada driver motor tipe H-Bridge (IC L293D), kondisi logika \"both inputs HIGH\" (IN1 = HIGH dan IN2 = HIGH) akan menyebabkan motor DC mengalami ....",
        "options": {
            "A": "putaran maksimum ke arah kanan secara terus-menerus",
            "B": "pengereman dinamis (electric brake / stop) karena kedua terminal motor berada pada potensial tegangan yang sama",
            "C": "kerusakan permanen pada kumparan rotor motor",
            "D": "putaran bolak-balik secara acak dengan kecepatan tinggi",
            "E": "penurunan tegangan sumber daya Arduino hingga mati total"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-14",
        "no": 14,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 14",
        "level": "Pilihan Ganda",
        "question": "Fungsi pin TRIG (Trigger) pada sensor jarak ultrasonik HC-SR04 dalam proses pengukuran jarak adalah ....",
        "options": {
            "A": "menerima pantulan gelombang ultrasonik dari objek di depannya",
            "B": "menerima pulsa pemicu (HIGH selama 10 µs) dari mikrokontroler untuk memancarkan gelombang suara ultrasonik",
            "C": "menyuplai tegangan negatif ke rangkaian sensor",
            "D": "menampilkan hasil pengukuran jarak langsung ke layar LCD",
            "E": "mengatur sensitivitas cahaya di sekitar sensor"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-15",
        "no": 15,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 15",
        "level": "Pilihan Ganda",
        "question": "Sebuah sistem palang pintu otomatis menggunakan sensor HC-SR04 dengan logika program: if (jarak <= 15) { servoPalang.write(90); } else { servoPalang.write(0); } Berdasarkan logika program tersebut, perilaku sistem saat kendaraan mendekat pada jarak 10 cm di depan sensor adalah ....",
        "options": {
            "A": "palang pintu tetap tertutup pada posisi sudut 0°",
            "B": "palang pintu terbuka dengan menggerakkan motor servo ke posisi sudut 90°",
            "C": "sensor HC-SR04 berhenti memancarkan gelombang ultrasonik",
            "D": "motor servo berputar 360° secara terus-menerus",
            "E": "palang pintu menutup dan mengunci pada sudut 180°"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-16",
        "no": 16,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 16",
        "level": "Pilihan Ganda",
        "question": "Fungsi instruksi pulseIn(echoPin, HIGH) pada pemrograman sensor ultrasonik HC-SR04 adalah ....",
        "options": {
            "A": "mengirimkan pulsa tegangan tinggi ke pin TRIG selama 1 detik",
            "B": "mengukur lamanya durasi waktu (dalam mikrodetik) pin ECHO berlogika HIGH sejak gelombang dipancarkan hingga pantulannya diterima kembali",
            "C": "mengonversi satuan sentimeter menjadi meter secara otomatis",
            "D": "mengaktifkan mode hemat daya pada papan Arduino",
            "E": "menghapus data jarak sebelumnya dari memori EEPROM"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-17",
        "no": 17,
        "topik": "Pemrograman Mikrokontroler Arduino",
        "subtopik": "Pemrograman Mikrokontroler Arduino - Soal 17",
        "level": "Pilihan Ganda",
        "question": "Fungsi utama sensor ultrasonik dalam sistem otomasi industri maupun robotika adalah ....",
        "options": {
            "A": "mendeteksi perubahan suhu ruangan dalam ruang tertutup",
            "B": "mengukur jarak atau mendeteksi keberadaan objek tanpa kontak fisik menggunakan pantulan gelombang suara berfrekuensi tinggi",
            "C": "mengukur besarnya kuat arus listrik yang mengalir pada motor 3 fasa",
            "D": "mengidentifikasi warna benda yang melintas di atas konveyor",
            "E": "mengatur tekanan udara pada saluran kompresor pneumatik"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Pemrograman Mikrokontroler Arduino."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-18",
        "no": 18,
        "topik": "Rangkaian Kendali Elektromekanik & PLC",
        "subtopik": "Rangkaian Kendali Elektromekanik & PLC - Soal 18",
        "level": "Pilihan Ganda",
        "question": "Fungsi utama komponen Magnetic Contactor (Kontaktor Magnet) dalam sistem kontrol motor listrik tiga fasa adalah ....",
        "options": {
            "A": "menurunkan tegangan jaringan 380V menjadi 12V DC",
            "B": "sebagai sakelar elektromekanik untuk menghubungkan dan memutus arus listrik berdaya besar ke beban secara otomatis dan aman dari jarak jauh",
            "C": "mengubah frekuensi arus listrik untuk mengatur kecepatan motor induksi",
            "D": "melindungi instalasi rumah tangga dari sambaran petir",
            "E": "menyimpan energi listrik cadangan saat sumber PLN padam"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Rangkaian Kendali Elektromekanik & PLC."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-19",
        "no": 19,
        "topik": "Rangkaian Kendali Elektromekanik & PLC",
        "subtopik": "Rangkaian Kendali Elektromekanik & PLC - Soal 19",
        "level": "Pilihan Ganda",
        "question": "Pada rangkaian kendali motor listrik dengan sistem pengunci (self-holding), apabila kontak bantu NO (13–14) pada magnetic contactor mengalami kerusakan (tidak mau terhubung saat koil aktif), dampak yang terjadi pada sistem adalah ....",
        "options": {
            "A": "motor listrik tetap berputar terus meskipun tombol STOP ditekan",
            "B": "motor hanya berputar selama tombol START ditekan dan langsung mati seketika saat tombol START dilepas",
            "C": "terjadi hubung singkat langsung antara fasa R dan fasa S",
            "D": "koil kontaktor terbakar akibat kelebihan tegangan",
            "E": "lampu indikator gangguan (trip) menyala terus-menerus"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Rangkaian Kendali Elektromekanik & PLC."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-20",
        "no": 20,
        "topik": "Rangkaian Kendali Elektromekanik & PLC",
        "subtopik": "Rangkaian Kendali Elektromekanik & PLC - Soal 20",
        "level": "Pilihan Ganda",
        "question": "Pada diagram rangkaian daya sistem kendali motor listrik tiga fasa, kontak utama pada magnetic contactor diidentifikasi melalui simbol tiga buah sakelar terbuka yang bergerak serentak dengan penomoran terminal standar yaitu ....",
        "options": {
            "A": "13–14, 23–24, dan 33–34",
            "B": "1–2, 3–4, dan 5–6 (atau L1–T1, L2–T2, L3–T3)",
            "C": "21–22, 31–32, dan 41–42",
            "D": "A1–A2 dan 95–96",
            "E": "U2–V2 dan W1–W2"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Rangkaian Kendali Elektromekanik & PLC."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-21",
        "no": 21,
        "topik": "Rangkaian Kendali Elektromekanik & PLC",
        "subtopik": "Rangkaian Kendali Elektromekanik & PLC - Soal 21",
        "level": "Pilihan Ganda",
        "question": "Saat sebuah sistem otomasi berbasis PLC sedang beroperasi, indikator LED SF / ERROR pada unit CPU PLC tiba-tiba menyala merah dan seluruh aktuator output berhenti merespons meskipun LED indikator input menyala saat sensor aktif. Analisis penyebab paling tepat dari kondisi system failure tersebut adalah ....",
        "options": {
            "A": "lampu indikator input PLC mengalami putus filamen",
            "B": "terjadi kesalahan eksekusi program internal (watchdog/runtime error) atau gangguan perangkat keras modul I/O yang menghentikan siklus pemindaian (scan cycle) output CPU",
            "C": "tombol START pada panel operator ditekan terlalu lama",
            "D": "kabel komunikasi komputer tidak terpasang saat PLC dijalankan",
            "E": "tegangan baterai cadangan jam internal PLC dalam kondisi penuh"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Rangkaian Kendali Elektromekanik & PLC."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-22",
        "no": 22,
        "topik": "Rangkaian Kendali Elektromekanik & PLC",
        "subtopik": "Rangkaian Kendali Elektromekanik & PLC - Soal 22",
        "level": "Pilihan Ganda",
        "question": "Pada kotak terminal motor induksi tiga fasa terdapat enam buah baut terminal bertanda U1, V1, W1 di baris bawah dan W2, U2, V2 di baris atas. Konfigurasi pengkabelan yang tepat untuk membentuk hubungan bintang (star connection) adalah ....",
        "options": {
            "A": "menghubungkan vertikal U1–W2, V1–U2, dan W1–V2 dengan pelat penghubung",
            "B": "menghubungkan singkat (jumper) terminal W2 – U2 – V2 menjadi satu titik netral, dan menghubungkan sumber tegangan 3 fasa (R, S, T) ke terminal U1, V1, W1",
            "C": "menghubungkan fasa R ke U1 dan U2 secara bersamaan",
            "D": "membiarkan terminal U2, V2, W2 terbuka tanpa terhubung ke apa pun",
            "E": "menghubungkan seluruh terminal U1, V1, W1, U2, V2, W2 menjadi satu titik"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Rangkaian Kendali Elektromekanik & PLC."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-23",
        "no": 23,
        "topik": "Rangkaian Kendali Elektromekanik & PLC",
        "subtopik": "Rangkaian Kendali Elektromekanik & PLC - Soal 23",
        "level": "Pilihan Ganda",
        "question": "Dalam diagram rangkaian kendali motor listrik, komponen pengendali yang bekerja secara otomatis memutus rangkaian kontrol apabila terjadi arus beban lebih (overload) pada motor dengan kontak bantu bernomor standar 95–96 (NC) dan 97–98 (NO) adalah ....",
        "options": {
            "A": "Miniature Circuit Breaker (MCB)",
            "B": "Thermal Overload Relay (TOR)",
            "C": "Push Button Emergency Stop",
            "D": "Pilot Lamp Indikator",
            "E": "Selector Switch Manual-Auto"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Rangkaian Kendali Elektromekanik & PLC."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-24",
        "no": 24,
        "topik": "Rangkaian Kendali Elektromekanik & PLC",
        "subtopik": "Rangkaian Kendali Elektromekanik & PLC - Soal 24",
        "level": "Pilihan Ganda",
        "question": "Fungsi terminal A1 dan A2 pada badan komponen Magnetic Contactor adalah ....",
        "options": {
            "A": "saluran masuk dan keluar arus utama 3 fasa menuju motor listrik",
            "B": "terminal sumber tegangan rangkaian kendali untuk mengaktifkan kumparan elektromagnetik (coil) kontaktor",
            "C": "kontak bantu pengunci rangkaian lampu indikator",
            "D": "terminal pembumian (grounding) bodi kontaktor",
            "E": "titik pengujian tahanan isolasi kumparan motor"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Rangkaian Kendali Elektromekanik & PLC."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-25",
        "no": 25,
        "topik": "Rangkaian Kendali Elektromekanik & PLC",
        "subtopik": "Rangkaian Kendali Elektromekanik & PLC - Soal 25",
        "level": "Pilihan Ganda",
        "question": "Prinsip kerja rangkaian pengendali bergantian (interlock) pada sistem kendali motor listrik putar kanan-kiri (Forward–Reverse) menggunakan dua kontaktor (K1 dan K2) agar tidak dapat bekerja secara bersamaan adalah ....",
        "options": {
            "A": "memasang kontak bantu NO milik K1 secara paralel dengan koil K2",
            "B": "memasang kontak bantu NC milik K1 secara seri sebelum koil K2, dan kontak bantu NC milik K2 secara seri sebelum koil K1",
            "C": "menghubungkan terminal A1 K1 langsung dengan terminal A1 K2",
            "D": "menggunakan satu tombol START untuk mengaktifkan K1 dan K2 serentak",
            "E": "menghubungkan kedua kontaktor ke sumber tegangan yang berbeda fasa"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Rangkaian Kendali Elektromekanik & PLC."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-26",
        "no": 26,
        "topik": "Rangkaian Kendali Elektromekanik & PLC",
        "subtopik": "Rangkaian Kendali Elektromekanik & PLC - Soal 26",
        "level": "Pilihan Ganda",
        "question": "Cara pemasangan kontak bantu NO (13–14) pada rangkaian pengendali elektromagnetik agar magnetic contactor dapat melakukan fungsi pengunci (self-holding) dengan benar adalah ....",
        "options": {
            "A": "dipasang secara seri dengan tombol tekan STOP (NC)",
            "B": "dipasang secara paralel dengan tombol tekan START (NO)",
            "C": "dipasang secara seri dengan lampu indikator gangguan",
            "D": "dipasang secara paralel dengan kumparan koil A1–A2",
            "E": "dipasang langsung pada salah satu fasa rangkaian daya utama"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Rangkaian Kendali Elektromekanik & PLC."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-27",
        "no": 27,
        "topik": "Rangkaian Kendali Elektromekanik & PLC",
        "subtopik": "Rangkaian Kendali Elektromekanik & PLC - Soal 27",
        "level": "Pilihan Ganda",
        "question": "Perhatikan urutan komponen pada satu jalur rangkaian kendali motor Direct On-Line (DOL) berikut: Sumber Fasa → MCB 1 Fasa → Kontak NC TOR (95–96) → Tombol NC (Stop) → [Tombol NO (Start) // Kontak NO K1 (13–14)] → Koil Kontaktor (A1–A2) → Netral. Berdasarkan susunan rangkaian tersebut, jumlah minimal komponen utama yang dibutuhkan pada panel kendali (di luar kabel dan terminal) adalah ....",
        "options": {
            "A": "2 komponen (MCB dan Kontaktor)",
            "B": "4 komponen (MCB 1 Fasa, Thermal Overload Relay, 2 buah Push Button, dan Magnetic Contactor)",
            "C": "6 komponen (2 Kontaktor, 2 TOR, dan 2 Timer)",
            "D": "3 komponen (MCB 3 Fasa, Transformator, dan Sakelar Tukar)",
            "E": "5 komponen (3 Kontaktor, 1 PLC, dan 1 Inverter VSD)"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Rangkaian Kendali Elektromekanik & PLC."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-28",
        "no": 28,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 28",
        "level": "Pilihan Ganda",
        "question": "Komponen utama dalam sistem pneumatik yang berfungsi mengubah energi fluida udara bertekanan menjadi energi mekanik berupa gerakan lurus bolak-balik (linier) adalah ....",
        "options": {
            "A": "Kompresor udara (Air Compressor)",
            "B": "Silinder pneumatik (Pneumatic Cylinder / Linear Actuator)",
            "C": "Air Filter dan Regulator",
            "D": "Silencer (peredam suara buang)",
            "E": "Manometer (pengukur tekanan)"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-29",
        "no": 29,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 29",
        "level": "Pilihan Ganda",
        "question": "Pada sebuah rangkaian kontrol pneumatik menggunakan katup logika Two-Pressure Valve (Katup AND) dengan dua saluran masukan X dan Y serta satu saluran keluaran A, analisis hubungan antara masukan dan keluaran (output) pneumatik yang tepat adalah ....",
        "options": {
            "A": "udara keluaran A akan mengalir apabila salah satu masukan X atau Y diberi tekanan udara",
            "B": "udara keluaran A hanya akan mengalir apabila kedua masukan X dan Y mendapat tekanan udara secara bersamaan",
            "C": "udara keluaran A selalu mengalir meskipun kedua masukan X dan Y tidak bertekanan",
            "D": "udara keluaran A terputus apabila kedua masukan X dan Y ditekan serentak",
            "E": "tekanan udara pada keluaran A menjadi dua kali lipat lebih besar dari kompresor"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-30",
        "no": 30,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 30",
        "level": "Pilihan Ganda",
        "question": "Apabila sebuah silinder kerja tunggal (Single Acting Cylinder) perlu dikendalikan dari dua lokasi tombol tekan yang berbeda (ditekan dari tombol A atau tombol B silinder dapat maju), jenis katup logika penghubung yang harus dipasang sebelum silinder adalah ....",
        "options": {
            "A": "Two-Pressure Valve (Katup logika AND)",
            "B": "Shuttle Valve (Katup logika OR)",
            "C": "Quick Exhaust Valve (Katup buang cepat)",
            "D": "Time Delay Valve (Katup tunda waktu)",
            "E": "Pressure Relief Valve (Katup pembatas tekanan)"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-31",
        "no": 31,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 31",
        "level": "Pilihan Ganda",
        "question": "Fungsi utama rangkaian Air Service Unit (FRL: Filter, Regulator, Lubricator) yang dipasang pada saluran masuk sistem pneumatik adalah ....",
        "options": {
            "A": "menaikkan tekanan udara dari 1 bar menjadi 100 bar",
            "B": "menyaring kotoran/uap air, mengatur kestabilan tekanan kerja, dan memberikan pelumasan kabut oli pada udara bertekanan",
            "C": "mengubah sinyal listrik PLC menjadi tekanan udara",
            "D": "mendinginkan suhu udara luar sebelum masuk ke tangki kompresor",
            "E": "membuang seluruh udara bertekanan kembali ke atmosfer"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-32",
        "no": 32,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 32",
        "level": "Pilihan Ganda",
        "question": "Fungsi katup kontrol arah (Directional Control Valve) tipe 3/2 dalam sistem pneumatik dasar adalah ....",
        "options": {
            "A": "mengendalikan arah gerak maju dan mundur silinder kerja ganda secara langsung",
            "B": "mengendalikan silinder kerja tunggal (Single Acting Cylinder) atau berfungsi sebagai katup pemberi sinyal (pilot signal)",
            "C": "mengatur kecepatan aliran udara buang pada kedua sisi silinder",
            "D": "menahan tekanan udara agar tidak kembali ke tangki kompresor",
            "E": "mengukur besarnya debit udara yang mengalir per menit"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-33",
        "no": 33,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 33",
        "level": "Pilihan Ganda",
        "question": "Untuk mengendalikan gerakan maju (extend) dan gerakan mundur (retract) pada sebuah Silinder Kerja Ganda (Double Acting Cylinder) secara langsung, katup kontrol arah yang paling tepat digunakan adalah ....",
        "options": {
            "A": "Katup 2/2 Normally Closed",
            "B": "Katup 5/2 (atau 4/2) penggerak ganda/tunggal",
            "C": "Katup 3/2 pengembali pegas",
            "D": "Katup satu arah (Non-Return Valve)",
            "E": "Katup pembatas tekanan (Sequence Valve)"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-34",
        "no": 34,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 34",
        "level": "Pilihan Ganda",
        "question": "Fungsi pemasangan katup One-Way Flow Control Valve (Throttle Valve) pada saluran udara menuju silinder pneumatik adalah ....",
        "options": {
            "A": "menghentikan gerakan piston secara mendadak di tengah langkah",
            "B": "mengatur kecepatan gerakan maju atau mundur batang piston silinder dengan menyempitkan laju aliran udara pada satu arah",
            "C": "meningkatkan gaya dorong maksimum piston silinder",
            "D": "mengubah gerak lurus silinder menjadi gerak putar",
            "E": "menghilangkan suara bising dari lubang pembuangan katup"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-35",
        "no": 35,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 35",
        "level": "Pilihan Ganda",
        "question": "Dalam perancangan sistem otomasi pemindahan benda kerja, seorang teknisi memasang komponen Quick Exhaust Valve (Katup Buang Cepat) tepat pada saluran keluaran silinder pneumatik. Analisis tujuan fungsional pemasangan katup tersebut adalah ....",
        "options": {
            "A": "memperlambat gerakan maju piston agar tidak membentur benda kerja",
            "B": "mempercepat kecepatan gerakan kembali (retract) batang piston dengan membuang udara sisa langsung ke atmosfer tanpa melewati katup utama",
            "C": "mencegah udara bertekanan masuk ke dalam ruang silinder",
            "D": "menunda gerakan silinder selama 10 detik setelah tombol ditekan",
            "E": "mendeteksi posisi akhir batang piston saat mencapai langkah maksimum"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-36",
        "no": 36,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 36",
        "level": "Pilihan Ganda",
        "question": "Pada mesin pengepres (stamping) pneumatik yang mengutamakan keselamatan kerja operator, digunakan dua buah katup tombol tekan 3/2 yang dihubungkan ke sebuah Two-Pressure Valve. Analisis fungsi keselamatan dari konfigurasi rangkaian ini adalah ....",
        "options": {
            "A": "mesin dapat dioperasikan cukup dengan menekan salah satu tombol menggunakan satu tangan",
            "B": "memaksa operator menggunakan kedua tangannya secara bersamaan untuk menekan kedua tombol sehingga tangan terhindar dari area kerja silinder pengepres",
            "C": "silinder pengepres akan bergerak turun secara otomatis setiap 5 detik tanpa ditekan",
            "D": "tekanan udara otomatis terputus apabila kedua tombol ditekan bersamaan",
            "E": "operator dapat mengunci tombol tekan agar mesin bekerja terus-menerus"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-37",
        "no": 37,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 37",
        "level": "Pilihan Ganda",
        "question": "Sebuah rangkaian sekuensial pneumatik dirancang untuk bekerja otomatis berulang dengan siklus A+ B+ A- B- menggunakan Roller Limit Switch (a0, a1, b0, b1). Jika setelah silinder A bergerak maju penuh (A+) ternyata silinder B tidak mau bergerak maju (B+), analisis komponen yang paling mungkin mengalami gangguan atau pergeseran posisi adalah ....",
        "options": {
            "A": "Roller limit switch a0 (sensor posisi awal silinder A)",
            "B": "Roller limit switch a1 (sensor posisi akhir langkah maju silinder A)",
            "C": "Roller limit switch b1 (sensor posisi akhir langkah maju silinder B)",
            "D": "Katup pembuangan utama pada kompresor",
            "E": "Pelumas oli pada tabung lubricator"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-38",
        "no": 38,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 38",
        "level": "Pilihan Ganda",
        "question": "Dalam rangkaian kendali Elektropneumatik, komponen yang berfungsi sebagai penghubung antara sinyal elektrik (dari tombol, relai, atau output PLC 24 VDC) dengan sistem pneumatik untuk menggeser posisi katup kontrol arah adalah ....",
        "options": {
            "A": "Roller lever valve mekanik",
            "B": "Kumparan solenoid pada Solenoid Valve",
            "C": "Air reservoir (tangki udara)",
            "D": "Manometer tekanan diferensial",
            "E": "Silinder kerja tunggal pegas"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-39",
        "no": 39,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 39",
        "level": "Pilihan Ganda",
        "question": "Fungsi komponen Time Delay Valve (Katup Tunda Waktu) pada rangkaian kontrol pneumatik murni adalah ....",
        "options": {
            "A": "mempercepat aliran udara menuju aktuator tanpa hambatan",
            "B": "menunda penerusan sinyal tekanan udara menuju katup kontrol utama selama selang waktu tertentu yang dapat diatur",
            "C": "membuang kandungan air yang terjebak di dalam pipa pneumatik",
            "D": "menghentikan suplai udara apabila tekanan melebihi batas maksimal",
            "E": "mengubah aliran udara kontinu menjadi pulsa getaran cepat"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    },
    {
        "id": "toi-40",
        "no": 40,
        "topik": "Sistem Pneumatik Industri",
        "subtopik": "Sistem Pneumatik Industri - Soal 40",
        "level": "Pilihan Ganda",
        "question": "Pada simbol standar katup pneumatik sesuai standar ISO 1219, penomoran lubang saluran kerja utama (ports) yang benar adalah ....",
        "options": {
            "A": "Angka 1 untuk saluran pembuangan (exhaust), dan angka 3 untuk suplai tekanan",
            "B": "Angka 1 (P) untuk saluran suplai udara bertekanan, angka 2 (B) dan 4 (A) untuk saluran keluaran ke aktuator, serta angka 3 (S) dan 5 (R) untuk saluran pembuangan (exhaust)",
            "C": "Angka 12 dan 14 untuk saluran suplai utama dari kompresor",
            "D": "Angka 95 dan 96 untuk saluran masuk udara menuju silinder",
            "E": "Angka A1 dan A2 untuk lubang pembuangan udara ke atmosfer"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [
            "Perhatikan prinsip dasar materi Sistem Pneumatik Industri."
        ],
        "keyTerms": []
    }
],
  "matematika": [
    {
      "id": "matematika-1",
      "no": 1,
      "topik": "Persamaan Kuadrat",
      "subtopik": "Pemfaktoran",
      "level": "Pilihan Ganda",
      "question": "Akar-akar dari persamaan kuadrat x² − 7x + 12 = 0 adalah ....",
      "options": {
        "A": "x₁ = −3 atau x₂ = −4",
        "B": "x₁ = 3 atau x₂ = 4",
        "C": "x₁ = −2 atau x₂ = 6",
        "D": "x₁ = 2 atau x₂ = −6",
        "E": "x₁ = 1 atau x₂ = 12"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. x² − 7x + 12 = (x − 3)(x − 4), sehingga akar-akarnya adalah 3 dan 4.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-2",
      "no": 2,
      "topik": "Persamaan Kuadrat",
      "subtopik": "Pemfaktoran",
      "level": "Pilihan Ganda",
      "question": "Himpunan penyelesaian dari persamaan kuadrat 2x² + 5x − 3 = 0 adalah ....",
      "options": {
        "A": "{−3, 1/2}",
        "B": "{−1/2, 3}",
        "C": "{−3, −1/2}",
        "D": "{1/2, 3}",
        "E": "{−2, 3/2}"
      },
      "answer": "A",
      "explanation": "Kunci jawaban: A. 2x² + 5x − 3 = (2x − 1)(x + 3), sehingga x = 1/2 atau x = −3.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-3",
      "no": 3,
      "topik": "Persamaan Kuadrat",
      "subtopik": "Jenis Akar",
      "level": "Pilihan Ganda",
      "question": "Diketahui persamaan (x + 2)² = 2x − 5. Setelah disederhanakan ke bentuk baku dan dihitung nilai diskriminannya, sifat akar-akar persamaan kuadrat tersebut adalah ....",
      "options": {
        "A": "memiliki dua akar real yang berbeda (D > 0)",
        "B": "memiliki dua akar real yang kembar (D = 0)",
        "C": "tidak memiliki akar real / imajiner (D < 0)",
        "D": "memiliki dua akar rasional positif",
        "E": "memiliki satu akar positif dan satu akar negatif"
      },
      "answer": "C",
      "explanation": "Kunci jawaban: C. Bentuk bakunya x² + 2x + 9 = 0, sehingga D = 2² − 4(1)(9) = −32 < 0.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-4",
      "no": 4,
      "topik": "Persamaan Kuadrat",
      "subtopik": "Simetri Akar",
      "level": "Pilihan Ganda",
      "question": "Jika x₁ dan x₂ adalah akar-akar dari persamaan kuadrat 2x² − 6x + 3 = 0, maka nilai dari 1/x₁ + 1/x₂ adalah ....",
      "options": {
        "A": "−2",
        "B": "1/2",
        "C": "2",
        "D": "3",
        "E": "6"
      },
      "answer": "C",
      "explanation": "Kunci jawaban: C. x₁ + x₂ = 3 dan x₁x₂ = 3/2, sehingga 1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = 3/(3/2) = 2.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-5",
      "no": 5,
      "topik": "Persamaan Kuadrat",
      "subtopik": "Simetri Akar",
      "level": "Pilihan Ganda",
      "question": "Diketahui akar-akar persamaan kuadrat x² − 5x + 4 = 0 adalah x₁ dan x₂. Nilai dari x₁² + x₂² adalah ....",
      "options": {
        "A": "13",
        "B": "17",
        "C": "21",
        "D": "25",
        "E": "33"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. x₁ + x₂ = 5 dan x₁x₂ = 4, sehingga x₁² + x₂² = 5² − 2(4) = 17.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-6",
      "no": 6,
      "topik": "Persamaan Kuadrat",
      "subtopik": "Menyusun Persamaan Kuadrat Baru",
      "level": "Pilihan Ganda",
      "question": "Persamaan kuadrat baru yang memiliki akar-akar −3 dan 2/5 adalah ....",
      "options": {
        "A": "5x² + 13x − 6 = 0",
        "B": "5x² − 13x − 6 = 0",
        "C": "5x² + 13x + 6 = 0",
        "D": "5x² − 17x + 6 = 0",
        "E": "5x² + 17x − 6 = 0"
      },
      "answer": "A",
      "explanation": "Kunci jawaban: A. Jumlah akar = −13/5 dan hasil kali akar = −6/5, sehingga persamaannya x² + (13/5)x − 6/5 = 0 atau 5x² + 13x − 6 = 0.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-7",
      "no": 7,
      "topik": "Persamaan Kuadrat",
      "subtopik": "Menyusun Persamaan Kuadrat Baru",
      "level": "Pilihan Ganda",
      "question": "Persamaan kuadrat yang akar-akarnya 4 dan −6 adalah ....",
      "options": {
        "A": "x² − 2x − 24 = 0",
        "B": "x² + 2x − 24 = 0",
        "C": "x² + 2x + 24 = 0",
        "D": "x² − 10x + 24 = 0",
        "E": "x² + 10x − 24 = 0"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. (x − 4)(x + 6) = x² + 2x − 24 = 0.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-8",
      "no": 8,
      "topik": "Fungsi Kuadrat",
      "subtopik": "Sifat Grafik dan Nilai Ekstrem",
      "level": "Pilihan Ganda",
      "question": "Perhatikan pernyataan-pernyataan mengenai fungsi kuadrat f(x) = x² − 4x + 7 berikut!\n(1) Grafik fungsi terbuka ke atas dan memiliki nilai minimum.\n(2) Nilai diskriminan fungsi tersebut adalah D = −12 (D < 0).\n(3) Fungsi tersebut bersifat definit negatif sehingga seluruh grafiknya di bawah sumbu X.\n(4) Nilai ekstrem (minimum) fungsi tersebut adalah 3.\nPernyataan yang benar ditunjukkan oleh nomor ....",
      "options": {
        "A": "(1), (2), dan (3)",
        "B": "(1), (2), dan (4)",
        "C": "(1), (3), dan (4)",
        "D": "(2), (3), dan (4)",
        "E": "semua benar"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. Grafik terbuka ke atas, D = 16 − 28 = −12, dan nilai minimum f(2) = 3. Fungsi tersebut definit positif, bukan definit negatif.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-9",
      "no": 9,
      "topik": "Fungsi Kuadrat",
      "subtopik": "Sketsa Grafik",
      "level": "Pilihan Ganda",
      "question": "Ciri-ciri sketsa grafik yang paling tepat untuk fungsi kuadrat f(x) = x² + 2x − 8 adalah ....",
      "options": {
        "A": "parabola terbuka ke atas, memotong sumbu X di (−4, 0) dan (2, 0), serta memotong sumbu Y di (0, −8)",
        "B": "parabola terbuka ke atas, memotong sumbu X di (4, 0) dan (−2, 0), serta memotong sumbu Y di (0, 8)",
        "C": "parabola terbuka ke bawah, memotong sumbu X di (−4, 0) dan (2, 0), serta memotong sumbu Y di (0, −8)",
        "D": "parabola terbuka ke atas dan tidak memotong sumbu X sama sekali",
        "E": "parabola terbuka ke bawah dan menyinggung sumbu X di titik (2, 0)"
      },
      "answer": "A",
      "explanation": "Kunci jawaban: A. f(x) = (x + 4)(x − 2), a > 0, dan f(0) = −8.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-10",
      "no": 10,
      "topik": "Fungsi Kuadrat",
      "subtopik": "Sifat Grafik",
      "level": "Pilihan Ganda",
      "question": "Diketahui persamaan fungsi kuadrat y = 2x² − 8. Analisis sifat-sifat grafik fungsi kuadrat tersebut yang paling tepat adalah ....",
      "options": {
        "A": "terbuka ke bawah dengan sumbu simetri x = 2",
        "B": "terbuka ke atas, sumbu simetri berimpit dengan sumbu Y (x = 0), dan titik puncak di (0, −8)",
        "C": "terbuka ke atas, memotong sumbu X di (−4, 0) dan (4, 0)",
        "D": "terbuka ke bawah dengan titik puncak di (0, 8)",
        "E": "memiliki sifat definit positif di atas sumbu X"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. Karena a = 2 > 0, parabola terbuka ke atas; b = 0 sehingga sumbu simetri x = 0; titik puncaknya (0, −8).",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-11",
      "no": 11,
      "topik": "Fungsi Kuadrat",
      "subtopik": "Sketsa Grafik",
      "level": "Pilihan Ganda",
      "question": "Ciri-ciri sketsa grafik yang paling sesuai untuk fungsi kuadrat f(x) = −x² + 4x − 3 adalah ....",
      "options": {
        "A": "parabola terbuka ke atas, memotong sumbu X di (1, 0) dan (3, 0), serta memotong sumbu Y di (0, 3)",
        "B": "parabola terbuka ke bawah, memotong sumbu X di (1, 0) dan (3, 0), serta memotong sumbu Y di (0, −3)",
        "C": "parabola terbuka ke bawah, memotong sumbu X di (−1, 0) dan (−3, 0), serta memotong sumbu Y di (0, −3)",
        "D": "parabola terbuka ke atas dengan titik balik maksimum di (2, 1)",
        "E": "parabola terbuka ke bawah dan berada seluruhnya di atas sumbu X"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. f(x) = −(x − 1)(x − 3), a < 0, dan f(0) = −3.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-12",
      "no": 12,
      "topik": "Fungsi Kuadrat",
      "subtopik": "Titik Puncak",
      "level": "Pilihan Ganda",
      "question": "Koordinat titik puncak (titik balik) dari grafik fungsi kuadrat f(x) = x² − 6x + 5 adalah ....",
      "options": {
        "A": "(−3, −4)",
        "B": "(3, −4)",
        "C": "(3, 4)",
        "D": "(6, 5)",
        "E": "(−3, 32)"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. xₚ = −b/2a = 6/2 = 3 dan yₚ = f(3) = 9 − 18 + 5 = −4.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-13",
      "no": 13,
      "topik": "Fungsi Kuadrat",
      "subtopik": "Menyusun Fungsi Kuadrat",
      "level": "Pilihan Ganda",
      "question": "Persamaan fungsi kuadrat yang grafiknya memotong sumbu X di titik (−1, 0) dan (3, 0) serta memotong sumbu Y di titik (0, −6) adalah ....",
      "options": {
        "A": "f(x) = 2x² − 4x − 6",
        "B": "f(x) = 2x² + 4x − 6",
        "C": "f(x) = x² − 2x − 3",
        "D": "f(x) = −2x² + 4x − 6",
        "E": "f(x) = 2x² − 4x + 6"
      },
      "answer": "A",
      "explanation": "Kunci jawaban: A. f(x) = a(x + 1)(x − 3). Substitusi (0, −6) menghasilkan −6 = −3a, sehingga a = 2 dan f(x) = 2x² − 4x − 6.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-14",
      "no": 14,
      "topik": "Fungsi Kuadrat",
      "subtopik": "Menyusun Fungsi Kuadrat",
      "level": "Pilihan Ganda",
      "question": "Suatu grafik fungsi kuadrat memiliki titik balik (2, −1) dan melalui titik (0, 3). Persamaan fungsi kuadrat tersebut adalah ....",
      "options": {
        "A": "f(x) = x² − 4x + 3",
        "B": "f(x) = x² + 4x + 3",
        "C": "f(x) = x² − 4x − 3",
        "D": "f(x) = 2x² − 8x + 3",
        "E": "f(x) = −x² + 4x + 3"
      },
      "answer": "A",
      "explanation": "Kunci jawaban: A. f(x) = a(x − 2)² − 1. Substitusi (0, 3) menghasilkan 3 = 4a − 1, sehingga a = 1 dan f(x) = x² − 4x + 3.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-15",
      "no": 15,
      "topik": "Operasi Aljabar Fungsi",
      "subtopik": "Penjumlahan Fungsi",
      "level": "Pilihan Ganda",
      "question": "Diketahui fungsi linear f(x) = 3x − 5 dan g(x) = 2x + 9. Rumus fungsi hasil penjumlahan (f + g)(x) adalah ....",
      "options": {
        "A": "x − 14",
        "B": "5x + 4",
        "C": "5x − 4",
        "D": "6x − 45",
        "E": "5x + 14"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. (f + g)(x) = (3x − 5) + (2x + 9) = 5x + 4.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-16",
      "no": 16,
      "topik": "Operasi Aljabar Fungsi",
      "subtopik": "Nilai Operasi Fungsi",
      "level": "Pilihan Ganda",
      "question": "Diketahui f(x) = x² + 2x − 1 dan g(x) = 4x − 3. Nilai dari (f + g)(3) adalah ....",
      "options": {
        "A": "19",
        "B": "23",
        "C": "25",
        "D": "27",
        "E": "31"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. f(3) = 14 dan g(3) = 9, sehingga (f + g)(3) = 14 + 9 = 23.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-17",
      "no": 17,
      "topik": "Operasi Aljabar Fungsi",
      "subtopik": "Mencari Fungsi Pembentuk",
      "level": "Pilihan Ganda",
      "question": "Diketahui (f + g)(x) = 5x² − 3x + 8 dan f(x) = 2x² + x − 4. Rumus fungsi g(x) adalah ....",
      "options": {
        "A": "3x² − 4x + 12",
        "B": "3x² − 2x + 4",
        "C": "7x² − 2x + 4",
        "D": "3x² + 4x − 12",
        "E": "3x² − 4x + 4"
      },
      "answer": "A",
      "explanation": "Kunci jawaban: A. g(x) = (5x² − 3x + 8) − (2x² + x − 4) = 3x² − 4x + 12.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-18",
      "no": 18,
      "topik": "Operasi Aljabar Fungsi",
      "subtopik": "Kombinasi Linear Fungsi",
      "level": "Pilihan Ganda",
      "question": "Diketahui f(x) = 4x − 1 dan g(x) = x² + 2. Nilai dari (3f − 2g)(2) adalah ....",
      "options": {
        "A": "5",
        "B": "9",
        "C": "13",
        "D": "21",
        "E": "33"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. f(2) = 7 dan g(2) = 6, sehingga 3f(2) − 2g(2) = 21 − 12 = 9.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-19",
      "no": 19,
      "topik": "Fungsi Invers",
      "subtopik": "Syarat Fungsi Memiliki Invers",
      "level": "Pilihan Ganda",
      "question": "Di antara himpunan pasangan berurutan berikut, relasi/fungsi yang memiliki fungsi invers (merupakan korespondensi satu-satu) adalah ....",
      "options": {
        "A": "{(1, a), (2, b), (3, a), (4, c)}",
        "B": "{(1, a), (1, b), (2, c), (3, d)}",
        "C": "{(1, c), (2, a), (3, d), (4, b)}",
        "D": "{(1, b), (2, b), (3, b), (4, b)}",
        "E": "{(2, a), (3, b), (2, c), (4, d)}"
      },
      "answer": "C",
      "explanation": "Kunci jawaban: C. Setiap nilai domain dan kodomain muncul tepat satu kali, sehingga relasinya berkorespondensi satu-satu.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-20",
      "no": 20,
      "topik": "Fungsi Invers",
      "subtopik": "Invers Fungsi Linear",
      "level": "Pilihan Ganda",
      "question": "Rumus fungsi invers f⁻¹(x) dari fungsi linear f(x) = 4x − 7 adalah ....",
      "options": {
        "A": "f⁻¹(x) = (x − 7)/4",
        "B": "f⁻¹(x) = (x + 7)/4",
        "C": "f⁻¹(x) = (7 − x)/4",
        "D": "f⁻¹(x) = 4x + 7",
        "E": "f⁻¹(x) = (x + 4)/7"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. Misalkan y = 4x − 7, maka x = (y + 7)/4 sehingga f⁻¹(x) = (x + 7)/4.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-21",
      "no": 21,
      "topik": "Fungsi Invers",
      "subtopik": "Invers Fungsi Rasional",
      "level": "Pilihan Ganda",
      "question": "Diketahui fungsi rasional f(x) = (2x + 5)/(3x − 4) dengan x ≠ 4/3. Rumus fungsi invers f⁻¹(x) beserta daerah asalnya adalah ....",
      "options": {
        "A": "f⁻¹(x) = (4x + 5)/(3x − 2), dengan x ≠ 2/3",
        "B": "f⁻¹(x) = (−4x + 5)/(3x − 2), dengan x ≠ 2/3",
        "C": "f⁻¹(x) = (4x − 5)/(3x + 2), dengan x ≠ −2/3",
        "D": "f⁻¹(x) = (3x + 5)/(2x − 4), dengan x ≠ 2",
        "E": "f⁻¹(x) = (4x + 5)/(3x + 2), dengan x ≠ −2/3"
      },
      "answer": "A",
      "explanation": "Kunci jawaban: A. f⁻¹(x) = (−dx + b)/(cx − a) = (4x + 5)/(3x − 2) dengan x ≠ 2/3.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-22",
      "no": 22,
      "topik": "Fungsi Invers",
      "subtopik": "Nilai Fungsi Invers",
      "level": "Pilihan Ganda",
      "question": "Diketahui fungsi f(x) = (5x − 2)/(x + 1) dengan x ≠ −1. Nilai dari f⁻¹(3) adalah ....",
      "options": {
        "A": "−5/2",
        "B": "−1/2",
        "C": "1/2",
        "D": "5/2",
        "E": "4"
      },
      "answer": "D",
      "explanation": "Kunci jawaban: D. Selesaikan 3 = (5x − 2)/(x + 1), sehingga 3x + 3 = 5x − 2 dan x = 5/2.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-23",
      "no": 23,
      "topik": "Komposisi Fungsi & Invers Komposisi",
      "subtopik": "Komposisi Pasangan Berurutan",
      "level": "Pilihan Ganda",
      "question": "Diketahui fungsi f = {(1, 4), (2, 6), (3, 8), (4, 10)} dan g = {(0, 1), (1, 3), (2, 2), (3, 4)}. Himpunan pasangan berurutan dari komposisi fungsi (f ∘ g) adalah ....",
      "options": {
        "A": "{(0, 4), (1, 8), (2, 6), (3, 10)}",
        "B": "{(0, 1), (1, 4), (2, 6), (3, 8)}",
        "C": "{(1, 3), (2, 2), (3, 4), (4, 1)}",
        "D": "{(0, 6), (1, 4), (2, 10), (3, 8)}",
        "E": "{(1, 10), (2, 8), (3, 6), (4, 4)}"
      },
      "answer": "A",
      "explanation": "Kunci jawaban: A. g(0) = 1 dan f(1) = 4; g(1) = 3 dan f(3) = 8; g(2) = 2 dan f(2) = 6; g(3) = 4 dan f(4) = 10.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-24",
      "no": 24,
      "topik": "Komposisi Fungsi & Invers Komposisi",
      "subtopik": "Rumus Komposisi Fungsi",
      "level": "Pilihan Ganda",
      "question": "Diketahui fungsi linear f(x) = 2x − 3 dan fungsi kuadrat g(x) = x² + 4x − 1. Rumus fungsi komposisi (f ∘ g)(x) adalah ....",
      "options": {
        "A": "2x² + 8x − 5",
        "B": "2x² + 8x − 4",
        "C": "4x² − 4x − 4",
        "D": "2x² + 4x − 4",
        "E": "4x² − 12x + 8"
      },
      "answer": "A",
      "explanation": "Kunci jawaban: A. (f ∘ g)(x) = 2(x² + 4x − 1) − 3 = 2x² + 8x − 5.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-25",
      "no": 25,
      "topik": "Komposisi Fungsi & Invers Komposisi",
      "subtopik": "Nilai Komposisi Fungsi",
      "level": "Pilihan Ganda",
      "question": "Diketahui f(x) = 3x + 2 dan g(x) = x² − 5. Nilai dari (g ∘ f)(1) adalah ....",
      "options": {
        "A": "−10",
        "B": "5",
        "C": "14",
        "D": "20",
        "E": "25"
      },
      "answer": "D",
      "explanation": "Kunci jawaban: D. f(1) = 5, sehingga (g ∘ f)(1) = g(5) = 25 − 5 = 20.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-26",
      "no": 26,
      "topik": "Komposisi Fungsi & Invers Komposisi",
      "subtopik": "Invers Komposisi Fungsi",
      "level": "Pilihan Ganda",
      "question": "Diketahui f(x) = (x + 1)/(x − 2) (x ≠ 2) dan g(x) = x + 3. Rumus invers fungsi komposisi (f ∘ g)⁻¹(x) adalah ....",
      "options": {
        "A": "(x + 4)/(x − 1), dengan x ≠ 1",
        "B": "(x − 4)/(x − 1), dengan x ≠ 1",
        "C": "(−x + 4)/(x − 1), dengan x ≠ 1",
        "D": "(x + 4)/(x + 1), dengan x ≠ −1",
        "E": "(4x − 1)/(x − 1), dengan x ≠ 1"
      },
      "answer": "C",
      "explanation": "Kunci jawaban: C. (f ∘ g)(x) = (x + 4)/(x + 1), sehingga inversnya f⁻¹ komposisi adalah (−x + 4)/(x − 1) dengan x ≠ 1.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-27",
      "no": 27,
      "topik": "Komposisi Fungsi & Invers Komposisi",
      "subtopik": "Nilai Komposisi Fungsi",
      "level": "Pilihan Ganda",
      "question": "Diketahui f(x) = 2x − 1 dan g(x) = (3x + 2)/(x − 1) (x ≠ 1). Nilai dari (f ∘ g)(3) adalah ....",
      "options": {
        "A": "9",
        "B": "10",
        "C": "11",
        "D": "12",
        "E": "15"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. g(3) = 11/2, sehingga f(g(3)) = 2(11/2) − 1 = 10.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-28",
      "no": 28,
      "topik": "Komposisi Fungsi & Invers Komposisi",
      "subtopik": "Rumus Komposisi Fungsi",
      "level": "Pilihan Ganda",
      "question": "Diketahui fungsi f(x) = 3x − 4 dan g(x) = 2x + 5. Rumus fungsi komposisi (g ∘ f)(x) adalah ....",
      "options": {
        "A": "6x + 11",
        "B": "6x − 3",
        "C": "6x − 13",
        "D": "6x + 1",
        "E": "5x + 1"
      },
      "answer": "B",
      "explanation": "Kunci jawaban: B. (g ∘ f)(x) = 2(3x − 4) + 5 = 6x − 3.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-29",
      "no": 29,
      "topik": "Komposisi Fungsi & Invers Komposisi",
      "subtopik": "Menentukan Fungsi Luar",
      "level": "Pilihan Ganda",
      "question": "Diketahui komposisi fungsi (f ∘ g)(x) = x² + 4x + 5 dan g(x) = x + 2. Rumus fungsi f(x) adalah ....",
      "options": {
        "A": "f(x) = x² + 1",
        "B": "f(x) = x² − 1",
        "C": "f(x) = x² + 2x + 1",
        "D": "f(x) = x² + 9",
        "E": "f(x) = x² − 4x + 5"
      },
      "answer": "A",
      "explanation": "Kunci jawaban: A. Misalkan p = x + 2, maka x = p − 2 dan f(p) = (p − 2)² + 4(p − 2) + 5 = p² + 1.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "matematika-30",
      "no": 30,
      "topik": "Komposisi Fungsi & Invers Komposisi",
      "subtopik": "Invers Komposisi Fungsi",
      "level": "Pilihan Ganda",
      "question": "Diketahui f(x) = 2x + 1 dan g(x) = 3x − 2. Rumus invers dari fungsi komposisi (f ∘ g)⁻¹(x) adalah ....",
      "options": {
        "A": "(x + 3)/6",
        "B": "(x − 3)/6",
        "C": "(x + 1)/6",
        "D": "(x − 1)/6",
        "E": "(6x + 3)/5"
      },
      "answer": "A",
      "explanation": "Kunci jawaban: A. (f ∘ g)(x) = 6x − 3, sehingga inversnya (x + 3)/6.",
      "hints": [],
      "keyTerms": []
    }
  ],
  "sejarah": [
    {
        "id": "sejarah-1",
        "no": 1,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Berakhirnya kekuasaan kolonial Belanda di Indonesia dan dimulainya masa pendudukan Jepang secara resmi ditandai dengan penandatanganan ....",
        "options": {
            "A": "Perjanjian Linggarjati pada tanggal 25 Maret 1947",
            "B": "Perjanjian Kalijati pada tanggal 8 Maret 1942",
            "C": "Perjanjian Renville pada tanggal 17 Januari 1948",
            "D": "Konferensi Meja Bundar pada tanggal 2 November 1949",
            "E": "Perjanjian Bongaya pada tanggal 18 November 1667"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-2",
        "no": 2,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Pada awal kedatangannya di Indonesia tahun 1942, Jepang berusaha menarik simpati rakyat Indonesia dengan membentuk gerakan propaganda 3A yang memiliki semboyan ....",
        "options": {
            "A": "Jepang Sahabat Asia, Jepang Pembela Asia, Jepang Penolong Asia",
            "B": "Jepang Cahaya Asia, Jepang Pelindung Asia, Jepang Pemimpin Asia",
            "C": "Jepang Saudara Asia, Jepang Kekuatan Asia, Jepang Kemakmuran Asia",
            "D": "Jepang Harapan Asia, Jepang Pembebas Asia, Jepang Penguasa Asia",
            "E": "Jepang Mitra Asia, Jepang Pelopor Asia, Jepang Penjaga Asia"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-3",
        "no": 3,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Organisasi Pusat Tenaga Rakyat (Putera) yang dibentuk Jepang pada tahun 1943 dipimpin oleh empat tokoh nasionalis yang dikenal sebagai Empat Serangkai, yaitu ....",
        "options": {
            "A": "Ir. Soekarno, Drs. Moh. Hatta, Sutan Sjahrir, dan Amir Sjarifuddin",
            "B": "Ir. Soekarno, Drs. Moh. Hatta, Ki Hajar Dewantara, dan K.H. Mas Mansyur",
            "C": "Ir. Soekarno, Mr. Achmad Soebardjo, Dr. Radjiman Wedyodiningrat, dan Moh. Yamin",
            "D": "Drs. Moh. Hatta, Jenderal Sudirman, Bung Tomo, dan K.H. Agus Salim",
            "E": "Ki Hajar Dewantara, Douwes Dekker, Dr. Cipto Mangunkusumo, dan Tan Malaka"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-4",
        "no": 4,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Salah satu dampak positif tidak langsung dari pembentukan organisasi semimiliter dan militer oleh Jepang (seperti PETA dan Heiho) bagi perjuangan bangsa Indonesia adalah ....",
        "options": {
            "A": "rakyat Indonesia terbebas sepenuhnya dari kewajiban kerja paksa",
            "B": "pemuda Indonesia memperoleh pelatihan militer dan kedisiplinan yang menjadi cikal bakal terbentuknya TNI",
            "C": "seluruh persenjataan modern Jepang diserahkan secara sukarela sebelum 1945",
            "D": "Indonesia langsung diakui sebagai negara merdeka oleh Liga Bangsa-Bangsa",
            "E": "peningkatan kesejahteraan petani melalui penghapusan setoran padi"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-5",
        "no": 5,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Sistem pengerahan tenaga kerja paksa secara besar-besaran pada masa pendudukan Jepang yang mengakibatkan penderitaan dan kematian ratusan ribu rakyat Indonesia disebut ....",
        "options": {
            "A": "Cultuurstelsel",
            "B": "Romusha",
            "C": "Kinrohosi",
            "D": "Seikerei",
            "E": "Autarki"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-6",
        "no": 6,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia (BPUPKI) yang dibentuk Jepang pada tahun 1945 diketuai oleh tokoh nasional bernama ....",
        "options": {
            "A": "Ir. Soekarno",
            "B": "Dr. K.R.T. Radjiman Wedyodiningrat",
            "C": "Drs. Mohammad Hatta",
            "D": "Mr. Mohammad Yamin",
            "E": "Mr. Soepomo"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-7",
        "no": 7,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Peristiwa pengeboman dua kota strategis di Jepang oleh Sekutu yang mempercepat menyerahnya Jepang tanpa syarat pada tanggal 15 Agustus 1945 terjadi di kota ....",
        "options": {
            "A": "Tokyo dan Osaka",
            "B": "Hiroshima (6 Agustus 1945) dan Nagasaki (9 Agustus 1945)",
            "C": "Kyoto dan Yokohama",
            "D": "Okinawa dan Sapporo",
            "E": "Nagoya dan Kobe"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-8",
        "no": 8,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Perbedaan pendapat antara golongan tua dan golongan muda menjelang Proklamasi Kemerdekaan Indonesia terletak pada masalah ....",
        "options": {
            "A": "lokasi pembacaan teks proklamasi antara di Jakarta atau di Yogyakarta",
            "B": "waktu dan tata cara pelaksanaan proklamasi, di mana golongan muda mendesak proklamasi segera dilakukan tanpa melalui PPKI bentukan Jepang",
            "C": "pemilihan tokoh yang akan menjadi presiden dan wakil presiden pertama",
            "D": "warna bendera kebangsaan yang akan dikibarkan saat upacara proklamasi",
            "E": "bahasa yang digunakan dalam penulisan naskah proklamasi"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-9",
        "no": 9,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Tujuan utama golongan muda mengamankan Ir. Soekarno dan Drs. Moh. Hatta ke Rengasdengklok pada tanggal 16 Agustus 1945 dini hari adalah ....",
        "options": {
            "A": "menghindarkan kedua tokoh tersebut dari ancaman serangan pasukan Belanda",
            "B": "menjauhkan Soekarno–Hatta dari pengaruh Jepang dan mendesak agar segera memproklamasikan kemerdekaan",
            "C": "mengadakan sidang rahasia PPKI untuk menyusun kabinet pertama",
            "D": "menunggu kedatangan pasukan Sekutu untuk menyerahkan kekuasaan",
            "E": "memindahkan pusat pemerintahan Republik Indonesia ke Karawang"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-10",
        "no": 10,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Tokoh dari golongan tua yang berhasil meyakinkan golongan muda di Rengasdengklok dengan memberikan jaminan bahwa Proklamasi Kemerdekaan akan dilaksanakan selambat-lambatnya tanggal 17 Agustus 1945 adalah ....",
        "options": {
            "A": "Sutan Sjahrir",
            "B": "Mr. Achmad Soebardjo",
            "C": "Dr. Radjiman Wedyodiningrat",
            "D": "K.H. Dewantara",
            "E": "Mr. Sartono"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-11",
        "no": 11,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Perumusan naskah teks Proklamasi Kemerdekaan Indonesia pada malam 16 Agustus 1945 berlangsung dengan aman di kediaman seorang perwira tinggi Angkatan Laut Jepang yang bersimpati pada perjuangan Indonesia, yaitu ....",
        "options": {
            "A": "Jenderal Hitoshi Imamura",
            "B": "Laksamana Tadashi Maeda",
            "C": "Marshal Hisaichi Terauchi",
            "D": "Jenderal Kumakichi Harada",
            "E": "Mayor Jenderal Otoshi Nishimura"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-12",
        "no": 12,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Tiga tokoh bangsa yang berperan langsung menyusun dan merumuskan konsep naskah Proklamasi Kemerdekaan di ruang makan rumah Laksamana Maeda adalah ....",
        "options": {
            "A": "Ir. Soekarno, Drs. Moh. Hatta, dan Mr. Achmad Soebardjo",
            "B": "Ir. Soekarno, Sayuti Melik, dan Sukarni",
            "C": "Drs. Moh. Hatta, Sutan Sjahrir, dan Wikana",
            "D": "Ir. Soekarno, Mr. Moh. Yamin, dan Mr. Soepomo",
            "E": "Sukarni, Chaerul Saleh, dan B.M. Diah"
        },
        "answer": "A",
        "explanation": "Kunci jawaban resmi: A.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-13",
        "no": 13,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Atas usulan tokoh pemuda Sukarni, penandatanganan naskah Proklamasi Kemerdekaan dilakukan oleh Ir. Soekarno dan Drs. Moh. Hatta dengan mengatasnamakan ....",
        "options": {
            "A": "anggota PPKI dan BPUPKI",
            "B": "atas nama bangsa Indonesia",
            "C": "pemerintah militer Dai Nippon",
            "D": "seluruh pemuda revolusioner Jakarta",
            "E": "wakil-wakil daerah se-Nusantara"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-14",
        "no": 14,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Tokoh pemuda yang bertugas mengetik naskah teks Proklamasi Kemerdekaan setelah mengalami beberapa penyempurnaan redaksi adalah ....",
        "options": {
            "A": "Latief Hendraningrat",
            "B": "Sayuti Melik",
            "C": "B.M. Diah",
            "D": "Frans Mendur",
            "E": "Suhud Sastro Kusumo"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-15",
        "no": 15,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Pembacaan teks Proklamasi Kemerdekaan Indonesia oleh Ir. Soekarno yang didampingi Drs. Moh. Hatta pada tanggal 17 Agustus 1945 pukul 10.00 WIB dilaksanakan di ....",
        "options": {
            "A": "Lapangan Ikada, Jakarta",
            "B": "Jalan Pegangsaan Timur No. 56, Jakarta",
            "C": "Jalan Imam Bonjol No. 1, Jakarta",
            "D": "Gedung Pancasila, Jakarta",
            "E": "Istana Merdeka, Jakarta"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-16",
        "no": 16,
        "topik": "Masa Pendudukan Jepang & Proklamasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Sehari setelah Proklamasi Kemerdekaan, tepatnya pada tanggal 18 Agustus 1945, PPKI menggelar sidang pertama yang menghasilkan keputusan penting, antara lain ....",
        "options": {
            "A": "membentuk Tentara Nasional Indonesia dan membagi wilayah menjadi 34 provinsi",
            "B": "mengesahkan UUD 1945 serta memilih Ir. Soekarno sebagai Presiden dan Drs. Moh. Hatta sebagai Wakil Presiden",
            "C": "menandatangani perjanjian gencatan senjata dengan pasukan Sekutu",
            "D": "membubarkan seluruh partai politik dan membentuk negara serikat",
            "E": "memindahkan ibu kota negara Republik Indonesia ke Bukittinggi"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-17",
        "no": 17,
        "topik": "Perjanjian Diplomasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Berdasarkan hasil Perjanjian Linggarjati yang ditandatangani pada 25 Maret 1947, pemerintah Belanda mengakui secara de facto wilayah Republik Indonesia yang meliputi ....",
        "options": {
            "A": "seluruh bekas wilayah Hindia Belanda dari Sabang sampai Merauke",
            "B": "Jawa, Sumatra, dan Madura",
            "C": "Jawa Tengah, Yogyakarta, dan sebagian Sumatra",
            "D": "Jawa, Kalimantan, dan Sulawesi",
            "E": "Bali, Nusa Tenggara, dan Maluku"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-18",
        "no": 18,
        "topik": "Perjanjian Diplomasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Perundingan antara Indonesia dan Belanda yang dilaksanakan di atas kapal perang Amerika Serikat yang sedang berlabuh di Teluk Jakarta pada awal tahun 1948 adalah ....",
        "options": {
            "A": "Perjanjian Linggarjati",
            "B": "Perjanjian Renville",
            "C": "Perundingan Roem–Royen",
            "D": "Konferensi Meja Bundar",
            "E": "Perundingan Malino"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-19",
        "no": 19,
        "topik": "Perjanjian Diplomasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Dampak merugikan bagi pihak Indonesia akibat ditandatanganinya Perjanjian Renville adalah ....",
        "options": {
            "A": "ibu kota Yogyakarta harus diserahkan secara permanen kepada Belanda",
            "B": "wilayah RI menjadi semakin sempit karena harus mengakui garis batas demarkasi (Garis Van Mook) dan menarik pasukan TNI dari daerah kantong",
            "C": "Indonesia diwajibkan membubarkan seluruh angkatan bersenjatanya",
            "D": "Belanda diperbolehkan menjajah kembali Pulau Sumatra tanpa batas waktu",
            "E": "Presiden Soekarno harus meletakkan jabatannya sebagai kepala negara"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-20",
        "no": 20,
        "topik": "Perjanjian Diplomasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Salah satu kesepakatan penting dalam Perundingan Roem–Royen (7 Mei 1949) yang menjadi pembuka jalan menuju Konferensi Meja Bundar adalah ....",
        "options": {
            "A": "pembentukan negara bagian di seluruh Pulau Jawa",
            "B": "penghentian tembak-menembak dan pengembalian pemerintahan Republik Indonesia ke Yogyakarta",
            "C": "penyerahan wilayah Irian Barat kepada Kerajaan Belanda",
            "D": "pembubaran Pemerintahan Darurat RI sebelum gencatan senjata",
            "E": "pengakuan kedaulatan RI dalam bentuk negara kesatuan secara langsung"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-21",
        "no": 21,
        "topik": "Perjanjian Diplomasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Delegasi Republik Indonesia yang memimpin perjuangan diplomasi dalam Konferensi Meja Bundar (KMB) di Den Haag, Belanda pada tahun 1949 adalah ....",
        "options": {
            "A": "Sutan Sjahrir",
            "B": "Drs. Mohammad Hatta",
            "C": "Amir Sjarifuddin",
            "D": "Mr. Mohammad Roem",
            "E": "K.H. Agus Salim"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-22",
        "no": 22,
        "topik": "Perjanjian Diplomasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Hasil utama Konferensi Meja Bundar (KMB) yang direalisasikan pada tanggal 27 Desember 1949 adalah ....",
        "options": {
            "A": "Belanda mengakui kedaulatan Indonesia dalam bentuk Republik Indonesia Serikat (RIS)",
            "B": "Indonesia langsung kembali menjadi Negara Kesatuan Republik Indonesia (NKRI)",
            "C": "masalah Irian Barat langsung diserahkan kepada pemerintah RIS saat itu juga",
            "D": "Belanda membatalkan seluruh hasil Perundingan Roem–Royen",
            "E": "pasukan Sekutu mengambil alih pemerintahan sipil di Jakarta"
        },
        "answer": "A",
        "explanation": "Kunci jawaban resmi: A.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-23",
        "no": 23,
        "topik": "Perjanjian Diplomasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Masalah wilayah yang penyelesaiannya ditunda selama satu tahun setelah pengakuan kedaulatan berdasarkan kesepakatan Konferensi Meja Bundar adalah status wilayah ....",
        "options": {
            "A": "Timor Timur",
            "B": "Irian Barat (Papua)",
            "C": "Kalimantan Utara",
            "D": "Kepulauan Riau",
            "E": "Maluku Selatan"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-24",
        "no": 24,
        "topik": "Perjanjian Diplomasi",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Urutan kronologis yang tepat dari empat perjanjian diplomasi Indonesia–Belanda berikut ini adalah ....",
        "options": {
            "A": "Linggarjati → Renville → Roem–Royen → KMB",
            "B": "Renville → Linggarjati → KMB → Roem–Royen",
            "C": "Roem–Royen → Linggarjati → Renville → KMB",
            "D": "Linggarjati → Roem–Royen → Renville → KMB",
            "E": "KMB → Roem–Royen → Renville → Linggarjati"
        },
        "answer": "A",
        "explanation": "Kunci jawaban resmi: A.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-25",
        "no": 25,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Peristiwa gugurnya seorang dokter pahlawan nasional saat hendak memeriksa sumber air minum warga di Reservoir Siranda yang diduga diracuni oleh tentara Jepang memicu terjadinya ....",
        "options": {
            "A": "Pertempuran Palagan Ambarawa",
            "B": "Pertempuran Lima Hari di Semarang",
            "C": "Peristiwa Bandung Lautan Api",
            "D": "Pertempuran Medan Area",
            "E": "Pertempuran 10 November di Surabaya"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-26",
        "no": 26,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Nama dokter yang gugur secara heroik dalam peristiwa Pertempuran Lima Hari di Semarang (15–19 Oktober 1945) dan kini diabadikan sebagai nama rumah sakit umum pusat di Kota Semarang adalah ....",
        "options": {
            "A": "dr. Cipto Mangunkusumo",
            "B": "dr. Kariadi",
            "C": "dr. Soetomo",
            "D": "dr. Wahidin Sudirohusodo",
            "E": "dr. Radjiman Wedyodiningrat"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-27",
        "no": 27,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Monumen bersejarah di pusat Kota Semarang yang dibangun untuk mengenang jasa dan pengorbanan para pemuda dalam Pertempuran Lima Hari di Semarang adalah ....",
        "options": {
            "A": "Monumen Palagan Ambarawa",
            "B": "Tugu Muda",
            "C": "Monumen Bandung Lautan Api",
            "D": "Tugu Pahlawan",
            "E": "Monumen Yogya Kembali"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-28",
        "no": 28,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Pertempuran Palagan Ambarawa (20 November – 15 Desember 1945) dipicu oleh tindakan pasukan Sekutu yang membonceng NICA karena ....",
        "options": {
            "A": "menurunkan bendera Merah Putih di puncak Gunung Ungaran",
            "B": "membebaskan para tawanan perang Belanda di Magelang dan Ambarawa secara sepihak serta mempersenjatai mereka",
            "C": "membakar seluruh gudang logistik milik petani di Kabupaten Semarang",
            "D": "menangkap Gubernur Jawa Tengah Mr. Wongsonegoro",
            "E": "menutup jalur perdagangan laut di Pelabuhan Tanjung Emas"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-29",
        "no": 29,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Setelah Letkol Isdiman gugur dalam pertempuran di Ambarawa, komando pasukan TKR diambil alih oleh Kolonel Sudirman yang berhasil memukul mundur Sekutu keluar dari Ambarawa pada 15 Desember 1945 dengan menerapkan taktik ....",
        "options": {
            "A": "Benteng Stelsel",
            "B": "Supit Urang (pengepungan rangkap dari dua arah)",
            "C": "Bumi Hangus Total",
            "D": "Perang Parit Terbuka",
            "E": "Blokade Laut"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-30",
        "no": 30,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Kemenangan gemilang TKR dalam mengusir pasukan Sekutu pada pertempuran Palagan Ambarawa tanggal 15 Desember 1945 setiap tahunnya diperingati oleh TNI Angkatan Darat sebagai ....",
        "options": {
            "A": "Hari Pahlawan Nasional",
            "B": "Hari Juang Kartika (Hari Infanteri TNI AD)",
            "C": "Hari Kebangkitan Nasional",
            "D": "Hari Kesaktian Pancasila",
            "E": "Hari Maritim Nasional"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-31",
        "no": 31,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Latar belakang terjadinya peristiwa Bandung Lautan Api pada tanggal 23–24 Maret 1946 adalah ....",
        "options": {
            "A": "ultimatum Sekutu agar TRI dan rakyat mengosongkan Kota Bandung bagian selatan sejauh 11 km",
            "B": "penangkapan Presiden Soekarno oleh pasukan Inggris di Gedung Sate",
            "C": "perampasan lencana Merah Putih milik pemuda Bandung oleh tentara Belanda",
            "D": "kegagalan perundingan Linggarjati di Jawa Barat",
            "E": "serangan udara besar-besaran Jepang ke wilayah Bandung Utara"
        },
        "answer": "A",
        "explanation": "Kunci jawaban resmi: A.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-32",
        "no": 32,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Alasan utama TRI dan rakyat Bandung melakukan aksi pembumihangusan Kota Bandung bagian selatan sebelum mengungsi ke pegunungan adalah ....",
        "options": {
            "A": "karena kota Bandung sudah tidak layak huni akibat bencana alam",
            "B": "mencegah agar bangunan dan fasilitas penting kota tidak dimanfaatkan sebagai markas militer oleh Sekutu dan NICA",
            "C": "mematuhi perintah perjanjian damai antara Indonesia dan Inggris",
            "D": "memudahkan tentara Belanda memasuki pusat kota tanpa hambatan",
            "E": "menghilangkan jejak sejarah masa pendudukan Jepang"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-33",
        "no": 33,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Tokoh pahlawan dari Barisan Rakyat Indonesia (BRI) yang gugur dalam peristiwa Bandung Lautan Api saat menjalankan misi meledakkan gudang mesiu milik Sekutu di Dayeuhkolot adalah ....",
        "options": {
            "A": "I Gusti Ngurah Rai",
            "B": "Mohammad Toha",
            "C": "Achmad Tahir",
            "D": "Wolter Monginsidi",
            "E": "Robert Wolter"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-34",
        "no": 34,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Insiden awal yang memicu meletusnya Pertempuran Medan Area pada tanggal 13 Oktober 1945 adalah ....",
        "options": {
            "A": "tewasnya komandan pasukan Inggris Brigjen A.W.S. Mallaby di Medan",
            "B": "tindakan seorang penghuni hotel di Jalan Bali, Medan yang merampas dan menginjak-injak lencana Merah Putih milik pemuda Indonesia",
            "C": "pembakaran kantor gubernur Sumatra Utara oleh tentara Jepang",
            "D": "ultimatum Sekutu agar penduduk Kota Medan mengungsi ke Aceh",
            "E": "penolakan rakyat Medan terhadap hasil Perjanjian Renville"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-35",
        "no": 35,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Istilah \"Medan Area\" dalam sejarah perjuangan mempertahankan kemerdekaan di Sumatra Utara berasal dari tindakan pasukan Sekutu yang ....",
        "options": {
            "A": "membangun pangkalan udara militer di tengah lapangan merdeka",
            "B": "memasang papan bertuliskan \"Fixed Boundaries Medan Area\" sebagai batas resmi wilayah kekuasaan Sekutu secara sepihak",
            "C": "membagi wilayah Sumatra menjadi empat negara bagian",
            "D": "mendirikan monumen peringatan perang di pelabuhan Belawan",
            "E": "mengadakan latihan militer gabungan bersama tentara Jepang"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-36",
        "no": 36,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Tokoh mantan perwira Gyugun yang memimpin pembentukan Tentara Keamanan Rakyat (TKR) Sumatra Timur dan mengoordinasikan perlawanan pemuda dalam Pertempuran Medan Area adalah ....",
        "options": {
            "A": "Letkol Isdiman",
            "B": "Achmad Tahir",
            "C": "Kolonel A.H. Nasution",
            "D": "Sutan Sjahrir",
            "E": "Amir Sjarifuddin"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-37",
        "no": 37,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Pertempuran besar 10 November 1945 di Surabaya dipicu oleh keluarnya ultimatum pihak Inggris di bawah pimpinan Mayor Jenderal E.C. Mansergh setelah terjadinya peristiwa ....",
        "options": {
            "A": "pembumihangusan Jembatan Merah oleh pemuda Surabaya",
            "B": "terbunuhnya pimpinan Brigade 49 Sekutu, Brigadir Jenderal A.W.S. Mallaby",
            "C": "penandatanganan Perjanjian Linggarjati di Jawa Timur",
            "D": "penyerahan tanpa syarat tentara Jepang kepada Bung Tomo",
            "E": "pemindahan ibu kota Republik Indonesia ke Surabaya"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-38",
        "no": 38,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Tokoh pemuda dan orator ulung yang membakar semangat juang Arek-Arek Suroboyo melalui siaran radio dengan pekik takbir \"Allahu Akbar! Merdeka atau Mati!\" pada Pertempuran 10 November 1945 adalah ....",
        "options": {
            "A": "Gubernur Suryo",
            "B": "Bung Tomo (Sutomo)",
            "C": "Mayjen Sungkono",
            "D": "K.H. Hasyim Asy'ari",
            "E": "Roeslan Abdulgani"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-39",
        "no": 39,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Pasangan peristiwa pertempuran mempertahankan kemerdekaan dan daerah terjadinya yang paling tepat berikut ini adalah ....",
        "options": {
            "A": "Peristiwa Bumi Hangus Lautan Api — Surabaya",
            "B": "Taktik Pengepungan Supit Urang — Ambarawa",
            "C": "Insiden Perampasan Lencana Merah Putih — Semarang",
            "D": "Gugurnya dr. Kariadi di Reservoir Siranda — Bandung",
            "E": "Ultimatum Mayjen E.C. Mansergh — Medan"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    },
    {
        "id": "sejarah-40",
        "no": 40,
        "topik": "Lima Pertempuran Daerah",
        "subtopik": "",
        "level": "Pilihan Ganda",
        "question": "Nilai keteladanan utama yang dapat dipetik oleh generasi muda dari rangkaian peristiwa Proklamasi, perundingan diplomasi, serta lima pertempuran daerah (Semarang, Ambarawa, Bandung, Medan, dan Surabaya) adalah ....",
        "options": {
            "A": "sikap mengutamakan kepentingan kelompok daerah di atas kepentingan nasional",
            "B": "semangat rela berkorban, persatuan bangsa, keberanian pantang menyerah, dan kecerdasan berdiplomasi demi menjaga kedaulatan NKRI",
            "C": "kebiasaan menyelesaikan setiap perbedaan pendapat dengan kekerasan fisik",
            "D": "ketergantungan pada bantuan negara asing dalam menentukan nasib bangsa",
            "E": "sikap mudah menyerah ketika menghadapi lawan yang memiliki persenjataan lebih modern"
        },
        "answer": "B",
        "explanation": "Kunci jawaban resmi: B.",
        "hints": [],
        "keyTerms": []
    }
],
  "pendidikan-agama": [
    {
      "id": "pai-bp-1",
      "no": 1,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan kutipan Q.S. Ali 'Imran/3: 190 berikut! .......... إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالأَرْضِ وَاخْتِلافِ اللَّيْلِ وَالنَّهَارِ لآيَاتٍ Lafaz yang paling tepat untuk melengkapi akhir ayat tersebut adalah ....",
      "options": {
        "A": "لِقَوْمٍ يَعْقِلُونَ",
        "B": "لِأُولِي الأَلْبَابِ",
        "C": "لِقَوْمٍ يَتَفَكَّرُونَ",
        "D": "لِلْمُتَّقِينَ",
        "E": "لِقَوْمٍ يُؤْمِنُونَ"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-2",
      "no": 2,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "stimulus": [
        {
          "type": "text",
          "text": "Perhatikan tabel pasangan potongan ayat Q.S. ar-Rahman/55: 33 dan artinya berikut!"
        },
        {
          "type": "table",
          "headers": ["No", "Potongan Ayat", "Arti"],
          "rows": [
            ["(1)", "يَا مَعْشَرَ الْجِنِّ وَالإِنْسِ", "(b) Wahai golongan jin dan manusia"],
            ["(2)", "إِنِ اسْتَطَعْتُمْ أَنْ تَنْفُذُوا", "(d) jika kamu sanggup menembus (melintasi)"],
            ["(3)", "مِنْ أَقْطَارِ السَّمَاوَاتِ وَالأَرْضِ", "(c) dari penjuru langit dan bumi"],
            ["(4)", "إِلا بِسُلْطَانٍ", "(a) kecuali dengan kekuatan (ilmu pengetahuan)"]
          ]
        }
      ],"question": "Pasangan potongan ayat dan arti yang paling tepat ditunjukkan oleh nomor ....",
      "options": {
        "A": "(1)-(a), (2)-(b), (3)-(c), (4)-(d)",
        "B": "(1)-(b), (2)-(d), (3)-(c), (4)-(a)",
        "C": "(1)-(b), (2)-(c), (3)-(d), (4)-(a)",
        "D": "(1)-(c), (2)-(d), (3)-(b), (4)-(a)",
        "E": "(1)-(d), (2)-(b), (3)-(a), (4)-(c)"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-3",
      "no": 3,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan potongan Q.S. Ali 'Imran/3: 190 berikut! إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالأَرْضِ وَاخْتِلافِ اللَّيْلِ وَالنَّهَارِ لآيَاتٍ لِأُولِي الأَلْبَابِ Hukum bacaan tajwid pada lafaz yang bergaris bawah secara berurutan dari kanan ke kiri adalah ....",
      "options": {
        "A": "Ghunnah musyaddadah, Alif Lam Syamsiyah, Alif Lam Qamariyah",
        "B": "Idgham Bighunnah, Alif Lam Qamariyah, Alif Lam Syamsiyah",
        "C": "Izhar Halqi, Mad Thabi'i, Qalqalah Sughra",
        "D": "Ikhfa Haqiqi, Alif Lam Syamsiyah, Mad Wajib Muttashil",
        "E": "Ghunnah musyaddadah, Alif Lam Qamariyah, Alif Lam Syamsiyah"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-4",
      "no": 4,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan kutipan hadis riwayat Muslim tentang keutamaan menuntut ilmu berikut! .......... مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللهُ لَهُ بِهِ طَرِيقًا Lafaz yang tepat untuk melengkapi potongan hadis tersebut adalah ....",
      "options": {
        "A": "إِلَى الْمَسْجِدِ",
        "B": "إِلَى الْجَنَّةِ",
        "C": "إِلَى الرِّزْقِ",
        "D": "إِلَى الْخَيْرِ",
        "E": "إِلَى الدُّنْيَا"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-5",
      "no": 5,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Rasulullah saw. bersabda bahwa menuntut ilmu merupakan kewajiban bagi setiap muslim dan Allah Swt. akan memudahkan jalan menuju surga bagi orang yang bersungguh-sungguh menempuh jalan mencari ilmu. Hikmah utama yang dapat dipetik oleh pelajar SMK dari makna hadis tersebut adalah ....",
      "options": {
        "A": "ilmu pengetahuan agama hanya perlu dipelajari oleh ulama, sedangkan ilmu teknik tidak bernilai ibadah",
        "B": "kesungguhan mempelajari ilmu pengetahuan dan keterampilan bermanfaat bernilai ibadah serta menjadi jalan meraih rida Allah Swt.",
        "C": "kemudahan menuju surga diperoleh cukup dengan menghafal hadis tanpa mengamalkan ilmunya",
        "D": "penguasaan teknologi modern bertujuan agar manusia tidak lagi membutuhkan petunjuk agama",
        "E": "kewajiban menuntut ilmu gugur apabila seseorang sudah lulus dari jenjang sekolah menengah"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-6",
      "no": 6,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam Q.S. ar-Rahman/55: 33 dijelaskan bahwa manusia tidak akan mampu menembus penjuru langit dan bumi kecuali dengan sulthan (kekuatan ilmu pengetahuan dan teknologi). Perilaku pelajar dalam kehidupan sehari-hari yang mencerminkan pengamalan ayat tersebut adalah ....",
      "options": {
        "A": "menggunakan gawai dan internet semata-mata untuk bermain gim hingga melalaikan salat",
        "B": "tekun melakukan riset, praktikum bengkel, dan memanfaatkan teknologi digital untuk menciptakan inovasi yang bermanfaat bagi masyarakat",
        "C": "menolak seluruh perkembangan teknologi modern karena dianggap bertentangan dengan tradisi",
        "D": "membanggakan kecerdasan diri sendiri dan meremehkan teman yang kesulitan belajar",
        "E": "menyalin tugas teman dari internet tanpa berusaha memahami konsep ilmunya"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-7",
      "no": 7,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan pernyataan-pernyataan mengenai aktivitas berpikir manusia berikut!\n\n(1) Mengamati keteraturan rotasi bumi dan pergantian siang-malam untuk semakin meyakini keagungan Allah Swt.\n(2) Memikirkan dzat dan wujud fisik Allah Swt. secara bebas menggunakan logika manusia semata.\n(3) Menganalisis penyebab kerusakan lingkungan sekitar untuk merancang alat penyaring air sederhana.\n(4) Menggunakan kecerdasan logika untuk mencari celah aturan hukum demi keuntungan pribadi.\n\nAktivitas berpikir yang sesuai dengan ajaran Islam ditunjukkan oleh nomor ....",
      "options": {
        "A": "(1) dan (2)",
        "B": "(1) dan (3)",
        "C": "(2) dan (3)",
        "D": "(2) dan (4)",
        "E": "(3) dan (4)"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-8",
      "no": 8,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Sebagian remaja saat ini merasa pesimis menghadapi persaingan dunia industri berbasis otomasi karena menganggap teknologi tinggi hanya dapat dikuasai oleh bangsa asing. Solusi yang paling tepat untuk mengatasi sikap tersebut berdasarkan makna Q.S. ar-Rahman/55: 33 adalah ....",
      "options": {
        "A": "pasrah menerima keadaan tanpa perlu mempelajari keahlian baru karena takdir sudah ditentukan",
        "B": "membangun etos belajar yang tinggi, menguasai sains dan teknologi sebagai sulthan (kekuatan), serta memohon pertolongan Allah Swt.",
        "C": "menghindari pekerjaan yang berkaitan dengan mesin dan komputer agar tidak mengalami kesulitan",
        "D": "memprotes perkembangan teknologi industri agar kembali menggunakan cara manual",
        "E": "mengandalkan bantuan negara lain tanpa perlu meningkatkan kompetensi diri"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-9",
      "no": 9,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan kandungan Q.S. Ali 'Imran/3: 190–191 yang memerintahkan manusia untuk selalu berzikir dan bertafakur atas ciptaan Allah Swt. Perilaku berikut yang tidak mencerminkan pengamalan ayat tersebut dalam kehidupan sehari-hari adalah ....",
      "options": {
        "A": "mengucapkan tasbih saat menyaksikan keindahan alam ciptaan Allah Swt.",
        "B": "melakukan penelitian ilmiah untuk mengolah limbah menjadi energi terbarukan",
        "C": "menganggap bencana alam dan kerusakan ekosistem terjadi secara kebetulan tanpa hikmah sedikit pun",
        "D": "senantiasa mengingat Allah dalam setiap aktivitas belajar, bekerja, maupun beristirahat",
        "E": "bersyukur atas akal pikiran yang diberikan Allah dengan menggunakannya untuk kebaikan"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-10",
      "no": 10,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan potongan Q.S. ar-Rahman/55: 33 berikut: لا تَنْفُذُونَ إِلا بِسُلْطَانٍ .Isi kandungan pokok yang terkandung pada potongan ayat tersebut adalah ....",
      "options": {
        "A": "larangan bagi manusia untuk mempelajari ilmu astronomi dan kelautan",
        "B": "penegasan bahwa manusia tidak akan sanggup menembus batas penjuru langit dan bumi kecuali dengan kekuatan ilmu pengetahuan dan kekuasaan dari Allah Swt.",
        "C": "perintah bagi golongan jin untuk menguasai seluruh kekayaan bumi",
        "D": "jaminan bahwa setiap manusia pasti mampu menjelajahi luar angkasa tanpa usaha",
        "E": "ancaman azab bagi orang-orang yang meninggalkan kampung halamannya"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-11",
      "no": 11,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan potongan Q.S. Ali 'Imran/3: 191 berikut! رَبَّنَا مَا خَلَقْتَ هَذَا بَاطِلا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ Isi kandungan utama dari penggalan doa Ulil Albab tersebut adalah ....",
      "options": {
        "A": "permohonan agar diberikan kekayaan harta melimpah di dunia",
        "B": "pengakuan bahwa tidak ada satu pun ciptaan Allah yang sia-sia, menyucikan Allah, serta memohon perlindungan dari siksa neraka",
        "C": "permintaan agar dihindarkan dari seluruh ujian dan cobaan hidup",
        "D": "penegasan bahwa alam semesta tercipta dengan sendirinya tanpa pencipta",
        "E": "doa agar diberi kemenangan atas musuh-musuh di medan perang"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-12",
      "no": 12,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam kehidupan modern, banyak ilmuwan yang cerdas secara intelektual namun mengabaikan nilai-nilai ketuhanan, sementara sebagian lainnya rajin beribadah namun enggan mempelajari ilmu pengetahuan. Menurut Q.S. Ali 'Imran/3: 191, tanda sejati seorang Ulil Albab ditunjukkan oleh keseimbangan antara ....",
      "options": {
        "A": "kekayaan materi dan kedudukan sosial di masyarakat",
        "B": "zikir (senantiasa mengingat Allah dalam segala keadaan) dan pikir (mengkaji fenomena ciptaan Allah)",
        "C": "kekuatan fisik dan ketangkasan berbicara di depan umum",
        "D": "kecepatan menghafal teori dan banyaknya gelar akademik",
        "E": "ibadah ritual di masjid dan menjauhi seluruh urusan duniawi"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-13",
      "no": 13,
      "topik": "Berpikir Kritis & Mencintai Iptek",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Kemampuan berpikir kritis sangat dianjurkan dalam Islam, namun apabila dilakukan tanpa dilandasi keimanan, kerendahan hati, dan adab yang benar, hal tersebut dapat menimbulkan dampak negatif berupa ....",
      "options": {
        "A": "meningkatnya rasa syukur atas keterbatasan akal manusia",
        "B": "munculnya sikap sombong intelektual, mudah menyalahkan orang lain, dan memperdebatkan hal-hal gaib di luar jangkauan akal",
        "C": "terjalinnya kerja sama ilmiah yang harmonis antaranggota masyarakat",
        "D": "semakin kuatnya ketundukan seseorang terhadap ajaran wahyu",
        "E": "terciptanya solusi kreatif bagi permasalahan lingkungan hidup"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-14",
      "no": 14,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pak Hendra adalah seorang mekanik bengkel yang penghasilannya pas-pasan, namun ia selalu mengucap syukur, menyisihkan sebagian rezekinya untuk bersedekah, dan menggunakan keahliannya untuk membantu memperbaiki kendaraan warga yang mogok tanpa mematok tarif tinggi. Manfaat mensyukuri nikmat Allah sebagai implementasi Syu'abul Iman pada kisah tersebut adalah ....",
      "options": {
        "A": "hati menjadi gelisah karena merasa hartanya berkurang untuk bersedekah",
        "B": "terciptanya ketenangan batin, keberkahan rezeki, serta bertambahnya nikmat dan kasih sayang Allah Swt.",
        "C": "mendapatkan pujian berlebihan agar menjadi orang paling terkenal di desa",
        "D": "terbebas dari kewajiban bekerja keras mencari nafkah keluarga",
        "E": "menumbuhkan rasa iri terhadap pemilik bengkel yang lebih besar"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-15",
      "no": 15,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Sebagai ketua panitia kegiatan sekolah, Farhan berjanji kepada seluruh anggota tim untuk membagikan laporan keuangan secara transparan tepat satu hari setelah acara selesai. Meski lelah, ia tetap menepati janjinya sesuai waktu yang disepakati. Manfaat menepati janji sebagai implementasi keimanan adalah ....",
      "options": {
        "A": "membuat orang lain takut untuk mengajukan kritik kepada pemimpin",
        "B": "membangun kepercayaan (kredibilitas), menjaga keharmonisan hubungan sosial, dan menghindarkan diri dari sifat munafik",
        "C": "menunjukkan bahwa dirinya tidak membutuhkan bantuan orang lain",
        "D": "memudahkan seseorang untuk menghindari tanggung jawab di masa depan",
        "E": "mendapatkan imbalan materi secara langsung dari peserta acara"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-16",
      "no": 16,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Rasulullah saw. bersabda bahwa keselamatan manusia sangat bergantung pada kemampuannya menjaga lisan. Bentuk implementasi menjaga lisan yang paling tepat dalam pergaulan siswa di sekolah adalah ....",
      "options": {
        "A": "membicarakan kekurangan teman di belakangnya agar suasana diskusi menjadi ramai",
        "B": "berbicara dengan tutur kata yang santun, jujur, memotivasi teman, serta menahan diri dari ucapan yang menyakiti hati",
        "C": "diam seribu bahasa dan menolak menjawab pertanyaan guru di dalam kelas",
        "D": "memberikan julukan buruk kepada teman sebagai bahan candaan sehari-hari",
        "E": "menyampaikan kritik dengan nada tinggi di hadapan banyak orang"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-17",
      "no": 17,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pada prinsipnya, seorang muslim wajib menutupi aib saudaranya. Namun dalam syariat Islam, membuka keburukan atau aib teman diperbolehkan dalam kondisi tertentu demi kemaslahatan, yaitu ketika ....",
      "options": {
        "A": "ingin membalas sakit hati karena pernah ditegur oleh teman tersebut",
        "B": "melaporkan tindakan pencurian atau perundungan berat yang dilakukan teman kepada guru BK/pihak berwenang agar segera dihentikan dan dibina",
        "C": "menceritakan rahasia keluarga teman di grup obrolan kelas sebagai hiburan",
        "D": "berusaha menjatuhkan nama baik teman menjelang pemilihan ketua OSIS",
        "E": "ingin menunjukkan kepada semua orang bahwa dirinya jauh lebih suci"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-18",
      "no": 18,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Kemajuan teknologi informasi membuat berita bohong (hoaks) sangat mudah tersebar luas di masyarakat akibat rendahnya literasi digital. Bentuk pertanggungjawaban penggunaan media sosial sebagai wujud cabang keimanan adalah ....",
      "options": {
        "A": "segera meneruskan setiap pesan berantai agar menjadi orang pertama yang memberi kabar",
        "B": "melakukan tabayyun (verifikasi sumber dan kebenaran informasi) sebelum membagikan unggahan serta tidak menulis komentar bernada fitnah",
        "C": "membuat banyak akun palsu untuk mengomentari unggahan orang lain secara bebas",
        "D": "mengunggah seluruh masalah pribadi dan aib orang lain di status media sosial",
        "E": "mempercayai semua judul berita sensasional tanpa membaca isi beritanya secara utuh"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-19",
      "no": 19,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Allah Swt. telah menganugerahkan kesehatan, akal pikiran, dan kesempatan belajar kepada setiap pelajar. Apabila seseorang justru bersikap kufur nikmat dan tidak pernah bersyukur atas anugerah tersebut, akibat buruk yang akan menimpanya dalam kehidupan adalah ....",
      "options": {
        "A": "hatinya selalu merasa kurang, mudah mengeluh, jauh dari ketenangan jiwa, serta terancam azab Allah Swt.",
        "B": "nikmat yang dimilikinya akan dilipatgandakan secara otomatis oleh Allah Swt.",
        "C": "kehidupannya menjadi lebih damai karena tidak terikat aturan agama",
        "D": "mendapatkan penghormatan tinggi dari seluruh masyarakat sekitar",
        "E": "terhindar dari segala bentuk ujian dan kesulitan hidup di dunia"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-20",
      "no": 20,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seseorang yang terbiasa mengendalikan lisannya dari ucapan dusta, ghibah, dan adu domba akan merasakan dampak positif dalam kehidupan bermasyarakat. Analisis manfaat utama menjaga lisan berdasarkan ajaran Islam adalah ....",
      "options": {
        "A": "mengurangi jumlah teman karena dianggap terlalu pendiam dan kaku",
        "B": "terhindar dari permusuhan, terjaganya persaudaraan, serta selamat dari dosa jariyah ucapan buruk",
        "C": "membuat orang lain segan untuk meminta bantuan ketika mengalami kesusahan",
        "D": "menghilangkan kewajiban untuk mengingatkan teman yang berbuat salah",
        "E": "menjadikan seseorang selalu menang dalam setiap perdebatan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-21",
      "no": 21,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam sebuah hadis sahih disebutkan bahwa barang siapa menutupi aib seorang muslim di dunia, maka Allah Swt. akan menutupi aibnya di dunia dan di akhirat. Makna mendalam dari perintah menutup aib orang lain tersebut adalah ....",
      "options": {
        "A": "membiarkan kejahatan terus berlangsung tanpa memberikan nasihat sama sekali",
        "B": "menjaga kehormatan dan martabat sesama manusia dengan tidak menyebarluaskan kesalahan masa lalunya yang telah ia sesali",
        "C": "melindungi pelaku kriminal agar lolos dari proses hukum yang berlaku",
        "D": "menyembunyikan kebenaran saat diminta menjadi saksi resmi di pengadilan",
        "E": "bersikap acuh tak acuh terhadap perilaku menyimpang di lingkungan sekitar"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-22",
      "no": 22,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Ungkapan bijak menyatakan bahwa \"luka akibat pedang mudah disembuhkan, tetapi luka akibat tajamnya lisan membekas dalam di hati\". Makna hakiki dari menjaga lisan dalam perspektif akhlak Islam adalah ....",
      "options": {
        "A": "membatasi waktu berbicara maksimal sepuluh menit setiap hari",
        "B": "mempertimbangkan dampak baik dan buruk setiap kata sebelum diucapkan agar tidak melukai perasaan dan martabat orang lain",
        "C": "hanya berbicara menggunakan bahasa resmi dalam situasi formal saja",
        "D": "menghindari komunikasi langsung dan menggantinya dengan pesan tertulis",
        "E": "menyetujui semua perkataan orang lain meskipun bertentangan dengan kebenaran"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-23",
      "no": 23,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Cabang-cabang iman (Syu'abul Iman) menuntun setiap muslim untuk menampilkan akhlak mulia seperti jujur, menepati janji, dan menjaga kedamaian. Hal ini selaras dengan hakikat ajaran agama Islam yang secara bahasa dan makna berarti ....",
      "options": {
        "A": "paksaan dan kekuasaan mutlak atas kelompok lain",
        "B": "ketundukan dan kepatuhan kepada Allah Swt. yang melahirkan keselamatan serta kedamaian bagi seluruh alam",
        "C": "kebebasan mutlak tanpa aturan hukum dan norma sosial",
        "D": "ritual ibadah individual yang terpisah dari kehidupan bermasyarakat",
        "E": "persaingan antargolongan untuk meraih kekayaan duniawi"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-24",
      "no": 24,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Ketika terjadi kesalahpahaman antarkelas di sekolah, Arif memilih menyampaikan informasi yang menyejukkan dan menahan diri dari menyebarkan rumor yang belum pasti. Maslahat (kebaikan) memelihara lisan pada situasi tersebut adalah ....",
      "options": {
        "A": "memperkeruh suasana sehingga konflik cepat membesar",
        "B": "meredam potensi perpecahan dan menjaga stabilitas keamanan serta ukhuwah di lingkungan sekolah",
        "C": "menunjukkan bahwa dirinya paling berkuasa di antara siswa lainnya",
        "D": "membuat pihak yang berselisih semakin saling mencurigai",
        "E": "menghilangkan hak siswa untuk menyampaikan pendapat secara santun"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-25",
      "no": 25,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam Islam, janji adalah utang yang akan dimintai pertanggungjawaban di hadapan Allah Swt. Apabila seseorang terpaksa berhalangan menepati janji karena uzur syar'i yang tidak terduga (seperti sakit mendadak atau musibah), sikap beriman yang tepat adalah ....",
      "options": {
        "A": "mematikan ponsel dan menghilang tanpa memberikan kabar apa pun",
        "B": "segera menghubungi pihak yang bersangkutan untuk meminta maaf dengan jujur dan menjadwalkan ulang kesepakatan",
        "C": "mencari-cari alasan palsu agar tidak disalahkan oleh orang lain",
        "D": "menganggap janji tersebut batal dengan sendirinya tanpa perlu konfirmasi",
        "E": "menyalahkan keadaan sekitar agar pihak lain merasa bersalah"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-26",
      "no": 26,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Di tengah derasnya arus konten di media sosial, seorang pelajar muslim harus bersikap selektif dalam mengikuti akun dan membagikan informasi. Cara selektif menggunakan media sosial yang mencerminkan cabang iman adalah ....",
      "options": {
        "A": "mengikuti akun-akun yang sering menyebarkan gosip selebritas dan ujaran kebencian",
        "B": "menyaring konten berdasarkan nilai kebenaran, kebermanfaatan, kesantunan, serta menghindari konten yang melanggar syariat",
        "C": "membagikan seluruh unggahan viral tanpa memeriksa tanggal dan sumber beritanya",
        "D": "menghabiskan waktu malam untuk berdebat kasar di kolom komentar media sosial",
        "E": "mengunggah foto dan video yang memamerkan kemewahan secara berlebihan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-27",
      "no": 27,
      "topik": "Cabang-Cabang Iman / Syu'abul Iman",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Rina menemukan dompet berisi uang tunai dan kartu identitas di halaman sekolah, lalu ia segera menyerahkannya kepada guru piket tanpa mengambil sepeser pun. Ketika teman-temannya menanyakan kejadian itu, ia tidak membanggakan dirinya. Tindakan Rina merupakan penerapan cabang iman dalam dimensi ....",
      "options": {
        "A": "keyakinan hati semata tanpa disertai tindakan nyata",
        "B": "perbuatan anggota badan berupa sifat amanah, jujur, dan menjaga kehormatan diri",
        "C": "ucapan lisan berupa zikir dan membaca ayat suci Al-Qur'an",
        "D": "sikap acuh tak acuh terhadap barang milik orang lain",
        "E": "upaya mencari penghargaan dari kepala sekolah"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-28",
      "no": 28,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang remaja mulai sering membolos sekolah, bersikap agresif terhadap guru dan teman, merusak fasilitas umum, serta tidak merasa bersalah ketika melanggar tata tertib. Dalam kajian psikologi dan pendidikan agama, perilaku tersebut merupakan tanda-tanda ....",
      "options": {
        "A": "kreativitas remaja dalam mengekspresikan kebebasan diri",
        "B": "gangguan perilaku dan perbuatan antisosial yang perlu segera mendapatkan pembinaan",
        "C": "kemandirian mental dalam menghadapi tekanan akademik",
        "D": "kecerdasan emosional yang berkembang secara alami",
        "E": "bentuk solidaritas positif antarsesama pelajar"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-29",
      "no": 29,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pengharaman minuman keras (khamr) dalam Al-Qur'an diturunkan secara bertahap hingga turun ayat terakhir yang menegaskan larangan secara mutlak beserta larangan berjudi. Ayat terakhir yang menjelaskan tentang larangan khamr tersebut adalah ....",
      "options": {
        "A": "Q.S. al-Baqarah/2: 219",
        "B": "Q.S. an-Nisa'/4: 43",
        "C": "Q.S. al-Ma'idah/5: 90–91",
        "D": "Q.S. an-Nahl/16: 67",
        "E": "Q.S. al-Isra'/17: 32"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-30",
      "no": 30,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Kasus perkelahian antarpelajar (tawuran) sering kali dipicu oleh masalah sepele seperti saling ejek di media sosial atau fanatisme kelompok yang keliru. Berdasarkan analisis sosial dan psikologis, faktor internal utama yang mendorong pelajar terlibat perkelahian adalah ....",
      "options": {
        "A": "banyaknya kegiatan ekstrakurikuler olahraga dan seni di sekolah",
        "B": "lemahnya kontrol diri, krisis identitas, dan ketidakmampuan mengelola emosi secara sehat",
        "C": "tingginya perhatian dan komunikasi hangat dari orang tua di rumah",
        "D": "ketatnya pengawasan guru dan pembinaan keagamaan di sekolah",
        "E": "kesibukan siswa mengerjakan proyek praktik kejuruan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-31",
      "no": 31,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perkelahian antarpelajar tidak hanya melanggar norma agama, tetapi juga menimbulkan kerugian besar bagi berbagai pihak. Dampak negatif paling fatal yang ditimbulkan dari perkelahian pelajar adalah ....",
      "options": {
        "A": "meningkatnya rasa percaya diri saat berada di tempat umum",
        "B": "hilangnya nyawa atau cacat fisik permanen, rusaknya fasilitas umum, serta terputusnya masa depan pendidikan akibat sanksi hukum",
        "C": "semakin dikenalnya nama sekolah di lingkungan masyarakat luas",
        "D": "terbentuknya mental kepemimpinan yang tangguh dalam organisasi",
        "E": "berkurangnya beban tugas akademik di dalam kelas"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-32",
      "no": 32,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam Islam, larangan mengonsumsi minuman keras (khamr) berlaku secara mutlak baik dalam jumlah banyak maupun sedikit (ma askara katsiruhu faqaliluhu haram). Alasan utama syariat Islam mengharamkan khamr secara tegas adalah ....",
      "options": {
        "A": "karena harganya mahal sehingga dapat mengurangi uang tabungan",
        "B": "karena merusak akal sehat sebagai anugerah tertinggi manusia, memicu kejahatan, serta menghalangi zikir dan salat",
        "C": "karena rasanya pahit dan tidak disukai oleh sebagian masyarakat",
        "D": "karena hanya boleh dikonsumsi pada acara-acara tertentu saja",
        "E": "karena dapat menurunkan berat badan secara drastis"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-33",
      "no": 33,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan pernyataan aktivitas berikut!\n\n(1) Mengikuti lomba karya ilmiah remaja dengan membayar biaya pendaftaran untuk operasional panitia.\n(2) Bermain gim daring dengan menyetorkan sejumlah uang taruhan di mana pemenang mengambil seluruh uang peserta yang kalah.\n(3) Membeli kupon undian berhadiah dengan cara menebak skor pertandingan sepak bola berbayar.\n(4) Menabung secara rutin di koperasi sekolah untuk mendapatkan sisa hasil usaha di akhir tahun.\n\nAktivitas yang mengandung unsur perjudian (maysir) ditunjukkan oleh nomor ....",
      "options": {
        "A": "(1) dan (2)",
        "B": "(1) dan (3)",
        "C": "(2) dan (3)",
        "D": "(2) dan (4)",
        "E": "(3) dan (4)"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-34",
      "no": 34,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Ketika berkumpul di luar jam sekolah, beberapa teman menawarkan minuman beralkohol kepada Andi dengan alasan sekadar mencoba demi solidaritas pertemanan. Penerapan cara menghindari khamr yang paling tepat dilakukan Andi adalah ....",
      "options": {
        "A": "meminumnya sedikit saja agar tidak dianggap sombong oleh teman-temannya",
        "B": "menolak dengan tegas namun santun, segera meninggalkan lokasi tersebut, dan memilih lingkungan pergaulan yang positif",
        "C": "ikut membeli minuman tersebut meskipun tidak ikut meminumnya",
        "D": "menyimpan minuman tersebut di dalam tas untuk dibawa pulang ke rumah",
        "E": "memarahi teman-temannya dengan kata-kata kasar di hadapan orang banyak"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-35",
      "no": 35,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perundungan (bullying) dan perjudian (maysir) sama-sama dilarang keras dalam Islam karena bertentangan dengan tujuan hukum Islam (Maqashid Syariah). Perbandingan yang paling tepat mengenai bahaya keduanya terhadap Maqashid Syariah adalah ....",
      "options": {
        "A": "perundungan merusak jiwa dan kehormatan manusia (hifzhun nafs wal 'irdh), sedangkan perjudian merusak harta dan akal sehat (hifzhul mal wal 'aql)",
        "B": "perundungan hanya merugikan harta benda, sedangkan perjudian melatih kecerdasan berhitung",
        "C": "keduanya hanya berdampak pada aspek kesehatan fisik tanpa memengaruhi kondisi mental",
        "D": "perundungan dilarang bagi orang dewasa, sedangkan perjudian dilarang khusus bagi pelajar",
        "E": "keduanya tidak memiliki kaitan dengan penjagaan agama maupun keturunan"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-36",
      "no": 36,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Kasus perundungan verbal maupun siber di lingkungan sekolah sering kali terus berulang karena korban merasa takut melapor dan teman di sekitarnya memilih diam. Langkah preventif paling efektif untuk memutus rantai perundungan di sekolah adalah ....",
      "options": {
        "A": "membiarkan siswa menyelesaikan masalah perundungan dengan perkelahian fisik",
        "B": "membangun budaya empati, menyediakan sistem pelaporan yang aman dan rahasia, serta menegakkan sanksi edukatif secara konsisten",
        "C": "melarang seluruh siswa berinteraksi di luar jam pelajaran di kelas",
        "D": "menyalahkan korban karena dianggap terlalu lemah menghadapi candaan teman",
        "E": "menghapus kegiatan pembinaan karakter dan bimbingan konseling"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-37",
      "no": 37,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam kajian sosiologi dan psikologi remaja di Indonesia, Sarlito Wirawan Sarwono mendefinisikan kenakalan remaja (pelajar) sebagai ....",
      "options": {
        "A": "kreativitas generasi muda dalam menciptakan budaya baru di masyarakat",
        "B": "semua perilaku yang menyimpang dari norma-norma hukum pidana yang dilakukan oleh remaja dan merugikan dirinya sendiri maupun orang lain",
        "C": "perbedaan pendapat antara pelajar dan orang tua dalam memilih jurusan sekolah",
        "D": "persaingan prestasi akademik yang ketat antarpeserta didik di sekolah",
        "E": "kegiatan organisasi pelajar yang dilakukan di luar jam pelajaran resmi"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-38",
      "no": 38,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Apabila di sekolah ditemukan pelajar yang terindikasi melakukan perilaku menyimpang seperti merokok, membolos, atau terlibat perkelahian awal, cara penanganan yang paling tepat dan edukatif adalah ....",
      "options": {
        "A": "langsung mengeluarkan siswa tersebut dari sekolah tanpa melalui proses pembinaan",
        "B": "melakukan pendekatan persuasif melalui bimbingan konseling, melibatkan orang tua, serta mengarahkan siswa pada kegiatan positif dan pembinaan spiritual",
        "C": "mempermalukan siswa tersebut di depan seluruh peserta upacara bendera",
        "D": "mengabaikan perilaku tersebut dengan harapan akan hilang dengan sendirinya",
        "E": "memberikan hukuman fisik yang berat agar siswa merasa takut kepada guru"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-39",
      "no": 39,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Penyalahgunaan narkoba dan konsumsi minuman keras (khamr) menimbulkan kerusakan menyeluruh bagi pelakunya. Analisis akibat buruk minum khamr bagi kehidupan seorang pelajar adalah ....",
      "options": {
        "A": "meningkatkan daya ingat dan konsentrasi saat mengikuti ujian sekolah",
        "B": "merusak sistem saraf otak, menurunkan kesadaran akal, memicu perilaku kriminal, serta menghancurkan masa depan dan ibadah",
        "C": "mempererat hubungan persaudaraan antaranggota keluarga di rumah",
        "D": "melatih ketahanan tubuh terhadap berbagai penyakit menular",
        "E": "menumbuhkan rasa tanggung jawab dalam menyelesaikan tugas sekolah"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pai-bp-40",
      "no": 40,
      "topik": "Menghindari Perkelahian Pelajar, Perjudian, Khamr, & Narkoba",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Secara bahasa, kata khamr berarti menutup (akal). Pada masa turunnya Al-Qur'an hingga perkembangan ilmu fikih, minuman khamr dibuat melalui proses fermentasi dari bahan-bahan alami tertentu. Jenis buah-buahan utama yang sering dijadikan bahan pembuat khamr dalam literatur fikih Islam adalah ....",
      "options": {
        "A": "bayam dan kangkung",
        "B": "anggur dan kurma (serta kismis atau bahan pangan manis yang difermentasi hingga memabukkan)",
        "C": "jahe dan kunyit segar",
        "D": "mentimun dan selada air",
        "E": "daun teh hijau dan serai"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    }
  ],
  "pendidikan-pancasila": [
    {
      "id": "pp-1",
      "no": 1,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Di sebuah lingkungan perumahan yang majemuk, umat Kristiani sedang melaksanakan ibadah perayaan Natal. Sikap warga yang beragama lain sebagai wujud nyata perilaku toleransi antarumat beragama yang tepat adalah ....",
      "options": {
        "A": "ikut melaksanakan ritual ibadah di dalam gereja sebagai bentuk solidaritas",
        "B": "menjaga ketenangan lingkungan sekitar dan mempersilakan pelaksanaan ibadah berjalan lancar",
        "C": "meminta panitia acara mempercepat waktu ibadah agar tidak mengganggu aktivitas warga",
        "D": "menutup akses jalan umum di sekitar perumahan tanpa koordinasi dengan pengurus RT",
        "E": "mengadakan acara hiburan dengan pengeras suara keras di dekat tempat ibadah"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-2",
      "no": 2,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Kata \"hikmat kebijaksanaan\" dalam Sila Keempat Pancasila mengandung makna mendalam terkait proses pengambilan keputusan musyawarah, yaitu ....",
      "options": {
        "A": "keputusan mutlak berada di tangan pemimpin rapat yang paling senior",
        "B": "pengambilan keputusan didasarkan pada suara terbanyak tanpa perlu diskusi",
        "C": "penggunaan akal sehat yang jernih dan hati nurani luhur demi keadilan bersama",
        "D": "mempertahankan pendapat kelompok sendiri agar diakui oleh peserta musyawarah",
        "E": "menyerahkan seluruh keputusan kepada pihak luar yang tidak terlibat masalah"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-3",
      "no": 3,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Berdasarkan Sila Pertama Pancasila yang dijabarkan dalam Pasal 29 ayat (2) UUD NRI Tahun 1945, negara memberikan jaminan hak kepada setiap warga negara berupa ....",
      "options": {
        "A": "kebebasan untuk tidak mengakui keberadaan Tuhan Yang Maha Esa",
        "B": "hak untuk mendirikan tempat ibadah di tanah milik orang lain tanpa izin",
        "C": "kemerdekaan memeluk agama dan beribadat menurut agama dan kepercayaannya",
        "D": "kebebasan menafsirkan ajaran agama orang lain di ruang publik secara bebas",
        "E": "hak memperoleh bantuan dana rutin dari negara untuk keperluan pribadi"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-4",
      "no": 4,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Saat berselancar di media sosial, seorang pelajar menemukan unggahan provokatif yang menyinggung isu suku dan ras tertentu. Tindakan bijak yang mencerminkan penerapan Pancasila di dunia digital adalah ....",
      "options": {
        "A": "segera membagikan unggahan tersebut ke grup kelas agar teman-teman ikut berkomentar",
        "B": "membalas unggahan dengan kata-kata kasar untuk membela kelompoknya",
        "C": "tidak ikut menyebarkan, melakukan verifikasi kebenaran, dan melaporkan konten jika melanggar",
        "D": "membuat akun anonim baru untuk menyerang pembuat unggahan tersebut",
        "E": "menyimpan tangkapan layar lalu menyebarkannya ke platform media sosial lain"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-5",
      "no": 5,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pancasila disebut sebagai ideologi terbuka. Makna utama dari konsep ideologi terbuka tersebut adalah ....",
      "options": {
        "A": "nilai-nilai dasarnya dapat diganti sewaktu-waktu sesuai kehendak penguasa",
        "B": "mampu menyesuaikan diri dengan perkembangan zaman tanpa mengubah nilai dasarnya",
        "C": "menerima seluruh ideologi asing agar bangsa Indonesia menjadi negara modern",
        "D": "bersifat kaku dan tidak boleh ditafsirkan ulang dalam kehidupan bermasyarakat",
        "E": "hanya berlaku bagi generasi terdahulu yang merumuskan dasar negara"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-6",
      "no": 6,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Terjadi perbedaan pendapat yang tajam antaranggota OSIS mengenai penentuan lokasi kegiatan bakti sosial. Metode penyelesaian konflik yang paling sesuai dengan nilai Sila Keempat Pancasila adalah ....",
      "options": {
        "A": "melakukan musyawarah mufakat dengan kepala dingin dan saling menghargai usulan",
        "B": "membatalkan seluruh program bakti sosial agar tidak terjadi perdebatan",
        "C": "membiarkan ketua OSIS menentukan lokasi secara sepihak tanpa rapat",
        "D": "mengadakan pemungutan suara secara tertutup tanpa mendengarkan alasan usulan",
        "E": "membentuk dua kepanitiaan terpisah agar masing-masing kelompok puas"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-7",
      "no": 7,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Prinsip utama yang terkandung dalam Sila Ketiga Pancasila dalam upaya menjaga keutuhan Negara Kesatuan Republik Indonesia adalah ....",
      "options": {
        "A": "menyeragamkan seluruh budaya daerah menjadi satu budaya nasional tunggal",
        "B": "menempatkan persatuan, kesatuan, serta kepentingan bangsa di atas kepentingan pribadi/golongan",
        "C": "mengutamakan kemajuan daerah yang memiliki sumber daya alam melimpah",
        "D": "membatasi interaksi antarwarga yang berasal dari latar belakang suku berbeda",
        "E": "menghapuskan penggunaan bahasa daerah dalam komunikasi sehari-hari"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-8",
      "no": 8,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Alasan mendasar Pancasila menempatkan hak dan kewajiban warga negara secara seimbang dan selaras adalah ....",
      "options": {
        "A": "kewajiban jauh lebih penting daripada hak sehingga hak boleh diabaikan",
        "B": "hak setiap individu tidak memiliki batas dalam negara demokrasi",
        "C": "pemenuhan hak seseorang berkaitan erat dengan penghormatan hak orang lain dan tanggung jawab sosial",
        "D": "negara hanya berkewajiban melindungi warga negara yang taat membayar pajak",
        "E": "keseimbangan hak dan kewajiban bertujuan mengurangi peran aktif masyarakat"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-9",
      "no": 9,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan pernyataan berikut! (1) Kelima sila Pancasila berdiri sendiri dan terpisah satu sama lain. (2) Sila Pertama menjiwai dan meliputi Sila Kedua, Ketiga, Keempat, dan Kelima. (3) Keadilan sosial tidak memiliki hubungan dengan nilai ketuhanan. (4) Setiap sila dalam Pancasila merupakan satu kesatuan yang bulat dan utuh. Kombinasi pernyataan yang benar mengenai keterkaitan antarsila Pancasila ditunjukkan oleh nomor ....",
      "options": {
        "A": "(1) dan (2)",
        "B": "(1) dan (3)",
        "C": "(2) dan (3)",
        "D": "(2) dan (4)",
        "E": "(3) dan (4)"
      },
      "answer": "D",
      "explanation": "Kunci jawaban resmi: D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-10",
      "no": 10,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Penjabaran makna sila Pancasila yang tepat dan benar dalam kehidupan sehari-hari ditunjukkan oleh pernyataan ....",
      "options": {
        "A": "Sila Kedua mengajarkan sikap cinta tanah air dan rela berkorban untuk negara",
        "B": "Sila Ketiga menuntut setiap warga untuk gemar melakukan kegiatan kemanusiaan",
        "C": "Sila Kelima menghendaki sikap adil terhadap sesama serta menjauhi gaya hidup boros",
        "D": "Sila Keempat menekankan kewajiban menjalankan ibadah sesuai agama masing-masing",
        "E": "Sila Pertama mewajibkan warga untuk mengutamakan musyawarah dalam keluarga"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-11",
      "no": 11,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pernyataan berikut yang paling tepat mencerminkan penerapan nilai Kemanusiaan yang adil dan beradab di lingkungan sekolah adalah ....",
      "options": {
        "A": "mengikuti upacara bendera setiap hari Senin dengan penuh khidmat",
        "B": "tidak melakukan perundungan (bullying) dan menghormati martabat semua teman",
        "C": "berdoa bersama sebelum dan sesudah kegiatan belajar mengajar dimulai",
        "D": "memilih ketua kelas melalui pemungutan suara yang jujur dan terbuka",
        "E": "menabung sebagian uang saku untuk keperluan masa depan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-12",
      "no": 12,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Arus informasi global membawa berbagai budaya asing masuk dengan cepat ke Indonesia. Fungsi utama Pancasila dalam menghadapi pengaruh budaya asing tersebut adalah sebagai ....",
      "options": {
        "A": "penghambat masuknya seluruh ilmu pengetahuan dan teknologi modern",
        "B": "filter atau penyaring agar budaya yang masuk tetap selaras dengan kepribadian bangsa",
        "C": "alat untuk menggantikan budaya daerah dengan budaya populer internasional",
        "D": "pedoman untuk menutup diri dari pergaulan dan kerja sama antarbangsa",
        "E": "ukuran untuk menolak setiap pembaruan yang berasal dari negara lain"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-13",
      "no": 13,
      "topik": "Pancasila dan Ideologi Terbuka",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Alasan utama Pancasila mampu bertahan dan tetap menjadi penuntun arah bangsa Indonesia di tengah derasnya arus globalisasi adalah ....",
      "options": {
        "A": "Pancasila dirumuskan berdasarkan tiruan konstitusi negara-negara maju",
        "B": "nilai-nilai Pancasila digali dari akar budaya dan kepribadian bangsa Indonesia sendiri",
        "C": "Pancasila tidak memiliki nilai dasar yang mengikat warga negaranya",
        "D": "seluruh negara di dunia menjadikan Pancasila sebagai ideologi resmi mereka",
        "E": "Pancasila hanya diterapkan pada saat negara mengalami krisis ekonomi"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-14",
      "no": 14,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Konstitusi Republik Indonesia Serikat (RIS) hanya berlaku kurang lebih selama delapan bulan. Alasan utama singkatnya masa berlakunya konstitusi RIS adalah ....",
      "options": {
        "A": "bentuk negara serikat dianggap tidak sesuai dengan cita-cita proklamasi kemerdekaan",
        "B": "Belanda kembali melancarkan agresi militer ke ibu kota Yogyakarta",
        "C": "Presiden Soekarno menolak menjabat sebagai Presiden Republik Indonesia Serikat",
        "D": "seluruh negara bagian mengalami kebangkrutan ekonomi secara bersamaan",
        "E": "Perserikatan Bangsa-Bangsa meminta Indonesia segera mengubah konstitusinya"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-15",
      "no": 15,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Undang-Undang Dasar Sementara (UUDS) 1950 mulai resmi berlaku di Indonesia pada tanggal ....",
      "options": {
        "A": "18 Agustus 1945",
        "B": "27 Desember 1949",
        "C": "17 Agustus 1950",
        "D": "1 Desember 1956",
        "E": "5 Juli 1959"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-16",
      "no": 16,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Peralihan konstitusi dari UUD 1945 ke Konstitusi RIS pada akhir tahun 1949 membawa perubahan mendasar pada bentuk negara Indonesia, yaitu dari ....",
      "options": {
        "A": "negara kerajaan menjadi negara republik",
        "B": "negara kesatuan menjadi negara serikat (federal)",
        "C": "negara serikat menjadi negara kesatuan",
        "D": "negara demokrasi parlementer menjadi demokrasi terpimpin",
        "E": "negara presidensial menjadi negara monarki konstitusional"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-17",
      "no": 17,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Rentang tanggal resmi pemberlakuan naskah asli UUD 1945 pada periode awal kemerdekaan Indonesia adalah ....",
      "options": {
        "A": "17 Agustus 1945 – 27 Desember 1949",
        "B": "18 Agustus 1945 – 27 Desember 1949",
        "C": "18 Agustus 1945 – 17 Agustus 1950",
        "D": "27 Desember 1949 – 17 Agustus 1950",
        "E": "17 Agustus 1950 – 5 Juli 1959"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-18",
      "no": 18,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Sistematika penulisan UUD 1945 naskah asli sebelum mengalami perubahan (amandemen) terdiri atas ....",
      "options": {
        "A": "Pembukaan dan Pasal-Pasal saja",
        "B": "Mukadimah, Batang Tubuh, dan Lampiran",
        "C": "Pembukaan, Batang Tubuh (16 Bab, 37 Pasal), dan Penjelasan",
        "D": "Pembukaan, Batang Tubuh (21 Bab, 73 Pasal), dan Penjelasan",
        "E": "Preambule, Aturan Peralihan, dan Aturan Tambahan"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-19",
      "no": 19,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam sidang PPKI tanggal 18 Agustus 1945, selain mengesahkan UUD 1945 dan memilih Presiden serta Wakil Presiden, dibentuk pula lembaga kenegaraan awal untuk membantu tugas Presiden, yaitu ....",
      "options": {
        "A": "Majelis Permusyawaratan Rakyat Sementara (MPRS)",
        "B": "Dewan Perwakilan Rakyat Gotong Royong (DPR-GR)",
        "C": "Komite Nasional Indonesia Pusat (KNIP)",
        "D": "Badan Pemeriksa Keuangan (BPK)",
        "E": "Dewan Pertimbangan Agung (DPA)"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-20",
      "no": 20,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Kabinet pertama Republik Indonesia yang dibentuk pada tanggal 2 September 1945 dipimpin langsung oleh Presiden Soekarno dan diisi oleh ....",
      "options": {
        "A": "perwakilan partai-partai politik pemenang pemilihan umum",
        "B": "para tokoh pejuang pergerakan nasional yang ahli di bidangnya",
        "C": "pejabat sipil peninggalan pemerintahan kolonial Hindia Belanda",
        "D": "perwakilan pimpinan tentara sekutu yang berada di Jakarta",
        "E": "utusan dari masing-masing negara bagian di seluruh Nusantara"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-21",
      "no": 21,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Berdasarkan Pasal IV Aturan Peralihan UUD 1945 naskah asli, sebelum MPR, DPR, dan DPA terbentuk, segala kekuasaannya dijalankan oleh Presiden dengan bantuan ....",
      "options": {
        "A": "Mahkamah Agung",
        "B": "Badan Konstituante",
        "C": "Komite Nasional",
        "D": "Dewan Menteri",
        "E": "Panitia Sembilan"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-22",
      "no": 22,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dasar hukum yuridis maupun kesepakatan internasional yang menandai pemberlakuan Konstitusi Republik Indonesia Serikat (RIS) adalah ....",
      "options": {
        "A": "Perjanjian Linggarjati dan Maklumat Wakil Presiden No. X",
        "B": "hasil Konferensi Meja Bundar (KMB) dan Keppres RIS No. 48 Tahun 1950",
        "C": "Perjanjian Renville dan Undang-Undang Federal No. 7 Tahun 1950",
        "D": "Dekrit Presiden 5 Juli 1959 dan Ketetapan MPRS No. XX",
        "E": "Supersemar dan Ketetapan MPRS No. IX Tahun 1966"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-23",
      "no": 23,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan pernyataan berikut mengenai peristiwa tanggal 27 Desember 1949! (1) Belanda mengakui kedaulatan penuh Republik Indonesia Serikat di Den Haag. (2) Indonesia resmi kembali menjadi Negara Kesatuan Republik Indonesia. (3) Terjadi penyerahan kedaulatan dari Republik Indonesia kepada RIS di Yogyakarta. (4) Bentuk negara Indonesia berubah menjadi negara kesatuan dengan sistem presidensial. Kombinasi pernyataan yang tepat mengenai peristiwa tanggal 27 Desember 1949 adalah ....",
      "options": {
        "A": "(1) dan (2)",
        "B": "(1) dan (3)",
        "C": "(2) dan (3)",
        "D": "(2) dan (4)",
        "E": "(3) dan (4)"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-24",
      "no": 24,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dasar hukum federal yang mengesahkan perubahan Konstitusi RIS menjadi Undang-Undang Dasar Sementara (UUDS) Tahun 1950 adalah ....",
      "options": {
        "A": "Undang-Undang Dasar Nomor 1 Tahun 1945",
        "B": "Undang-Undang Federal Nomor 7 Tahun 1950",
        "C": "Keputusan Presiden Nomor 150 Tahun 1959",
        "D": "Maklumat Pemerintah Tanggal 14 November 1945",
        "E": "Ketetapan MPR Nomor III/MPR/2000"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-25",
      "no": 25,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan pernyataan-pernyataan berikut! (1) Pembubaran Badan Konstituante. (2) Pembentukan Kabinet Gotong Royong. (3) Berlakunya kembali UUD 1945 dan tidak berlakunya UUDS 1950. (4) Penetapan Soekarno sebagai presiden seumur hidup. (5) Pembentukan MPRS dan DPAS dalam waktu sesingkat-singkatnya. Kombinasi nomor yang menunjukkan isi utama dari Dekrit Presiden 5 Juli 1959 adalah ....",
      "options": {
        "A": "(1), (2), dan (3)",
        "B": "(1), (3), dan (5)",
        "C": "(2), (3), dan (4)",
        "D": "(2), (4), dan (5)",
        "E": "(3), (4), dan (5)"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-26",
      "no": 26,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pada awal tahun 1950 muncul gelombang tuntutan rakyat di berbagai daerah untuk membubarkan negara bagian. Negara bagian yang mengawali penyerahan mandat dan menggabungkan diri kembali ke NKRI antara lain ....",
      "options": {
        "A": "Negara Indonesia Timur dan Negara Sumatera Timur",
        "B": "Negara Jawa Timur, Negara Pasundan, dan Negara Sumatera Selatan",
        "C": "Negara Kalimantan Barat dan Negara Madura",
        "D": "Negara Borneo Tenggara dan Negara Dayak Besar",
        "E": "Negara Bangka dan Negara Belitung"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-27",
      "no": 27,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Secara hukum ketatanegaraan, konstitusi yang berlaku sejak 17 Agustus 1950 dinamakan Undang-Undang Dasar Sementara (UUDS) 1950 karena ....",
      "options": {
        "A": "naskahnya ditulis tangan dan belum sempat dicetak secara resmi",
        "B": "disusun menunggu terbentuknya Badan Konstituante yang akan membuat UUD tetap",
        "C": "hanya berlaku untuk wilayah Pulau Jawa dan Sumatera saja",
        "D": "masa berlakunya dibatasi oleh PBB maksimal selama lima tahun",
        "E": "belum mendapatkan persetujuan dari Presiden Soekarno"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-28",
      "no": 28,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Faktor politik utama yang melatarbelakangi pengunduran diri Wakil Presiden Mohammad Hatta pada tanggal 1 Desember 1956 adalah ....",
      "options": {
        "A": "keinginan Mohammad Hatta untuk melanjutkan studi di luar negeri",
        "B": "kondisi kesehatan yang tidak memungkinkan lagi menjalankan tugas negara",
        "C": "perbedaan prinsip dan pandangan politik yang tajam dengan Presiden Soekarno terkait arah demokrasi",
        "D": "tuntutan dari partai-partai politik pemenang Pemilihan Umum 1955",
        "E": "berakhirnya masa jabatan wakil presiden sesuai ketentuan UUDS 1950"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-29",
      "no": 29,
      "topik": "Dinamika Konstitusi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Kondisi ketatanegaraan yang secara langsung mendorong Presiden Soekarno mengeluarkan Dekrit Presiden 5 Juli 1959 adalah ....",
      "options": {
        "A": "keberhasilan Badan Konstituante menyusun rancangan UUD yang baru",
        "B": "kegagalan Badan Konstituante mencapai kesepakatan menetapkan UUD baru sehingga menimbulkan krisis politik",
        "C": "desakan pemerintah Belanda agar Indonesia kembali ke bentuk negara serikat",
        "D": "terjadinya kekosongan jabatan presiden akibat pengunduran diri kepala negara",
        "E": "berakhirnya masa jabatan anggota DPR hasil Pemilu 1955"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-30",
      "no": 30,
      "topik": "Amandemen UUD dan Demokrasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Secara kebahasaan dan ilmu hukum tata negara, definisi perubahan undang-undang dasar (amandemen) yang paling tepat adalah ....",
      "options": {
        "A": "mengganti seluruh naskah konstitusi lama dengan konstitusi baru yang sama sekali berbeda",
        "B": "menambah, mengurangi, atau menyempurnakan pasal-pasal konstitusi tanpa mengganti dasar negara dan Pembukaan",
        "C": "membekukan sementara berlakunya undang-undang dasar pada saat negara dalam keadaan darurat",
        "D": "menerjemahkan naskah undang-undang dasar ke dalam bahasa asing untuk kepentingan diplomasi",
        "E": "menghapus seluruh kewenangan lembaga legislatif dan menyerahkannya kepada presiden"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-31",
      "no": 31,
      "topik": "Amandemen UUD dan Demokrasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pasal resmi dalam Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 yang mengatur tentang syarat dan mekanisme perubahan (amandemen) UUD adalah ....",
      "options": {
        "A": "Pasal 1 ayat (2)",
        "B": "Pasal 7A",
        "C": "Pasal 20 ayat (1)",
        "D": "Pasal 28J",
        "E": "Pasal 37"
      },
      "answer": "E",
      "explanation": "Kunci jawaban resmi: E.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-32",
      "no": 32,
      "topik": "Amandemen UUD dan Demokrasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dampak positif nyata yang dirasakan dalam sistem ketatanegaraan Indonesia modern setelah dilakukan amandemen UUD 1945 adalah ....",
      "options": {
        "A": "presiden dapat menjabat tanpa batas waktu selama masih dipercaya MPR",
        "B": "terwujudnya mekanisme saling mengawasi dan mengimbangi (checks and balances) antarlembaga negara",
        "C": "MPR kembali berkedudukan sebagai lembaga tertinggi negara di atas konstitusi",
        "D": "seluruh kepala daerah ditunjuk langsung oleh pemerintah pusat tanpa pemilihan",
        "E": "kekuasaan kehakiman berada di bawah kendali lembaga eksekutif"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-33",
      "no": 33,
      "topik": "Amandemen UUD dan Demokrasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan pernyataan berikut! (1) Kekuasaan Presiden yang terlalu dominan (executive heavy). (2) Adanya pasal-pasal dalam UUD 1945 yang bersifat multitafsir. (3) Keinginan mengubah bentuk negara kesatuan menjadi negara federal. (4) Belum adanya pengaturan tegas mengenai pembatasan masa jabatan Presiden. Kombinasi angka yang menunjukkan latar belakang utama perlunya reformasi dan amandemen UUD 1945 adalah ....",
      "options": {
        "A": "(1), (2), dan (3)",
        "B": "(1), (2), dan (4)",
        "C": "(1), (3), dan (4)",
        "D": "(2), (3), dan (4)",
        "E": "(1), (2), (3), dan (4)"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-34",
      "no": 34,
      "topik": "Amandemen UUD dan Demokrasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan pernyataan berikut terkait mekanisme perubahan UUD 1945 berdasarkan Pasal 37! (1) Usul perubahan pasal-pasal UUD diajukan oleh sekurang-kurangnya 1/3 dari jumlah anggota MPR. (2) Sidang MPR untuk mengubah pasal UUD dihadiri oleh sekurang-kurangnya 1/2 dari jumlah anggota MPR. (3) Sidang MPR untuk mengubah pasal UUD dihadiri oleh sekurang-kurangnya 2/3 dari jumlah anggota MPR. (4) Putusan mengubah pasal UUD disetujui oleh sekurang-kurangnya 50% ditambah satu anggota dari seluruh anggota MPR. Kombinasi angka prosedur yang benar berdasarkan Pasal 37 UUD NRI Tahun 1945 adalah ....",
      "options": {
        "A": "(1), (2), dan (4)",
        "B": "(1), (3), dan (4)",
        "C": "(1) dan (2) saja",
        "D": "(2) dan (4) saja",
        "E": "(3) dan (4) saja"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-35",
      "no": 35,
      "topik": "Amandemen UUD dan Demokrasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perubahan (amandemen) UUD NRI Tahun 1945 telah dilaksanakan sebanyak empat kali secara bertahap. Urutan tahun pelaksanaan amandemen tersebut yang tepat adalah ....",
      "options": {
        "A": "1998, 1999, 2000, dan 2001",
        "B": "1999, 2000, 2001, dan 2002",
        "C": "1999, 2001, 2002, dan 2003",
        "D": "2000, 2001, 2002, dan 2004",
        "E": "1998, 2000, 2002, dan 2004"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-36",
      "no": 36,
      "topik": "Amandemen UUD dan Demokrasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Salah satu hasil nyata yang sangat penting dari pelaksanaan amandemen kedua UUD 1945 pada tahun 2000 adalah ....",
      "options": {
        "A": "pembentukan Mahkamah Konstitusi dan Komisi Yudisial",
        "B": "pembatasan masa jabatan Presiden maksimal dua periode",
        "C": "penambahan bab khusus mengenai Hak Asasi Manusia (Bab XA) dan pengaturan Otonomi Daerah",
        "D": "penghapusan Dewan Pertimbangan Agung (DPA)",
        "E": "pengaturan pemilihan Presiden dan Wakil Presiden secara langsung oleh rakyat"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-37",
      "no": 37,
      "topik": "Amandemen UUD dan Demokrasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Keputusan penting yang lahir dari pelaksanaan amandemen ketiga UUD 1945 pada tahun 2001 di bidang kelembagaan negara adalah ....",
      "options": {
        "A": "pembentukan Dewan Perwakilan Daerah (DPD), Mahkamah Konstitusi (MK), dan Komisi Yudisial (KY)",
        "B": "penetapan anggaran pendidikan minimal 20% dari APBN dan APBD",
        "C": "pengesahan bendera, bahasa, lambang negara, serta lagu kebangsaan",
        "D": "penambahan aturan mengenai perekonomian nasional dan kesejahteraan sosial",
        "E": "perubahan susunan keanggotaan Badan Pemeriksa Keuangan"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-38",
      "no": 38,
      "topik": "Amandemen UUD dan Demokrasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Berdasarkan Pasal 20 dan Pasal 21 UUD NRI Tahun 1945, tugas dan wewenang utama Dewan Perwakilan Rakyat (DPR) dalam menjalankan fungsi legislasi adalah ....",
      "options": {
        "A": "menguji undang-undang terhadap Undang-Undang Dasar",
        "B": "membentuk undang-undang dan membahas RUU bersama Presiden untuk mendapat persetujuan bersama",
        "C": "menetapkan peraturan pemerintah pengganti undang-undang secara sepihak",
        "D": "mengangkat dan memberhentikan menteri-menteri negara",
        "E": "memutus sengketa kewenangan antarlembaga negara"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-39",
      "no": 39,
      "topik": "Amandemen UUD dan Demokrasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam rapat kelas untuk menentukan ketua panitia pentas seni, usulan yang diajukan oleh Raka tidak terpilih sebagai keputusan akhir. Sikap dan tindakan Raka yang paling mencerminkan etika perilaku demokratis adalah ....",
      "options": {
        "A": "meninggalkan ruang rapat sebelum musyawarah selesai dilaksanakan",
        "B": "menerima hasil keputusan rapat dengan lapang dada dan ikut menyukseskan kegiatan",
        "C": "memengaruhi teman-teman sekelas agar tidak membantu ketua panitia terpilih",
        "D": "menolak melaksanakan tugas yang diberikan oleh panitia karena merasa kecewa",
        "E": "meminta rapat diulang kembali sampai usulannya disetujui oleh semua peserta"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pp-40",
      "no": 40,
      "topik": "Amandemen UUD dan Demokrasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Makna hakikat dari perilaku atau sikap demokratis dalam kehidupan bermasyarakat adalah ....",
      "options": {
        "A": "kebebasan mutlak bagi setiap individu untuk bertindak tanpa terikat aturan hukum",
        "B": "sikap menjunjung tinggi persamaan hak, menghargai perbedaan pendapat, dan mengutamakan kepentingan bersama",
        "C": "kewajiban kelompok minoritas untuk selalu mengikuti kehendak kelompok mayoritas dalam segala hal",
        "D": "upaya memenangkan pendapat sendiri dalam setiap forum diskusi warga",
        "E": "penyerahan seluruh urusan kemasyarakatan kepada pengurus lingkungan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    }
  ],
  "bahasa-indonesia": [
    {
      "id": "bi-1",
      "no": 1,
      "topik": "Teks Argumentasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan teks argumentasi berikut!Pemanfaatan kecerdasan artifisial dalam pembelajaran vokasi bukan dimaksudkan untuk menggantikan peran guru, melainkan memperkuat personalisasi latihan praktik siswa. Melalui simulasi digital berbasis data, peserta didik dapat mengulang prosedur kerja berisiko tinggi secara aman sebelum terjun ke bengkel industri sesungguhnya.Rincian informasi penting yang menjadi fondasi argumen penulis pada kutipan tersebut adalah ...",
      "options": {
        "A": "kecerdasan artifisial akan menghapus kebutuhan tenaga pengajar di sekolah kejuruan",
        "B": "simulasi digital memungkinkan siswa berlatih prosedur berisiko secara aman sebelum praktik nyata",
        "C": "bengkel industri tidak lagi menerima siswa lulusan sekolah menengah kejuruan",
        "D": "pembelajaran vokasi hanya dapat dilakukan secara daring tanpa alat praktik",
        "E": "guru kejuruan menolak penggunaan perangkat lunak simulasi di ruang kelas"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-2",
      "no": 2,
      "topik": "Teks Argumentasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah paragraf argumentasi berikut!Transformasi digital menuntut perubahan mendasar pada kurikulum pendidikan menengah. Materi hafalan yang mudah dicari melalui mesin pencari perlu dikurangi porsinya dan diganti dengan penguatan literasi data serta berpikir kritis. Tanpa pembaruan orientasi belajar tersebut, lulusan sekolah akan kesulitan beradaptasi dengan jenis pekerjaan baru yang menuntut kemampuan analisis tingkat tinggi.Gagasan pokok paragraf argumentasi tersebut adalah ...",
      "options": {
        "A": "mesin pencari mempermudah siswa menghafal seluruh materi pelajaran",
        "B": "lulusan sekolah menengah tidak berminat bekerja di sektor digital",
        "C": "transformasi digital menuntut pembaruan kurikulum menuju penguatan literasi data dan berpikir kritis",
        "D": "materi hafalan merupakan satu-satunya bekal utama menghadapi dunia kerja",
        "E": "pekerjaan masa depan tidak memerlukan kemampuan analisis tingkat tinggi"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-3",
      "no": 3,
      "topik": "Teks Argumentasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan teks argumentasi berikut!Pengelolaan sampah plastik di kawasan pesisir tidak cukup hanya mengandalkan kegiatan bersih pantai sesekali. Diperlukan pembatasan penggunaan kemasan sekali pakai dari hulu serta penyediaan bank sampah terpadu di setiap desa pesisir agar limbah plastik memiliki nilai ekonomi dan tidak bermuara ke laut.Pernyataan yang paling melenceng dari isi kutipan teks argumentasi tersebut adalah ...",
      "options": {
        "A": "kegiatan bersih pantai sesekali belum cukup menyelesaikan persoalan sampah pesisir",
        "B": "pembatasan kemasan sekali pakai dari hulu diperlukan untuk menekan timbulan sampah",
        "C": "bank sampah terpadu dapat memberikan nilai ekonomi pada limbah plastik masyarakat",
        "D": "kegiatan bersih pantai secara insidental sudah sepenuhnya mengatasi pencemaran laut",
        "E": "pengelolaan sampah pesisir memerlukan keterlibatan sistem di tingkat desa"
      },
      "answer": "D",
      "explanation": "Kunci jawaban resmi: D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-4",
      "no": 4,
      "topik": "Teks Argumentasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan teks argumentasi berikut!Penerapan transportasi publik berbasis listrik di kota besar terbukti efektif menekan emisi karbon perkotaan. Berdasarkan laporan Dinas Lingkungan Hidup tahun 2025, pengoperasian 200 unit bus listrik berhasil menurunkan emisi gas buang hingga 18.000 ton per tahun serta menghemat biaya operasional bahan bakar sebesar 35 persen dibandingkan bus konvensional.Penilaian yang tepat terhadap dukungan fakta dalam argumen penulis adalah ...",
      "options": {
        "A": "argumen penulis tidak memiliki dasar karena hanya berisi angan-angan pribadi",
        "B": "pendapat penulis sudah didukung secara proporsional oleh data kuantitatif dan laporan resmi",
        "C": "data yang disajikan bertentangan dengan pernyataan awal mengenai emisi karbon",
        "D": "penulis gagal menyebutkan perbandingan antara bus listrik dan bus konvensional",
        "E": "fakta yang dicantumkan tidak memiliki hubungan dengan sektor transportasi"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-5",
      "no": 5,
      "topik": "Teks Argumentasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah teks argumentasi berikut!Ketahanan pangan nasional sangat bergantung pada regenerasi petani muda. Saat ini, mayoritas petani berusia di atas 50 tahun sehingga produktivitas lahan terancam menurun dalam satu dekade mendatang. Oleh karena itu, modernisasi alat pertanian dan jaminan kepastian harga panen mutlak diperlukan agar generasi muda tertarik menekuni sektor agribisnis.Simpulan logis yang mencakup inti seluruh argumen teks tersebut adalah ...",
      "options": {
        "A": "petani berusia lanjut harus segera berhenti mengelola lahan pertanian",
        "B": "regenerasi petani muda melalui modernisasi dan kepastian harga panen sangat penting demi ketahanan pangan",
        "C": "sektor agribisnis tidak membutuhkan dukungan teknologi alat pertanian modern",
        "D": "produktivitas lahan pertanian nasional akan meningkat dengan sendirinya tanpa petani muda",
        "E": "harga panen merupakan satu-satunya faktor penyebab menurunnya luas lahan pertanian"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-6",
      "no": 6,
      "topik": "Teks Argumentasi",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan kalimat-kalimat berikut! (1) Kementerian Pendidikan mencatat peningkatan jumlah sekolah kejuruan pusat keunggulan sebesar 15 persen pada tahun 2025. (2) Menurut pengamat industri, kolaborasi magang selama satu tahun penuh akan jauh lebih efektif membentuk etos kerja siswa. (3) Pelaksanaan uji kompetensi keahlian nasional diselenggarakan serentak pada bulan Maret. (4) Pemerintah daerah sebaiknya memberikan insentif pajak bagi perusahaan yang menampung siswa praktik kerja lapangan. Kalimat yang merupakan fakta ditunjukkan oleh nomor ...",
      "options": {
        "A": "(1) dan (2)",
        "B": "(1) dan (3)",
        "C": "(2) dan (3)",
        "D": "(2) dan (4)",
        "E": "(3) dan (4)"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-7",
      "no": 7,
      "topik": "Teks Persuasi dan Poster",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah paragraf persuasi berikut!(1) Pencemaran udara di kawasan perkotaan semakin memprihatinkan akibat tingginya emisi kendaraan bermotor. (2) Asap knalpot mengandung zat berbahaya yang dapat memicu gangguan saluran pernapasan akut. (3) Oleh sebab itu, marilah kita mulai beralih menggunakan transportasi umum atau bersepeda untuk jarak dekat. (4) Langkah sederhana ini tidak hanya menyehatkan tubuh, tetapi juga menjaga langit kota tetap biru.Kalimat yang mengandung unsur ajakan atau bujukan secara eksplisit terdapat pada nomor ...",
      "options": {
        "A": "(1)",
        "B": "(2)",
        "C": "(3)",
        "D": "(4)",
        "E": "(1) dan (2)"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-8",
      "no": 8,
      "topik": "Teks Persuasi dan Poster",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan ilustrasi tujuan pembuatan poster berikut! (1) Mengajak masyarakat memilah sampah organik dan anorganik dari rumah. (2) Menawarkan promo potongan harga pembelian laptop khusus pelajar menjelang tahun ajaran baru. (3) Mengimbau pengendara mematuhi batas kecepatan di zona selamat sekolah. (4) Mempromosikan paket kursus desain grafis bersertifikat dengan biaya terjangkau. Pengelompokan jenis poster yang tepat berdasarkan ilustrasi tersebut adalah ...",
      "options": {
        "A": "Poster Niaga: (1) dan (2); Poster Layanan Masyarakat: (3) dan (4)",
        "B": "Poster Niaga: (2) dan (4); Poster Layanan Masyarakat: (1) dan (3)",
        "C": "Poster Niaga: (1) dan (3); Poster Layanan Masyarakat: (2) dan (4)",
        "D": "Poster Niaga: (2) dan (3); Poster Layanan Masyarakat: (1) dan (4)",
        "E": "Poster Niaga: (3) dan (4); Poster Layanan Masyarakat: (1) dan (2)"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-9",
      "no": 9,
      "topik": "Teks Persuasi dan Poster",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Kalimat slogan berikut yang paling memenuhi kriteria persuasi yang persuasif, santun, dan logis untuk kampanye literasi digital di sekolah adalah ...",
      "options": {
        "A": "Jangan bodoh membaca berita bohong, segera hapus akun media sosialmu sekarang juga!",
        "B": "Saring sebelum berbagi; mari wujudkan ruang digital yang sehat dengan memeriksa kebenaran informasi.",
        "C": "Siapa pun yang menyebarkan tautan tanpa izin pasti akan dikeluarkan dari sekolah hari ini!",
        "D": "Bacalah semua berita di internet karena setiap tulisan daring pasti mengandung kebenaran mutlak.",
        "E": "Tinggalkan gawai selamanya agar terhindar dari pengaruh buruk perkembangan teknologi informasi."
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-10",
      "no": 10,
      "topik": "Teks Persuasi dan Poster",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan teks persuasi berikut!Banyak perangkat elektronik di rumah tetap mengonsumsi daya listrik meskipun dalam mode siaga (standby). Mencabut steker pengisi daya dan mematikan sakelar televisi setelah selesai digunakan adalah kebiasaan kecil yang berdampak besar. Yuk, biasakan memutus aliran listrik peralatan yang tidak terpakai sebelum beristirahat malam!Alasan logis yang mendasari ajakan dalam kutipan teks tersebut adalah ...",
      "options": {
        "A": "perangkat elektronik akan langsung rusak apabila steker tetap terpasang",
        "B": "peralatan dalam mode siaga tetap menyerap daya listrik sehingga pemutusan aliran dapat menghemat energi",
        "C": "aliran listrik rumah tangga hanya tersedia pada siang hari",
        "D": "mematikan televisi di malam hari bertujuan menghindari kerusakan layar",
        "E": "penggunaan sakelar listrik dilarang pada saat penghuni rumah tertidur"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-11",
      "no": 11,
      "topik": "Teks Berita",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah paragraf berita berikut!Sejumlah produsen otomotif global mulai membangun pabrik perakitan baterai kendaraan listrik di Indonesia. Langkah strategis ini ditempuh untuk memangkas biaya logistik rantai pasok karena Indonesia memiliki cadangan bijih nikel sebagai bahan baku utama katoda baterai dalam jumlah melimpah.Alasan teknis dan ekonomi di balik langkah strategis industri otomotif tersebut adalah ...",
      "options": {
        "A": "menghindari kewajiban ekspor kendaraan listrik ke pasar internasional",
        "B": "memangkas biaya logistik dengan mendekatkan pabrik ke sumber bahan baku nikel yang melimpah",
        "C": "menggantikan seluruh tenaga kerja pabrik dengan sistem perakitan manual",
        "D": "menghentikan produksi kendaraan bermotor di negara asal perusahaan",
        "E": "memanfaatkan lahan pertanian produktif sebagai kawasan pergudangan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-12",
      "no": 12,
      "topik": "Teks Berita",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan teks berita berikut!Kapasitas produksi pabrik mobil listrik nasional di kawasan industri Jawa Barat ditargetkan mencapai 150.000 unit per tahun mulai semester kedua tahun ini. Perluasan lini perakitan otomatis tersebut diharapkan mampu memenuhi kebutuhan pasar domestik sekaligus menjadikan Indonesia sebagai basis ekspor kendaraan listrik di kawasan Asia Tenggara.Ide pokok kutipan teks berita tersebut adalah ....",
      "options": {
        "A": "penurunan permintaan mobil listrik di kawasan Asia Tenggara",
        "B": "target kapasitas produksi pabrik mobil listrik nasional untuk memenuhi pasar domestik dan ekspor",
        "C": "penutupan lini perakitan kendaraan di kawasan industri Jawa Barat",
        "D": "kendala distribusi komponen baterai menuju pelabuhan ekspor",
        "E": "kenaikan harga jual kendaraan listrik pada semester kedua tahun ini"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-13",
      "no": 13,
      "topik": "Teks Berita",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan teks berita berikut!Stasiun Pengisian Kendaraan Listrik Umum (SPKLU) berteknologi pengisian ultra-cepat (ultra-fast charging) kini mulai dioperasikan di seluruh ruas jalan tol Trans-Jawa. Melalui sistem pemindai kode QR pada aplikasi terintegrasi, pengguna cukup memindai kode di mesin pengisi daya, memilih kapasitas daya yang diinginkan, dan baterai kendaraan dapat terisi dari 20 persen hingga 80 persen hanya dalam waktu 25 menit.Evaluasi mekanisme pengisian daya yang tepat berdasarkan teks berita tersebut adalah ...",
      "options": {
        "A": "pengisian baterai dari 20 persen hingga 80 persen memerlukan waktu lebih dari dua jam",
        "B": "proses aktivasi pengisian dilakukan secara digital melalui pemindaian kode QR pada aplikasi",
        "C": "fasilitas pengisian ultra-cepat hanya tersedia di kawasan perkantoran pusat kota",
        "D": "pengguna harus mendaftar secara manual ke petugas loket sebelum menyambungkan kabel daya",
        "E": "pengisian daya hanya dapat dilakukan apabila kapasitas baterai sudah benar-benar nol persen"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-14",
      "no": 14,
      "topik": "Teks Berita",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Berdasarkan teks berita pada soal nomor 13, pernyataan berikut yang merupakan kekeliruan informasi karena tidak sesuai dengan isi berita adalah ...",
      "options": {
        "A": "SPKLU berteknologi pengisian ultra-cepat telah beroperasi di ruas jalan tol Trans-Jawa",
        "B": "pengguna memilih kapasitas daya melalui aplikasi terintegrasi setelah memindai kode QR",
        "C": "waktu pengisian baterai dari 20 persen ke 80 persen memakan waktu sekitar 25 menit",
        "D": "pengisian baterai hingga penuh 100 persen dijamin selesai dalam waktu 5 menit",
        "E": "layanan SPKLU tersebut memanfaatkan teknologi pengisian ultra-cepat"
      },
      "answer": "D",
      "explanation": "Kunci jawaban resmi: D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-15",
      "no": 15,
      "topik": "Teks Berita",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan teks berita rumpang berikut!Pemerintah daerah terus mempercepat [...] infrastruktur transportasi ramah lingkungan guna menekan tingkat polusi udara di kawasan perkotaan.Kata baku yang paling tepat untuk melengkapi bagian rumpang tersebut adalah ...",
      "options": {
        "A": "pembangunan",
        "B": "dibangunkan",
        "C": "terbangunnya",
        "D": "bangunan",
        "E": "membanguni"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-16",
      "no": 16,
      "topik": "Teks Berita",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah paragraf berita berikut!Hujan deras yang mengguyur wilayah hulu selama empat jam mengakibatkan debit air Sungai Bodri meningkat tajam. [...]. Akibatnya, ratusan rumah warga di tiga desa sekitar bantaran sungai terendam banjir setinggi setengah meter.Kalimat yang paling runtut untuk melengkapi bagian rumpang paragraf tersebut adalah ...",
      "options": {
        "A": "Warga sekitar sudah menyiapkan perahu karet sejak dua pekan sebelumnya.",
        "B": "Peningkatan debit air tersebut membuat tanggul penahan di titik hilir tidak mampu menampung luapan air.",
        "C": "Pemerintah pusat berencana membangun bendungan baru pada tahun anggaran depan.",
        "D": "Cuaca cerah diperkirakan akan berlangsung sepanjang pekan ini di wilayah pesisir.",
        "E": "Para petani menyambut gembira datangnya musim penghujan untuk mengairi sawah."
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-17",
      "no": 17,
      "topik": "Teks Berita",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan kalimat-kalimat acak berikut! (1) Petugas pemadam kebakaran yang tiba sepuluh menit kemudian langsung melokalisasi titik api. (2) Kebakaran melanda sebuah gudang penyimpanan bahan baku plastik di kawasan industri pada Selasa dini hari. (3) Berkat kesigapan petugas, kobaran api berhasil dipadamkan sepenuhnya pukul 03.30 WIB tanpa menimbulkan korban jiwa. (4) Kepulan asap hitam pertama kali terlihat oleh petugas keamanan yang sedang berpatroli keliling. Urutan kalimat acak tersebut agar menjadi paragraf berita yang padu adalah ...",
      "options": {
        "A": "(2) – (4) – (1) – (3)",
        "B": "(2) – (1) – (4) – (3)",
        "C": "(4) – (2) – (3) – (1)",
        "D": "(1) – (2) – (4) – (3)",
        "E": "(3) – (2) – (4) – (1)"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-18",
      "no": 18,
      "topik": "Teks Berita",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan potongan informasi berita yang diacak berikut! (1) Penyebab pasti korsleting masih dalam penyelidikan tim laboratorium forensik kepolisian. (2) Tiga unit mobil pemadam kebakaran diterjunkan ke lokasi untuk menjinakkan si jago merah. (3) Sebuah bengkel otomotif di Jalan Pemuda mengalami kebakaran pada Rabu (18/11) pukul 22.00 WIB. (4) Tidak ada korban jiwa dalam insiden tersebut, namun kerugian materiil ditaksir mencapai ratusan juta rupiah. Urutan susunan berita dengan pola piramida terbalik (ADIKSIMBA) yang paling tepat adalah ...",
      "options": {
        "A": "(3) – (2) – (4) – (1)",
        "B": "(1) – (2) – (3) – (4)",
        "C": "(2) – (3) – (1) – (4)",
        "D": "(4) – (3) – (2) – (1)",
        "E": "(3) – (1) – (2) – (4)"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-19",
      "no": 19,
      "topik": "Teks Berita",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan kerangka paragraf berita yang diacak berikut! (1) Selain pameran inovasi, kegiatan tersebut juga diisi dengan lokakarya penyusunan proposal bisnis bagi pelajar. (2) Sebanyak 45 tim pelajar SMK se-Jawa Tengah mengikuti ajang pameran teknologi terapan di Semarang, Kamis (12/11). (3) Ketua panitia berharap ajang tahunan ini mampu menjembatani karya siswa dengan kebutuhan industri manufaktur. (4) Berbagai prototipe alat otomasi pertanian dan penghemat energi ditampilkan dalam stan pameran. Susunan paragraf berita yang runtut secara keseluruhan adalah ...",
      "options": {
        "A": "(2) – (4) – (1) – (3)",
        "B": "(2) – (1) – (3) – (4)",
        "C": "(4) – (2) – (1) – (3)",
        "D": "(1) – (2) – (4) – (3)",
        "E": "(3) – (2) – (4) – (1)"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-20",
      "no": 20,
      "topik": "Teks Berita",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan berita berikut!Gerakan penanaman 10.000 bibit mangrove di pesisir utara Kabupaten Kendal melibatkan ratusan pelajar, nelayan, dan komunitas pecinta alam. Kegiatan ini dilakukan untuk menahan laju abrasi pantai sekaligus memulihkan ekosistem kepiting bakau yang menjadi sumber penghidupan warga pesisir.Inti sari atau pesan penting dari kutipan berita tersebut adalah ...",
      "options": {
        "A": "abrasi pantai utara tidak dapat dicegah dengan penanaman pohon bakau",
        "B": "kolaborasi penanaman mangrove bertujuan mencegah abrasi dan memulihkan ekonomi warga pesisir",
        "C": "nelayan pesisir beralih profesi menjadi pengurus komunitas pecinta alam",
        "D": "pelajar diwajibkan membudidayakan kepiting bakau di lingkungan sekolah",
        "E": "kawasan pesisir utara akan diubah seluruhnya menjadi kawasan industri berat"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-21",
      "no": 21,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen sejarah berikut!Meski perbekalan di pos gerilya menipis, Sersan Darma tetap membagi dua bagian ransum terakhirnya kepada seorang prajurit muda yang menggigil demam. \"Makanlah, Dik. Perjalanan menembus hutan menuju markas masih jauh, tenagamu lebih dibutuhkan untuk menyampaikan sandi ini,\" ujarnya tenang sambil menyelimutkan kain sarungnya.Nilai moral dan sosial utama yang terkandung dalam kutipan cerpen tersebut adalah ...",
      "options": {
        "A": "keinginan untuk mendapatkan pujian dari pimpinan pasukan",
        "B": "sikap rela berkorban, kepedulian, dan mendahulukan keselamatan sesama di tengah kesulitan",
        "C": "kepatuhan tanpa syarat terhadap peraturan administrasi militer",
        "D": "kecerdikan mencari jalan pintas agar terhindar dari tugas pengamanan",
        "E": "ketakutan menghadapi perjalanan malam di tengah hutan belantara"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-22",
      "no": 22,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen berlatar sejarah perjuangan berikut!November 1945 di sudut kota Surabaya. Asap mesiu masih menggantung rendah di atas puing-puing bangunan bekas kantor pos. Di balik tumpukan karung pasir, para pemuda bersenjatakan bambu runcing dan senapan rampasan bersiaga penuh, menanti deru kendaraan lapis baja sekutu yang mulai mendekat dari arah pelabuhan.Latar sejarah dan suasana yang tergambar dalam kutipan tersebut adalah ...",
      "options": {
        "A": "masa penjajahan Belanda abad ke-18 dengan suasana damai dan tenang",
        "B": "pertempuran Surabaya November 1945 dengan suasana mencekam dan penuh kewaspadaan",
        "C": "masa pembangunan pascakemerdekaan tahun 1970-an dengan suasana meriah",
        "D": "peristiwa Sumpah Pemuda tahun 1928 dengan suasana penuh kegembiraan",
        "E": "masa pendudukan Jepang tahun 1942 dengan suasana panik di pelabuhan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-23",
      "no": 23,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen sejarah berikut!Raden Mas Panji menolak tawaran jabatan tinggi dari pemerintah kolonial yang disertai tunjangan tanah luas. Dengan suara mantap ia berkata kepada utusan residen, \"Kehormatan saya tidak dapat ditukar dengan kemewahan yang lahir dari penderitaan rakyat kecil di tanah kelahiran saya sendiri.\"Perwatakan tokoh utama (Raden Mas Panji) dalam kutipan tersebut adalah ...",
      "options": {
        "A": "materialistis dan mudah tergiur oleh kekuasaan",
        "B": "teguh pendirian, berintegritas, dan berpihak kepada rakyat kecil",
        "C": "angkuh serta meremehkan setiap tamu yang datang",
        "D": "ragu-ragu dalam mengambil keputusan penting bagi keluarganya",
        "E": "pendendam terhadap seluruh pegawai pemerintahan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-24",
      "no": 24,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen sejarah berikut!Menjelang pembacaan teks Proklamasi Kemerdekaan di Jalan Pegangsaan Timur Nomor 56 Jakarta pada 17 Agustus 1945, Larasati menggenggam erat secarik sapu tangan bordir pemberian ibunya. Air mata haru menetes di pipinya ketika mendengar suara lantang Bung Karno menggema di halaman rumah itu.Unsur imajinatif/fiktif pengarang dalam kutipan cerpen sejarah tersebut ditunjukkan pada bagian ...",
      "options": {
        "A": "lokasi pembacaan proklamasi di Jalan Pegangsaan Timur Nomor 56 Jakarta",
        "B": "tanggal pelaksanaan proklamasi pada 17 Agustus 1945",
        "C": "tokoh Bung Karno sebagai pembaca teks proklamasi kemerdekaan",
        "D": "tokoh rekaan Larasati yang menggenggam sapu tangan bordir sambil meneteskan air mata",
        "E": "peristiwa sejarah proklamasi kemerdekaan bangsa Indonesia"
      },
      "answer": "D",
      "explanation": "Kunci jawaban resmi: D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-25",
      "no": 25,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen sejarah perjuangan berikut! Relevansi nilai dalam kutipan cerita tersebut dengan kehidupan generasi muda masa modern adalah .... Di rumah percetakan bawah tanah itu, para pemuda dari berbagai suku—Jawa, Minang, Ambon, dan Sunda—bekerja bahu-membahu mencetak selebaran perjuangan. Mereka menanggalkan ego kedaerahan demi satu tujuan bersama: kemerdekaan Indonesia yang berdaulat",
      "options": {
        "A": "generasi muda perlu mencetak selebaran kertas secara rahasia di ruang bawah tanah",
        "B": "persatuan dan kolaborasi lintas suku maupun budaya tetap menjadi kunci utama kemajuan bangsa",
        "C": "perbedaan latar belakang daerah sebaiknya dihindari dalam pergaulan sehari-hari",
        "D": "perjuangan membangun bangsa hanya menjadi tanggung jawab kelompok daerah tertentu",
        "E": "kemajuan teknologi membuat semangat gotong royong tidak lagi dibutuhkan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-26",
      "no": 26,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen berlatar sejarah berikut!Sebagai bendahara laskar rakyat, Pak Karto mencatat setiap keping uang sumbangan warga dengan sangat teliti. Meskipun keluarganya sendiri hidup serba kekurangan, tidak sepeser pun dana perjuangan pernah ia gunakan untuk membeli beras bagi anak-anaknya.Nilai moral yang dominan dalam kutipan cerpen tersebut adalah ...",
      "options": {
        "A": "kejujuran dan amanah dalam memegang kepercayaan orang banyak",
        "B": "kedermawanan memberikan seluruh harta pribadi kepada tetangga",
        "C": "keberanian memimpin serangan di garis depan medan pertempuran",
        "D": "kepatuhan menjalankan tradisi upacara adat desa",
        "E": "kesabaran menunggu datangnya bantuan logistik dari pusat"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-27",
      "no": 27,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen sejarah berikut!Ketika tidak sengaja menjatuhkan lampu minyak hingga membakar peta jalur logistik pasukan, Praja segera menghadap komandan dan mengakui kelalaiannya secara terbuka. Ia siap menerima sanksi apa pun tanpa berusaha menyalahkan rekan jaga lainnya.Nilai moral yang terkandung dalam kutipan tersebut adalah ...",
      "options": {
        "A": "sikap sportif dan berani bertanggung jawab atas kesalahan yang diperbuat",
        "B": "kecerdasan menyusun strategi pertahanan di wilayah pegunungan",
        "C": "ketelitian menjaga peralatan penerangan di dalam markas",
        "D": "kesetiaan menemani rekan sejawat dalam situasi berbahaya",
        "E": "keinginan untuk segera dipindahkan ke satuan tugas lain"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-28",
      "no": 28,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen berlatar sejarah berikut!Nyi Ageng berpesan kepada para murid padepokannya sebelum mereka turun gunung, \"Ilmu kanuragan dan kepandaian membaca aksara ini bukanlah untuk menyombongkan diri di hadapan sesama, melainkan untuk membela yang lemah dan menegakkan keadilan.\"Nilai moral yang dominan dalam nasihat tokoh pada kutipan tersebut adalah ....",
      "options": {
        "A": "kerendahan hati dan pemanfaatan ilmu pengetahuan untuk kebaikan serta keadilan",
        "B": "kewajiban menguasai seni bela diri agar disegani penduduk desa",
        "C": "larangan meninggalkan padepokan sebelum menguasai seluruh kitab",
        "D": "pentingnya mencari kedudukan tinggi di lingkungan kerajaan",
        "E": "ketaatan mutlak terhadap aturan jam belajar di padepokan"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-29",
      "no": 29,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan teks cerita sejarah berikut!Seusai serangan fajar mereda, warga kampung segera keluar rumah membawa bakul berisi ubi rebus, air kendi, dan kain perban bersih. Tanpa diminta, para ibu merawat luka para pejuang, sementara para pemuda membantu memperbaiki atap rumah warga yang rusak terkena peluru nyasar.Wujud nilai sosial yang tercermin dari tindakan tokoh-tokoh masyarakat dalam kutipan tersebut adalah ...",
      "options": {
        "A": "persaingan antarwarga untuk mendapatkan bantuan dari pasukan",
        "B": "gotong royong, solidaritas, dan kepedulian sosial antarsesama warga",
        "C": "kepatuhan menjalankan ritual keagamaan sebelum bertempur",
        "D": "penghormatan terhadap garis keturunan bangsawan di kampung",
        "E": "keteguhan mempertahankan harga jual hasil bumi saat masa perang"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-30",
      "no": 30,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen sejarah berikut!Sebelum berangkat ke medan juang, pemuda itu bersimpuh sungkem di hadapan kedua orang tuanya, mencium lutut ibunya memohon doa restu. Ibunya kemudian menyematkan sehelai kain batik lurik di pinggang anaknya sebagai simbol restu dan pengingat jati diri leluhur.Nilai budaya yang melatarbelakangi peristiwa dalam kutipan cerita tersebut adalah ...",
      "options": {
        "A": "tradisi sungkem memohon doa restu orang tua dan filosofi kain batik lurik",
        "B": "kewajiban melaporkan keberangkatan kepada pengurus pemerintahan desa",
        "C": "kebiasaan mengumpulkan bekal makanan sebelum menempuh perjalanan jauh",
        "D": "tata cara penyusunan barisan prajurit sebelum memasuki medan laga",
        "E": "aturan pembagian warisan keluarga pada masa penjajahan"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-31",
      "no": 31,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen sejarah perjuangan berikut!\"Biarlah raga ini terkubur di tanah ini, asalkan sang Merah Putih tetap berkibar bebas di langit Nusantara tanpa bayang-bayang penjajah!\" seru Kapten Wirya sembari terus mempertahankan jembatan penghubung kota dari gempuran pasukan lawan.Nilai semangat kebangsaan (patriotisme) tokoh Kapten Wirya yang tergambar dalam kutipan tersebut adalah ...",
      "options": {
        "A": "keinginan mempertahankan jabatan komandan batalion",
        "B": "kesediaan mengorbankan jiwa dan raga demi kedaulatan serta kemerdekaan tanah air",
        "C": "kebanggaan memiliki senjata yang lebih lengkap dibandingkan lawan",
        "D": "kecintaan terhadap keindahan alam di sekitar jembatan kota",
        "E": "ketaatan menjalankan perintah atasan demi memperoleh penghargaan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-32",
      "no": 32,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen sejarah berikut!Di serambi surau tua menjelang subuh, Kiai Hasan memimpin para santri dan pejuang menengadahkan tangan memanjatkan doa kepada Tuhan Yang Maha Kuasa. \"Ikhtiar lahir telah kita siapkan sekuat tenaga, kini kita pasrahkan hasil akhirnya kepada Sang Pemilik Kehidupan,\" tutur beliau penuh ketenangan.Nilai religius yang terkandung dalam kutipan tersebut adalah ...",
      "options": {
        "A": "mengandalkan kekuatan fisik semata dalam menghadapi rintangan",
        "B": "memadukan ikhtiar maksimal dengan doa serta tawakal (berserah diri) kepada Tuhan",
        "C": "menjadikan surau sebagai tempat penyimpanan logistik perang",
        "D": "menunggu pertolongan datang tanpa melakukan persiapan apa pun",
        "E": "mengajarkan ilmu sejarah kerajaan kepada para santri"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-33",
      "no": 33,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen cerita sejarah berikut!Setiap pagi sebelum fajar menyingsing, Mbok Darmi sudah menyalakan tungku dapurnya. Ia menanak nasi dalam kuali besar, membungkusnya dengan daun pisang, lalu menitipkannya kepada kurir cilik untuk dikirim ke bukit persembunyian para pejuang tanpa pernah mau menerima bayaran sepeser pun.Watak tokoh Mbok Darmi beserta teknik penokohan yang digunakan pengarang dalam kutipan tersebut adalah ...",
      "options": {
        "A": "dermawan dan tulus; digambarkan secara dramatik melalui tindakan tokoh",
        "B": "pemarah dan kikir; digambarkan secara analitik oleh narator",
        "C": "penakut dan tertutup; digambarkan melalui dialog antartokoh",
        "D": "sombong dan ambisius; digambarkan melalui pikiran tokoh lain",
        "E": "ceroboh dan pelupa; digambarkan melalui kondisi lingkungan rumah"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-34",
      "no": 34,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen cerita sejarah berikut!Stasiun Balapan Solo malam itu dipenuhi barisan peti kayu dan deretan gerbong kereta api uap yang mengepulkan asap putih pekat. Di peron yang remang-remang oleh cahaya lampu minyak, para perwira muda berbisik mengatur jadwal keberangkatan logistik menuju garis depan.Jenis latar yang paling dominan tergambar dalam kutipan tersebut adalah ...",
      "options": {
        "A": "latar tempat (Stasiun Balapan Solo) dan latar suasana malam yang rahasia",
        "B": "latar sosial kehidupan kaum bangsawan di lingkungan keraton",
        "C": "latar tempat di tengah hutan belantara pada siang hari yang terik",
        "D": "latar waktu pada era modern dengan fasilitas kereta listrik cepat",
        "E": "latar suasana pesta perayaan kemenangan di alun-alun kota"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-35",
      "no": 35,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen cerita sejarah berikut!Tembakan demi tembakan bersahutan di bibir jurang. Peluru di magasin senapan Arya tinggal tersisa dua butir, sementara tiga serdadu musuh semakin merangsek naik mendekati batu tempatnya berlindung. Di saat genting itu, batinnya berkecamuk antara bertahan hingga titik darah penghabisan atau melompat ke sungai deras di bawah tebing demi menyelamatkan dokumen sandi negara.Tahapan alur yang tergambar pada kutipan tersebut adalah ...",
      "options": {
        "A": "pengenalan situasi cerita (eksposisi)",
        "B": "awal kemunculan masalah",
        "C": "puncak ketegangan konflik (klimaks)",
        "D": "peleraian konflik (antiklimaks)",
        "E": "penyelesaian akhir cerita (resolusi)"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-36",
      "no": 36,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen cerita sejarah berikut!Aku menyelinap di balik rimbunnya pohon bambu sambil menahan napas. Jantungku berdegup kencang setiap kali langkah sepatu lars patroli berhenti tepat beberapa jengkal dari tempat persembunyianku. Dalam hati aku berdoa agar dokumen penting di balik bajuku tidak sampai jatuh ke tangan mereka.Sudut pandang yang digunakan pengarang dalam kutipan cerpen tersebut adalah ...",
      "options": {
        "A": "sudut pandang orang pertama pelaku utama",
        "B": "sudut pandang orang pertama pelaku sampingan",
        "C": "sudut pandang orang ketiga serba tahu",
        "D": "sudut pandang orang ketiga pengamat",
        "E": "sudut pandang campuran"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-37",
      "no": 37,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen cerita sejarah berikut!Perpecahan di antara dua kelompok laskar pemuda hampir saja menggagalkan rencana pertahanan kota. Namun, setelah mereka menyadari bahwa musuh bersama jauh lebih berbahaya daripada perbedaan pendapat di antara mereka, kedua pemimpin laskar pun berjabat tangan dan menyatukan kekuatan hingga kota berhasil dipertahankan.Amanat yang terkandung dalam kutipan cerpen tersebut adalah ...",
      "options": {
        "A": "perbedaan pendapat dalam organisasi harus diselesaikan dengan meninggalkan kelompok",
        "B": "persatuan dan kesatuan jauh lebih utama daripada ego kelompok demi mencapai tujuan bersama",
        "C": "pertahanan kota hanya dapat dilakukan apabila dipimpin oleh satu orang penguasa tunggal",
        "D": "konflik internal merupakan hal yang wajar dibiarkan berlarut-larut saat situasi genting",
        "E": "kerja sama hanya diperlukan ketika kekuatan lawan sudah melemah"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-38",
      "no": 38,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen sejarah berikut!Malam itu angin pegunungan berbisik lirih di sela dedaunan pinus, seolah ikut mengantarkan kepergian para pejuang muda yang melangkah menyusuri jalan setapak menuju medan bakti.Kalimat bercetak miring \"angin pegunungan berbisik lirih di sela dedaunan pinus\" mengandung majas ...",
      "options": {
        "A": "hiperbola",
        "B": "personifikasi",
        "C": "litotes",
        "D": "eufemisme",
        "E": "ironi"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-39",
      "no": 39,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan cerpen sejarah berikut!Semangat juang para pemuda di garis depan menyala-nyala bagaikan api yang tak kunjung padam diterpa badai. Mereka terus bergerak maju menerjang rintangan demi mempertahankan kemerdekaan.Bagian kalimat yang digarisbawahi pada kutipan tersebut menggunakan majas ...",
      "options": {
        "A": "asosiasi (simile)",
        "B": "personifikasi",
        "C": "metafora",
        "D": "sarkasme",
        "E": "paradoks"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bi-40",
      "no": 40,
      "topik": "Cerpen Sejarah dan Majas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Bacalah kutipan dialog cerpen sejarah berikut!Melihat seorang pejabat pribumi yang justru bermewah-mewah di pesta kolonial saat rakyatnya kelaparan, seorang pemuda berujar pelan dengan nada getir, \"Sungguh mulia sekali kepedulian Tuan terhadap rakyat kecil, sampai-sampai meja pesta Tuan penuh sesak oleh hidangan lezat sementara lumbung warga kosong melompong.\"Jenis majas sindiran yang digunakan tokoh pemuda dalam kutipan tersebut adalah ...",
      "options": {
        "A": "ironi",
        "B": "personifikasi",
        "C": "asosiasi",
        "D": "pleonasme",
        "E": "klimaks"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    }
  ],
  "pjok": [
    {
      "id": "pjok-1",
      "no": 1,
      "topik": "Softball",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam permainan softball, ketika seorang pemukul berhasil memukul bola menyusur tanah (ground ball) ke arah penjaga shortstop, teknik menangkap dan melempar yang paling tepat dilakukan oleh shortstop untuk mematikan pelari di base pertama adalah ....",
      "options": {
        "A": "menangkap bola dengan posisi badan tegak lalu melambungkan bola perlahan ke arah catcher",
        "B": "merendahkan posisi lutut dengan glove menyentuh tanah, lalu melempar cepat dengan teknikoverhand throw ke base pertama",
        "C": "menunggu bola berhenti menggelinding sebelum mengambilnya dan berlari mengejar pelari",
        "D": "menangkap bola dengan satu tangan ke atas lalu melakukan lemparan bawah (underhand) ke pitcher",
        "E": "membiarkan bola lewat menuju pemain outfielder agar tidak terjadi benturan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-2",
      "no": 2,
      "topik": "Softball",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang pemukul (batter) dalam pertandingan softball melihat posisi penjaga infield berada agak jauh ke belakang, sementara rekan setimnya sudah berada di base ketiga. Teknik pukulan yang paling strategis diterapkan oleh pemukul agar pelari di base ketiga dapat mencetak angka adalah ....",
      "options": {
        "A": "melakukan pukulan ayunan penuh (full swing) sekuat tenaga ke arah atas",
        "B": "melakukan pukulan tumbuk (bunt) secara perlahan ke arah depan lapangan sehingga penjaga terlambat mengantisipasi",
        "C": "membiarkan seluruh lemparan pitcher masuk ke zona strike tanpa mengayunkan pemukul",
        "D": "memukul bola ke arah belakang garis batas lapangan (foul territory) secara sengaja",
        "E": "melempar tongkat pemukul ke arah base pertama sesaat setelah bola dipukul"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-3",
      "no": 3,
      "topik": "Softball",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam situasi base running pada permainan softball, seorang pelari berada di base pertama dan tidak ada pelari di base lainnya. Ketika pemukul memukul bola melambung tinggi (fly ball) dan langsung tertangkap oleh penjaga center fielder sebelum menyentuh tanah, pelari di base pertama sudah terlanjur berlari menuju base kedua. Keputusan wasit yang tepat apabila bola segera dilempar kembali ke penjaga base pertama sebelum pelari kembali adalah ....",
      "options": {
        "A": "pelari dinyatakan aman (safe) karena sudah menyentuh base kedua",
        "B": "pelari dinyatakan mati (out) karena gagal kembali ke base asal setelah bola tertangkap langsung",
        "C": "permainan diulang dari awal karena bola tertangkap di area outfield",
        "D": "pemukul diberikan kesempatan memukul ulang satu kali lagi",
        "E": "pelari diperbolehkan langsung menuju base ketiga tanpa menyentuh base pertama"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-4",
      "no": 4,
      "topik": "Softball",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan kondisi permainan softball berikut: Pelari A berada di base pertama, sedangkan basekedua dan ketiga kosong. Pemukul memukul bola mendatar ke arah penjaga second baseman. Pelari A wajib berlari menuju base kedua karena posisinya terdesak oleh pemukul yang berlari ke basepertama. Cara mematikan Pelari A yang paling efisien dilakukan oleh penjaga base kedua adalah ....",
      "options": {
        "A": "mengejar Pelari A hingga menyentuhkan bola ke punggungnya di tengah lintasan",
        "B": "cukup menginjak base kedua sambil menguasai bola dengan sempurna (force out) sebelum Pelari A tiba",
        "C": "melempar bola ke home plate terlebih dahulu baru kembali ke base kedua",
        "D": "menunggu Pelari A menyentuh base kedua lalu menyentuhkan glove ke bahunya",
        "E": "mengoper bola kepada pitcher di tengah lapangan agar permainan dihentikan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-5",
      "no": 5,
      "topik": "Softball",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pada babak akhir pertandingan softball dengan skor imbang, tim bertahan menghadapi situasibases loaded (pelari berada di base 1, 2, dan 3) dengan jumlah satu kali out. Ketika bola dipukul menyusur tanah menuju penjaga third baseman, langkah strategi bertahan yang paling menguntungkan bagi tim penjaga adalah ....",
      "options": {
        "A": "melempar bola ke outfield agar pelari tidak berani berlari lebih jauh",
        "B": "segera menginjak base ketiga untuk mematikan pelari dari base kedua, lalu melempar cepat ke home plate atau base pertama untuk double play",
        "C": "menahan bola di tangan sambil menunggu instruksi dari pelatih di luar lapangan",
        "D": "melempar bola pelan ke arah base kedua meskipun tidak ada penjaga yang berdiri di sana",
        "E": "membiarkan pelari dari base ketiga mencetak angka asalkan pemukul mati di base pertama"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-6",
      "no": 6,
      "topik": "Softball",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang pelari (runner) dalam permainan softball berlari kencang menuju base pertama setelah memukul bola. Agar tidak dinyatakan out karena kelebihan langkah setelah melewati base pertama, aturan berlari yang benar bagi pelari tersebut adalah ....",
      "options": {
        "A": "berhenti mendadak tepat di atas base pertama tanpa boleh melangkah lebih jauh",
        "B": "boleh berlari lurus melewati base pertama setelah menginjaknya, asalkan tidak melakukan gerakan berbelok ke arah base kedua",
        "C": "wajib langsung berbelok ke arah dalam lapangan menuju base kedua tanpa melihat posisi bola",
        "D": "melompati base pertama agar kecepatan larinya tidak berkurang",
        "E": "kembali ke home plate apabila bola sudah berada di tangan penjaga base pertama"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-7",
      "no": 7,
      "topik": "Sepak Bola",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam pertandingan sepak bola, seorang gelandang tengah ingin memberikan umpan terobosan mendatar yang akurat kepada penyerang yang bergerak di celah sempit antarbek lawan sejauh 15 meter. Bagian kaki yang paling tepat digunakan untuk melakukan passing tersebut adalah ....",
      "options": {
        "A": "ujung jari kaki (toe) dengan ayunan maksimal",
        "B": "kaki bagian dalam karena memiliki bidang sentuh paling luas dan stabil untuk akurasi",
        "C": "tumit kaki dengan posisi membelakangi arah sasaran",
        "D": "telapak kaki bagian depan dengan cara mencungkil bola",
        "E": "tulang kering kaki tumpu sambil melompat"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-8",
      "no": 8,
      "topik": "Sepak Bola",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Ketika pemain penyerang sepak bola menerima umpan lambung di dalam kotak penalti lawan dalam posisi dikawal ketat oleh bek lawan, teknik menyundul bola (heading) yang benar agar bola mengarah tajam ke sudut bawah gawang adalah ....",
      "options": {
        "A": "menutup mata dan menyundul bola menggunakan ubun-ubun kepala",
        "B": "melompat, melentingkan badan, dan mengarahkan bola menggunakan dahi dengan leher yang dikuatkan",
        "C": "menunggu bola jatuh ke tanah terlebih dahulu sebelum menyundulnya dari posisi jongkok",
        "D": "menggunakan bagian belakang kepala sambil membelakangi penjaga gawang",
        "E": "mendorong bahu pemain bertahan lawan agar tidak ikut melompat"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-9",
      "no": 9,
      "topik": "Sepak Bola",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan situasi pertandingan sepak bola berikut: Tim A melakukan serangan balik cepat. Pemain X berada di daerah pertahanan Tim B, berdiri sejajar dengan pemain bertahan kedua terakhir Tim B saat rekan setimnya (Pemain Y) menendang bola umpan ke depan. Setelah bola ditendang, Pemain X berlari mendahului bek lawan dan mencetak gol. Keputusan wasit yang paling tepat adalah ....",
      "options": {
        "A": "gol tidak sah karena Pemain X berada dalam posisi offside saat mencetak gol",
        "B": "gol sah karena pada saat bola ditendang oleh Pemain Y, posisi Pemain X masih sejajar dengan pemain bertahan kedua terakhir",
        "C": "gol dibatalkan dan Tim B mendapatkan tendangan penalti",
        "D": "wasit memberikan kartu kuning kepada Pemain X karena berlari terlalu cepat",
        "E": "gol tidak sah karena pemain penyerang tidak boleh berada di area pertahanan lawan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-10",
      "no": 10,
      "topik": "Sepak Bola",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam peraturan sepak bola resmi, seorang pemain penyerang berdiri jauh di belakang seluruh pemain bertahan lawan di dalam kotak penalti, namun tetap dinyatakan tidak berada dalam posisi offside apabila menerima bola langsung dari ....",
      "options": {
        "A": "tendangan bebas tidak langsung (indirect free kick)",
        "B": "umpan terobosan dari gelandang serang",
        "C": "lemparan ke dalam (throw-in), tendangan sudut (corner kick), atau tendangan gawang (goal kick)",
        "D": "bola muntah hasil tepisan penjaga gawang lawan",
        "E": "tendangan bebas langsung dari tengah lapangan"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-11",
      "no": 11,
      "topik": "Sepak Bola",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Tim sepak bola yang sedang unggul 1-0 pada 10 menit terakhir pertandingan menghadapi tekanan bertubi-tubi dari lawan yang memainkan umpan-umpan panjang ke kotak penalti. Strategi bertahan yang paling efektif untuk mengamankan keunggulan tersebut adalah ....",
      "options": {
        "A": "memerintahkan seluruh pemain belakang maju melewati garis tengah lapangan",
        "B": "menerapkan pertahanan rapat berlapis (compact zone defense) dan menjaga kerapatan jarak antarlini",
        "C": "membiarkan pemain sayap lawan bebas melepaskan umpan silang dari sisi lapangan",
        "D": "melakukan pelanggaran keras di depan kotak penalti agar permainan sering terhenti",
        "E": "mengganti seluruh pemain bertahan dengan pemain bertipe penyerang murni"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-12",
      "no": 12,
      "topik": "Sepak Bola",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Ketika menghadapi tim lawan yang menerapkan strategi parkir bus (bertahan sangat dalam dengan menumpuk banyak pemain di depan gawang), pola serangan sepak bola yang paling efektif untuk membongkar pertahanan tersebut adalah ....",
      "options": {
        "A": "terus menggiring bola sendirian menembus kerumunan bek di tengah kotak penalti",
        "B": "memanfaatkan lebar lapangan melalui umpan silang cepat, kombinasi umpan satu-dua, serta tembakan jarak jauh dari luar kotak penalti",
        "C": "mengoper bola perlahan di area pertahanan sendiri tanpa berusaha maju ke depan",
        "D": "menunggu pemain bertahan lawan melakukan kesalahan sendiri tanpa memberikan tekanan",
        "E": "mengandalkan lemparan ke dalam jauh dari garis tengah lapangan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-13",
      "no": 13,
      "topik": "Futsal",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam permainan futsal yang berlangsung di lapangan berukuran kecil dengan tempo tinggi, teknik menghentikan bola (control) mendatar yang paling efektif agar bola langsung berhenti diam dan mudah diarahkan ke segala sisi adalah menggunakan ....",
      "options": {
        "A": "punggung kaki bagian atas",
        "B": "telapak kaki (sole) dengan sedikit menekan bagian atas bola",
        "C": "tulang kering kaki bagian depan",
        "D": "tumit kaki bagian belakang",
        "E": "paha bagian luar sambil melompat"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-14",
      "no": 14,
      "topik": "Futsal",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang pemain futsal berposisi sebagai pivot menerima umpan di depan gawang lawan dalam jarak dekat dengan sudut sempit serta dikawal ketat oleh anchor lawan. Teknik shooting yang sering digunakan dalam situasi ruang terbatas tersebut karena tidak memerlukan ayunan kaki yang lebar adalah ....",
      "options": {
        "A": "tendangan melengkung menggunakan sisi luar kaki dari jarak jauh",
        "B": "tendangan menggunakan ujung sepatu (toe poke / cocor) secara cepat dan terarah",
        "C": "tendangan voli salto membelakangi gawang lawan",
        "D": "tendangan menggunakan tumit secara perlahan",
        "E": "tendangan lob tinggi melewati mistar gawang"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-15",
      "no": 15,
      "topik": "Futsal",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Tujuan utama penerapan pola rotasi pemain (movement rotation) secara terus-menerus antara posisi anchor, flank, dan pivot dalam permainan futsal adalah ....",
      "options": {
        "A": "mengulur-ulur waktu pertandingan agar wasit segera meniup peluit panjang",
        "B": "membingungkan penjagaan lawan sehingga tercipta ruang kosong untuk menerima umpan dan melakukan tembakan",
        "C": "memudahkan penjaga gawang meninggalkan area penalti setiap saat",
        "D": "menghindari kewajiban melakukan pertahanan saat kehilangan bola",
        "E": "mengurangi jumlah sentuhan bola antarpemain dalam satu tim"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-16",
      "no": 16,
      "topik": "Futsal",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan ketentuan permainan futsal berikut: Saat bola keluar melewati garis samping lapangan, pemain yang akan melakukan tendangan ke dalam (kick-in) menempatkan bola tepat di atas garis samping. Batas waktu maksimal yang diberikan wasit sejak pemain siap menendang bola hingga bola ditendang adalah ....",
      "options": {
        "A": "2 detik",
        "B": "4 detik",
        "C": "6 detik",
        "D": "8 detik",
        "E": "10 detik"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-17",
      "no": 17,
      "topik": "Futsal",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam pertandingan futsal, sebuah tim telah melakukan pelanggaran akumulasi (accumulated fouls) sebanyak lima kali dalam satu babak. Apabila tim tersebut kembali melakukan pelanggaran ke- 6 di area pertahanannya sendiri (di luar area penalti 6 meter), hukuman yang diberikan wasit kepada tim lawan adalah ....",
      "options": {
        "A": "tendangan bebas dengan pagar betis (wall) pemain bertahan",
        "B": "tendangan penalti titik kedua dari jarak 10 meter tanpa boleh dihalangi pagar betis",
        "C": "lemparan ke dalam dari sudut lapangan terdekat",
        "D": "tendangan gawang yang dilakukan oleh penjaga gawang lawan",
        "E": "peringatan lisan tanpa pemberian tendangan bebas"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-18",
      "no": 18,
      "topik": "Futsal",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Ketika tim futsal kehilangan penguasaan bola di area pertahanan lawan (offensive third), strategi bertahan yang bertujuan memaksa lawan melakukan kesalahan umpan sejak awal membangun serangan disebut ....",
      "options": {
        "A": "low block defense",
        "B": "high pressing defense",
        "C": "parking the bus",
        "D": "passive zonal marking",
        "E": "power play offense"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-19",
      "no": 19,
      "topik": "Bola Basket",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang pemain bola basket yang membawa bola di daerah pertahanan sendiri melihat rekan setimnya berdiri bebas di garis tengah lapangan, tetapi di depannya berdiri pemain bertahan lawan yang bertubuh sangat tinggi dengan kedua tangan terentang ke atas. Jenis passing yang paling aman dan efektif untuk melewati hadangan tersebut adalah ....",
      "options": {
        "A": "overhead pass secara mendatar tepat di depan wajah lawan",
        "B": "bounce pass (operan pantul) ke lantai di samping kaki lawan menuju sasaran",
        "C": "baseball pass melambung tinggi ke arah langit-langit gedung",
        "D": "behind-the-back pass tanpa melihat posisi rekan setim",
        "E": "underhand pass pelan tepat ke arah dada pemain lawan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-20",
      "no": 20,
      "topik": "Bola Basket",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Saat melakukan gerakan lay-up shoot menggunakan tangan kanan dari sisi kanan papan pantul bola basket, urutan langkah kaki dan tolakan yang benar sebelum melepaskan bola ke ring adalah ....",
      "options": {
        "A": "melangkah kaki kiri – kaki kanan – menolak dengan kedua kaki bersamaan",
        "B": "melangkah kaki kanan – melangkah kaki kiri – menolak kuat dengan kaki kiri sambil mengangkat lutut kanan dan tangan kanan ke atas",
        "C": "melangkah kaki kanan dua kali berturut-turut – melompat ke belakang",
        "D": "berhenti di bawah ring selama tiga detik sebelum melompat dengan satu kaki",
        "E": "menggiring bola sambil melompat tiga langkah sebelum menyentuh papan pantul"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-21",
      "no": 21,
      "topik": "Bola Basket",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam permainan bola basket, gerakan pivot dilakukan oleh pemain yang sedang memegang bola dengan tujuan ....",
      "options": {
        "A": "menggiring bola melewati seluruh pemain bertahan dari ujung ke ujung lapangan",
        "B": "melindungi bola dari rebutan lawan sambil mencari celah untuk mengoper atau menembak dengan tetap mempertahankan satu kaki sebagai poros",
        "C": "mengulur waktu serangan melewati batas 24 detik tanpa menembak",
        "D": "melakukan tembakan tiga angka sambil berlari mundur",
        "E": "menghalangi pergerakan pemain lawan yang tidak menguasai bola"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-22",
      "no": 22,
      "topik": "Bola Basket",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan situasi permainan bola basket berikut: Pemain A menerima operan bola saat berlari, berhenti dengan mendaratkan kedua kaki secara bersamaan (jump stop), lalu memutar badan menggunakan kaki kiri sebagai poros. Namun sebelum bola dioperkan, kaki kiri Pemain A terangkat dan berpindah tempat. Pelanggaran yang terjadi pada situasi tersebut adalah ....",
      "options": {
        "A": "double dribble",
        "B": "travelling (walking)",
        "C": "three seconds violation",
        "D": "backcourt violation",
        "E": "charging foul"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-23",
      "no": 23,
      "topik": "Bola Basket",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang pemain bola basket sedang menggiring bola (dribbling) menuju area pertahanan lawan, kemudian ia menghentikan dribelnya dengan memegang bola menggunakan kedua tangan karena terhadang lawan. Karena tidak menemukan rekan yang bebas, pemain tersebut kembali memantulkan bola ke lantai untuk menggiringnya lagi. Pelanggaran yang dilakukan pemain tersebut adalah ....",
      "options": {
        "A": "travelling",
        "B": "double dribble",
        "C": "shot clock violation",
        "D": "technical foul",
        "E": "goaltending"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-24",
      "no": 24,
      "topik": "Bola Basket",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Apabila tim bola basket menghadapi lawan yang memiliki pemain tengah (center) bertubuh sangat besar dan dominan mencetak poin di area bawah ring (paint area), strategi pertahanan yang paling tepat diterapkan adalah ....",
      "options": {
        "A": "full-court man-to-man press sepanjang pertandingan",
        "B": "zone defense (seperti formasi 2-3) untuk mempersempit ruang gerak di area bawah ring dan memudahkan rebound",
        "C": "membiarkan pemain lawan bebas masuk ke bawah ring asalkan tidak menembak tiga angka",
        "D": "menempatkan seluruh lima pemain bertahan di luar garis tiga angka",
        "E": "menghindari perebutan bola pantul (rebound) setelah tembakan lawan meleset"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-25",
      "no": 25,
      "topik": "Bola Basket",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam taktik penyerangan bola basket, seorang pemain penyerang tanpa bola berdiri diam dengan posisi kokoh menghalangi jalur lari pemain bertahan yang sedang menjaga pembawa bola, lalu segera bergerak menuju ring untuk menerima umpan. Pola kerja sama dua pemain ini dikenal sebagai ....",
      "options": {
        "A": "fast break",
        "B": "pick and roll (screen)",
        "C": "zone press",
        "D": "box-out",
        "E": "alley-oop defense"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-26",
      "no": 26,
      "topik": "Kebugaran Jasmani",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Komponen kebugaran jasmani yang menggambarkan kemampuan sistem jantung, paru-paru, dan pembuluh darah untuk bekerja secara optimal dalam menyuplai oksigen ke seluruh jaringan tubuh selama aktivitas fisik berdurasi lama (seperti lari 2 km) disebut ....",
      "options": {
        "A": "kelentukan (flexibility)",
        "B": "daya tahan kardiorespirasi (cardiorespiratory endurance)",
        "C": "kekuatan eksplosif (explosive power)",
        "D": "keseimbangan statis (static balance)",
        "E": "kecepatan reaksi (reaction speed)"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-27",
      "no": 27,
      "topik": "Kebugaran Jasmani",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang siswa menyusun jadwal latihan lari daya tahan dengan ketentuan: berlatih 4 kali dalam seminggu, mencapai denyut nadi 145 kali/menit, berlangsung selama 35 menit setiap sesi, dan memilih jenis olahraga joging. Dalam prinsip latihan FITT, pengaturan \"35 menit setiap sesi\" merupakan komponen ....",
      "options": {
        "A": "Frequency (frekuensi)",
        "B": "Intensity (intensitas)",
        "C": "Time (waktu/durasi)",
        "D": "Type (jenis latihan)",
        "E": "Tempo (kecepatan)"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-28",
      "no": 28,
      "topik": "Kebugaran Jasmani",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Saat mengikuti tes kebugaran jasmani lari jarak 2 kilometer, seorang pelari memaksakan diri berlari secepat-cepatnya (full sprint) pada 300 meter pertama sehingga pada kilometer pertama napasnya sudah terengah-engah dan kakinya terasa kaku. Strategi pengaturan pace lari 2 km yang paling tepat agar memperoleh waktu tempuh optimal adalah ....",
      "options": {
        "A": "berlari secepat mungkin di awal lalu berjalan santai di sisa jarak",
        "B": "menjaga ritme kecepatan (pace) yang konstan dan terkendali sejak awal hingga pertengahan jarak, lalu mempercepat lari pada 300 meter terakhir menuju finis",
        "C": "berjalan cepat pada kilometer pertama lalu berlari mundur pada kilometer kedua",
        "D": "berhenti setiap 400 meter untuk beristirahat selama dua menit",
        "E": "menahan napas selama berlari agar oksigen di paru-paru tidak cepat habis"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-29",
      "no": 29,
      "topik": "Kebugaran Jasmani",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang siswa SMK berusia 17 tahun ingin melatih daya tahan aerobik pada zona intensitas sedang hingga tinggi, yaitu sebesar 70% dari Denyut Nadi Maksimal (DNM). Berdasarkan rumus DNM = 220 − Usia, target denyut jantung per menit yang harus dicapai siswa tersebut saat berlatih adalah ....",
      "options": {
        "A": "122 kali/menit",
        "B": "142 kali/menit",
        "C": "165 kali/menit",
        "D": "183 kali/menit",
        "E": "203 kali/menit"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-30",
      "no": 30,
      "topik": "Kebugaran Jasmani",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Manfaat fisiologis utama melakukan pemanasan dinamis (dynamic warm-up) selama 10–15 menit sebelum melakukan tes lari 2 kilometer adalah ....",
      "options": {
        "A": "menurunkan suhu tubuh dan memperlambat aliran darah ke otot tungkai",
        "B": "meningkatkan suhu otot, melancarkan aliran darah serta suplai oksigen, dan meningkatkan elastisitas sendi sehingga mengurangi risiko cedera",
        "C": "menguras seluruh cadangan energi tubuh sebelum perlombaan dimulai",
        "D": "membuat otot menjadi kaku agar langkah kaki lebih pendek",
        "E": "menghentikan produksi keringat selama aktivitas berlari"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-31",
      "no": 31,
      "topik": "Kebugaran Jasmani",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Setelah menyelesaikan tes lari 2 kilometer, seorang siswa mencatat waktu tempuh 11 menit 45 detik (kategori kurang menurut norma usianya) dengan keluhan cepat lelah di pertengahan jarak. Langkah evaluasi dan tindak lanjut program latihan yang paling tepat bagi siswa tersebut adalah ....",
      "options": {
        "A": "menghentikan seluruh aktivitas olahraga fisik selama satu semester",
        "B": "meningkatkan latihan daya tahan aerobik secara bertahap (seperti lari kontinu 20–30 menit atau latihan interval) 3–4 kali seminggu",
        "C": "hanya melatih kekuatan otot lengan dengan angkat beban berat tanpa latihan lari",
        "D": "langsung mengikuti lomba lari maraton 42 km pada akhir pekan berikutnya",
        "E": "mengurangi waktu tidur malam agar tubuh terbiasa menahan rasa lelah"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-32",
      "no": 32,
      "topik": "Renang Gaya Bebas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam renang gaya bebas (front crawl), posisi tubuh yang paling ideal untuk mengurangi hambatan air (water resistance) adalah ....",
      "options": {
        "A": "posisi kepala mendongak tinggi ke depan sehingga pinggul dan kaki berada jauh di bawah permukaan air",
        "B": "posisi tubuh lurus sejajar permukaan air (streamline) dengan pandangan mata mengarah ke dasar kolam sedikit ke depan",
        "C": "posisi badan miring terus-menerus ke satu sisi sepanjang lintasan renang",
        "D": "posisi dada tenggelam dalam dengan kedua lutut ditekuk menyerupai posisi duduk",
        "E": "posisi kepala terangkat sepenuhnya di atas permukaan air sepanjang waktu"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-33",
      "no": 33,
      "topik": "Renang Gaya Bebas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Teknik gerakan kaki (flutter kick) yang benar dan efisien pada renang gaya bebas adalah ....",
      "options": {
        "A": "menggerakkan kaki naik-turun secara bergantian dengan pusat gerakan berasal dari pangkal paha, lutut rileks, dan pergelangan kaki lentur",
        "B": "menekuk kedua lutut hingga membentuk sudut 90 derajat lalu menendang air ke samping seperti katak",
        "C": "menggerakkan kedua tungkai secara bersamaan ke atas dan ke bawah seperti ekor lumba-lumba",
        "D": "menahan kedua kaki agar tetap diam lurus tanpa gerakan selama tangan mengayuh",
        "E": "mengayuh kaki seperti sedang mengayuh pedal sepeda di dalam air"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-34",
      "no": 34,
      "topik": "Renang Gaya Bebas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Urutan fase gerakan lengan (arm stroke) pada renang gaya bebas sejak tangan masuk ke dalam air hingga kembali ke depan adalah ....",
      "options": {
        "A": "recovery – push – pull – entry",
        "B": "entry (catch) – pull (menarik) – push (mendorong) – recovery (pemulihan di atas air)",
        "C": "pull – recovery – entry – push",
        "D": "push – entry – recovery – pull",
        "E": "entry – recovery – pull – push"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-35",
      "no": 35,
      "topik": "Renang Gaya Bebas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Kesalahan umum yang sering dilakukan pemula saat mengambil napas pada renang gaya bebas adalah mengangkat kepala lurus ke depan. Teknik pernapasan yang benar dan efisien dalam renang gaya bebas adalah ....",
      "options": {
        "A": "menahan napas selama mungkin hingga menyentuh dinding ujung kolam",
        "B": "memutar kepala ke samping (kanan atau kiri) saat lengan pada sisi tersebut menyelesaikan dorongan ke belakang, menghirup udara lewat mulut, lalu membuang napas di dalam air",
        "C": "mengangkat kedua bahu tinggi-tinggi keluar dari permukaan air setiap kali ingin menghirup udara",
        "D": "menghirup udara melalui hidung di dalam air dan mengembuskannya di atas permukaan air",
        "E": "menghentikan gerakan kaki sepenuhnya setiap kali kepala menoleh ke samping"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-36",
      "no": 36,
      "topik": "Renang Gaya Bebas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Untuk menghasilkan koordinasi gerakan renang gaya bebas yang harmonis dan laju luncuran yang stabil, hubungan antara gerakan lengan, gerakan kaki, dan pengambilan napas yang tepat adalah ....",
      "options": {
        "A": "kedua lengan mengayuh bersamaan sementara kedua kaki diam lurus",
        "B": "lengan mengayuh bergantian secara berkesinambungan, kaki menendang ritmis menjaga keseimbangan, dan kepala menoleh bernapas selaras dengan rotasi bahu",
        "C": "mengambil napas dilakukan setiap setengah kayuhan tangan dengan kecepatan kaki yang terputus- putus",
        "D": "lengan kanan dan kiri masuk ke dalam air pada titik yang sama secara bersamaan",
        "E": "gerakan kaki dipercepat hanya saat kepala berada di dalam air dan dihentikan saat menoleh"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-37",
      "no": 37,
      "topik": "Renang Gaya Bebas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang perenang gaya bebas ingin meningkatkan efisiensi gerakannya sehingga mampu menempuh jarak 50 meter dengan jumlah kayuhan lengan lebih sedikit namun kecepatan tetap tinggi. Upaya teknis yang paling efektif dilakukan adalah ....",
      "options": {
        "A": "mempercepat ayunan tangan sependek mungkin tanpa mendorong air hingga ke belakang",
        "B": "memaksimalkan jangkauan luncuran lengan ke depan (catch) dan mendorong air hingga melewati panggul (full extension push) sambil menjaga posisi tubuh tetap streamline",
        "C": "memperlebar jarak buka kedua kaki saat menendang agar percikan air semakin besar",
        "D": "mengangkat kepala lebih tinggi agar dapat melihat garis finis dengan jelas",
        "E": "mengambil napas pada setiap satu kali kayuhan tangan kanan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-38",
      "no": 38,
      "topik": "Renang Gaya Bebas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan aturan keselamatan aktivitas di kolam renang berikut: Apabila seorang perenang mengalami kram otot betis secara mendadak di bagian kolam yang dalam, tindakan penyelamatan diri pertama yang paling tepat dilakukan adalah ....",
      "options": {
        "A": "panik dan menggerakkan kaki sekuat tenaga sambil berteriak meminta tolong",
        "B": "tetap tenang, mengubah posisi menjadi mengapung telentang (back float), lalu menarik ujung jari kaki ke arah tulang kering secara perlahan sambil berenang perlahan menuju tepi kolam",
        "C": "menyelam ke dasar kolam untuk memijat otot betis yang kram",
        "D": "menahan napas dengan posisi tubuh vertikal tegak lurus tanpa menggerakkan tangan",
        "E": "menarik perenang lain di dekatnya agar ikut tenggelam bersama"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-39",
      "no": 39,
      "topik": "Renang Gaya Bebas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Tindakan pencegahan utama yang wajib dilakukan sebelum memasuki kolam renang untuk menghindari risiko kram otot dan gangguan adaptasi suhu tubuh adalah ....",
      "options": {
        "A": "makan makanan berat dalam porsi besar tepat satu menit sebelum berenang",
        "B": "melakukan pemanasan dan peregangan otot serta membasahi tubuh di pancuran (shower) sebelum masuk kolam",
        "C": "langsung melompat ke bagian kolam terdalam tanpa memeriksa kedalaman air",
        "D": "berlari kencang mengelilingi tepi kolam yang basah dan licin",
        "E": "menggunakan pakaian berbahan katun tebal agar tubuh tidak kedinginan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pjok-40",
      "no": 40,
      "topik": "Renang Gaya Bebas",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Hasil evaluasi teknik renang gaya bebas seorang siswa menunjukkan bahwa tubuhnya sering oleng ke kiri dan ke kanan secara berlebihan, serta pinggulnya cenderung turun ke bawah permukaan air. Penyebab utama kedua masalah teknik tersebut secara berurutan adalah ....",
      "options": {
        "A": "tangan terlalu lurus ke depan dan gerakan kaki terlalu cepat",
        "B": "ayunan tangan melewati garis tengah tubuh (crossover) saat masuk air dan posisi kepala terlalu mendongak ke depan",
        "C": "pengambilan napas dilakukan ke samping dan pergelangan kaki terlalu lentur",
        "D": "jari-jari tangan terlalu rapat saat menarik air dan pandangan mengarah ke dasar kolam",
        "E": "luncuran awal dari dinding kolam terlalu kuat dan napas dibuang di dalam air"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    }
  ],
  "bahasa-inggris": [
    {
      "id": "bing-1",
      "no": 1,
      "topik": "Expressing Opinions, Agreement, and Disagreement",
      "subtopik": "Giving Opinion",
      "level": "Pilihan Ganda",
      "question": "Raka: \"The school plans to replace printed textbooks with digital tablets next semester. What is your take on this policy?\"\nNadia: \"_____. It will reduce paper waste and make learning resources much easier to update.\"\nWhich expression best completes Nadia's response?",
      "options": {
        "A": "I have no idea what you are talking about",
        "B": "From my perspective, that is a brilliant initiative",
        "C": "I strongly disagree with your suggestion",
        "D": "Why did you ask me about that matter?",
        "E": "I don't think tablets are used in schools"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-2",
      "no": 2,
      "topik": "Expressing Opinions, Agreement, and Disagreement",
      "subtopik": "Agreeing",
      "level": "Pilihan Ganda",
      "question": "Dina: \"I believe vocational students should spend more time doing industrial internships than studying theory in class.\"\nBagas: \"_____. Practical experience prepares us directly for the real workplace.\"\nWhich expression shows strong agreement?",
      "options": {
        "A": "I am afraid I have a different opinion",
        "B": "I couldn't agree with you more",
        "C": "Not necessarily, theory is much harder",
        "D": "I doubt that internships are useful",
        "E": "That sounds completely unreasonable"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-3",
      "no": 3,
      "topik": "Expressing Opinions, Agreement, and Disagreement",
      "subtopik": "Disagreeing Politely",
      "level": "Pilihan Ganda",
      "question": "Fajar: \"Social media brings nothing but negative impacts to teenagers' mental health.\"\nSinta: \"_____. While excessive use can be harmful, social media also helps students access global educational communities.\"\nWhich expression shows polite disagreement?",
      "options": {
        "A": "You are totally wrong about everything",
        "B": "I see your point, however I think it depends on how we use it",
        "C": "There is no doubt that your statement is 100% accurate",
        "D": "I completely support your argument without any exception",
        "E": "Stop talking about social media right now"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-4",
      "no": 4,
      "topik": "Expressing Opinions, Agreement, and Disagreement",
      "subtopik": "Asking for Opinion",
      "level": "Pilihan Ganda",
      "question": "Which of the following sentences is an expression of asking for an opinion?",
      "options": {
        "A": "As far as I am concerned, renewable energy is the future.",
        "B": "What is your point of view regarding the ban on single-use plastics?",
        "C": "I firmly believe that discipline leads to success.",
        "D": "That is an excellent point you just raised.",
        "E": "In my humble opinion, teamwork matters most."
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-5",
      "no": 5,
      "topik": "Expressing Opinions, Agreement, and Disagreement",
      "subtopik": "Giving Opinion",
      "level": "Pilihan Ganda",
      "question": "Teacher: \"Do you think artificial intelligence will replace human creativity in graphic design?\"\nStudent: \"_____, AI is merely a tool that assists designers, not a replacement for human emotion and originality.\"\nChoose the best phrase to fill in the blank.",
      "options": {
        "A": "To my mind",
        "B": "According to you",
        "C": "What do you think",
        "D": "Do you agree",
        "E": "Tell me why"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-6",
      "no": 6,
      "topik": "Analytical Exposition Text",
      "subtopik": "Communicative Purpose",
      "level": "Pilihan Ganda",
      "stimulusText": "The Importance of Sleep for Teenagers\n\nSleep plays a vital role in good health and well-being throughout a person's life. For teenagers, getting enough quality sleep is especially crucial because their bodies and brains are still developing.\n\nFirstly, adequate sleep improves memory consolidation and cognitive performance. Studies show that students who sleep eight to nine hours a night perform significantly better in problem-solving tasks and exams compared to those who stay up late.\n\nSecondly, proper sleep regulates mood and emotional stability. Sleep deprivation often leads to irritability, heightened stress, and difficulty concentrating during school hours.\n\nIn conclusion, sufficient sleep is not a luxury for teenagers; rather, it is a fundamental necessity for academic achievement and mental health.",
      "question": "What is the communicative purpose of the text above?",
      "options": {
        "A": "To entertain readers with a story about a sleepy student",
        "B": "To describe the physical appearance of a teenager's brain",
        "C": "To persuade readers that sufficient sleep is essential for teenagers",
        "D": "To explain the step-by-step procedure of falling asleep quickly",
        "E": "To report a past event about a sleep research experiment"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-7",
      "no": 7,
      "topik": "Analytical Exposition Text",
      "subtopik": "Text Type",
      "level": "Pilihan Ganda",
      "stimulusText": "The Importance of Sleep for Teenagers\n\nSleep plays a vital role in good health and well-being throughout a person's life. For teenagers, getting enough quality sleep is especially crucial because their bodies and brains are still developing.\n\nFirstly, adequate sleep improves memory consolidation and cognitive performance. Studies show that students who sleep eight to nine hours a night perform significantly better in problem-solving tasks and exams compared to those who stay up late.\n\nSecondly, proper sleep regulates mood and emotional stability. Sleep deprivation often leads to irritability, heightened stress, and difficulty concentrating during school hours.\n\nIn conclusion, sufficient sleep is not a luxury for teenagers; rather, it is a fundamental necessity for academic achievement and mental health.",
      "question": "Based on the text \"The Importance of Sleep for Teenagers\", what type of text is it?",
      "options": {
        "A": "Narrative Text",
        "B": "Analytical Exposition Text",
        "C": "Procedure Text",
        "D": "Recount Text",
        "E": "Descriptive Text"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-8",
      "no": 8,
      "topik": "Analytical Exposition Text",
      "subtopik": "Main Idea",
      "level": "Pilihan Ganda",
      "stimulusText": "The Importance of Sleep for Teenagers\n\nSleep plays a vital role in good health and well-being throughout a person's life. For teenagers, getting enough quality sleep is especially crucial because their bodies and brains are still developing.\n\nFirstly, adequate sleep improves memory consolidation and cognitive performance. Studies show that students who sleep eight to nine hours a night perform significantly better in problem-solving tasks and exams compared to those who stay up late.\n\nSecondly, proper sleep regulates mood and emotional stability. Sleep deprivation often leads to irritability, heightened stress, and difficulty concentrating during school hours.\n\nIn conclusion, sufficient sleep is not a luxury for teenagers; rather, it is a fundamental necessity for academic achievement and mental health.",
      "question": "What is the main idea of the second paragraph in the text above?",
      "options": {
        "A": "Teenagers prefer staying up late to finish their homework.",
        "B": "Getting enough sleep enhances memory and academic performance.",
        "C": "Sleep deprivation causes severe physical illnesses.",
        "D": "Exams are too difficult for students who sleep early.",
        "E": "Emotional stability is unrelated to sleeping habits."
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-9",
      "no": 9,
      "topik": "Analytical Exposition Text",
      "subtopik": "Generic Structure",
      "level": "Pilihan Ganda",
      "stimulusText": "The Importance of Sleep for Teenagers\n\nSleep plays a vital role in good health and well-being throughout a person's life. For teenagers, getting enough quality sleep is especially crucial because their bodies and brains are still developing.\n\nFirstly, adequate sleep improves memory consolidation and cognitive performance. Studies show that students who sleep eight to nine hours a night perform significantly better in problem-solving tasks and exams compared to those who stay up late.\n\nSecondly, proper sleep regulates mood and emotional stability. Sleep deprivation often leads to irritability, heightened stress, and difficulty concentrating during school hours.\n\nIn conclusion, sufficient sleep is not a luxury for teenagers; rather, it is a fundamental necessity for academic achievement and mental health.",
      "question": "What is the generic structure of the last paragraph (\"In conclusion, sufficient sleep is not a luxury...\")?",
      "options": {
        "A": "Orientation",
        "B": "Thesis",
        "C": "Argument",
        "D": "Reiteration",
        "E": "Recommendation"
      },
      "answer": "D",
      "explanation": "Kunci jawaban resmi: D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-10",
      "no": 10,
      "topik": "Analytical Exposition Text",
      "subtopik": "Vocabulary",
      "level": "Pilihan Ganda",
      "stimulusText": "The Importance of Sleep for Teenagers\n\nSleep plays a vital role in good health and well-being throughout a person's life. For teenagers, getting enough quality sleep is especially crucial because their bodies and brains are still developing.\n\nFirstly, adequate sleep improves memory consolidation and cognitive performance. Studies show that students who sleep eight to nine hours a night perform significantly better in problem-solving tasks and exams compared to those who stay up late.\n\nSecondly, proper sleep regulates mood and emotional stability. Sleep deprivation often leads to irritability, heightened stress, and difficulty concentrating during school hours.\n\nIn conclusion, sufficient sleep is not a luxury for teenagers; rather, it is a fundamental necessity for academic achievement and mental health.",
      "question": "The word \"crucial\" in the first paragraph is closest in meaning to ....",
      "options": {
        "A": "unnecessary",
        "B": "essential",
        "C": "trivial",
        "D": "harmful",
        "E": "temporary"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-11",
      "no": 11,
      "topik": "Analytical Exposition Text",
      "subtopik": "Detailed Information",
      "level": "Pilihan Ganda",
      "stimulusText": "Why Vocational Students Should Master English\n\nIn today's interconnected global economy, English has become the primary language of international business, technology, and industry. Therefore, mastering English is highly advantageous for vocational high school (SMK) students.\n\nFirst, most technical manuals, software interfaces, and industrial equipment instructions are written in English. Students who understand English can operate modern machinery more accurately and safely.\n\nSecond, proficiency in English opens wider career opportunities. Multinational companies actively seek skilled technicians and professionals who can communicate effectively with international clients and teams.\n\nThus, it is undeniable that English proficiency serves as a vital bridge for SMK graduates to compete in the global workforce.",
      "question": "According to the text, why is English important when operating modern industrial equipment?",
      "options": {
        "A": "Because all machines are imported from England",
        "B": "Because technical manuals and equipment instructions are mostly written in English",
        "C": "Because English is easier than technical subjects",
        "D": "Because local companies forbid the use of Indonesian",
        "E": "Because machines can only be activated by voice commands"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-12",
      "no": 12,
      "topik": "Analytical Exposition Text",
      "subtopik": "Thesis Statement",
      "level": "Pilihan Ganda",
      "stimulusText": "Why Vocational Students Should Master English\n\nIn today's interconnected global economy, English has become the primary language of international business, technology, and industry. Therefore, mastering English is highly advantageous for vocational high school (SMK) students.\n\nFirst, most technical manuals, software interfaces, and industrial equipment instructions are written in English. Students who understand English can operate modern machinery more accurately and safely.\n\nSecond, proficiency in English opens wider career opportunities. Multinational companies actively seek skilled technicians and professionals who can communicate effectively with international clients and teams.\n\nThus, it is undeniable that English proficiency serves as a vital bridge for SMK graduates to compete in the global workforce.",
      "question": "Which paragraph presents the Thesis Statement of the text above?",
      "options": {
        "A": "Paragraph 1",
        "B": "Paragraph 2",
        "C": "Paragraph 3",
        "D": "Paragraph 4",
        "E": "Paragraphs 2 and 3"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-13",
      "no": 13,
      "topik": "Analytical Exposition Text",
      "subtopik": "Detailed Information",
      "level": "Pilihan Ganda",
      "stimulusText": "Why Vocational Students Should Master English\n\nIn today's interconnected global economy, English has become the primary language of international business, technology, and industry. Therefore, mastering English is highly advantageous for vocational high school (SMK) students.\n\nFirst, most technical manuals, software interfaces, and industrial equipment instructions are written in English. Students who understand English can operate modern machinery more accurately and safely.\n\nSecond, proficiency in English opens wider career opportunities. Multinational companies actively seek skilled technicians and professionals who can communicate effectively with international clients and teams.\n\nThus, it is undeniable that English proficiency serves as a vital bridge for SMK graduates to compete in the global workforce.",
      "question": "What benefit do multinational companies look for in SMK graduates according to paragraph 3?",
      "options": {
        "A": "Graduates who only focus on theoretical knowledge",
        "B": "Skilled technicians who can communicate effectively in English with global teams",
        "C": "Workers who avoid working with international clients",
        "D": "Applicants who have never used industrial software",
        "E": "Students who graduated without internship experience"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-14",
      "no": 14,
      "topik": "Analytical Exposition Text",
      "subtopik": "Vocabulary",
      "level": "Pilihan Ganda",
      "stimulusText": "Why Vocational Students Should Master English\n\nIn today's interconnected global economy, English has become the primary language of international business, technology, and industry. Therefore, mastering English is highly advantageous for vocational high school (SMK) students.\n\nFirst, most technical manuals, software interfaces, and industrial equipment instructions are written in English. Students who understand English can operate modern machinery more accurately and safely.\n\nSecond, proficiency in English opens wider career opportunities. Multinational companies actively seek skilled technicians and professionals who can communicate effectively with international clients and teams.\n\nThus, it is undeniable that English proficiency serves as a vital bridge for SMK graduates to compete in the global workforce.",
      "question": "The word \"proficiency\" in paragraph 3 can best be replaced by ....",
      "options": {
        "A": "weakness",
        "B": "competence",
        "C": "hesitation",
        "D": "ignorance",
        "E": "difficulty"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-15",
      "no": 15,
      "topik": "Analytical Exposition Text",
      "subtopik": "Language Features",
      "level": "Pilihan Ganda",
      "stimulusText": "Why Vocational Students Should Master English\n\nIn today's interconnected global economy, English has become the primary language of international business, technology, and industry. Therefore, mastering English is highly advantageous for vocational high school (SMK) students.\n\nFirst, most technical manuals, software interfaces, and industrial equipment instructions are written in English. Students who understand English can operate modern machinery more accurately and safely.\n\nSecond, proficiency in English opens wider career opportunities. Multinational companies actively seek skilled technicians and professionals who can communicate effectively with international clients and teams.\n\nThus, it is undeniable that English proficiency serves as a vital bridge for SMK graduates to compete in the global workforce.",
      "question": "Which tense is predominantly used throughout the text \"Why Vocational Students Should Master English\"?",
      "options": {
        "A": "Simple Past Tense",
        "B": "Simple Present Tense",
        "C": "Past Continuous Tense",
        "D": "Future Perfect Tense",
        "E": "Past Perfect Continuous Tense"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-16",
      "no": 16,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Text Type",
      "level": "Pilihan Ganda",
      "stimulusText": "Stop Cyberbullying on Social Media\n\nCyberbullying has become a serious threat among teenagers in the digital era. Unlike traditional bullying, online harassment can happen 24 hours a day and reach a wide audience within seconds, causing severe psychological distress to victims.\n\nFirst, hurtful comments and rumor-spreading online can lead to anxiety, depression, and low self-esteem. Victims often feel isolated and afraid to attend school.\n\nSecond, digital content is permanent. Once an insulting post or photo is uploaded, it leaves a lasting digital footprint that can harm both the victim and the perpetrator's future reputation.\n\nTherefore, students should think twice before posting anything online. Schools and parents must also actively educate teenagers about digital empathy, and anyone witnessing cyberbullying ought to report it immediately rather than sharing it.",
      "question": "What is the genre of the text above?",
      "options": {
        "A": "Analytical Exposition Text",
        "B": "Hortatory Exposition Text",
        "C": "Explanation Text",
        "D": "News Item Text",
        "E": "Report Text"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-17",
      "no": 17,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Recommendation",
      "level": "Pilihan Ganda",
      "stimulusText": "Stop Cyberbullying on Social Media\n\nCyberbullying has become a serious threat among teenagers in the digital era. Unlike traditional bullying, online harassment can happen 24 hours a day and reach a wide audience within seconds, causing severe psychological distress to victims.\n\nFirst, hurtful comments and rumor-spreading online can lead to anxiety, depression, and low self-esteem. Victims often feel isolated and afraid to attend school.\n\nSecond, digital content is permanent. Once an insulting post or photo is uploaded, it leaves a lasting digital footprint that can harm both the victim and the perpetrator's future reputation.\n\nTherefore, students should think twice before posting anything online. Schools and parents must also actively educate teenagers about digital empathy, and anyone witnessing cyberbullying ought to report it immediately rather than sharing it.",
      "question": "What distinguishes the final paragraph of this text from an Analytical Exposition text?",
      "options": {
        "A": "It introduces a new character in the story.",
        "B": "It provides concrete recommendations and advice on what people should do.",
        "C": "It summarizes past historical events in chronological order.",
        "D": "It describes the physical features of social media platforms.",
        "E": "It asks rhetorical questions without offering any solutions."
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-18",
      "no": 18,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Detailed Information",
      "level": "Pilihan Ganda",
      "stimulusText": "Stop Cyberbullying on Social Media\n\nCyberbullying has become a serious threat among teenagers in the digital era. Unlike traditional bullying, online harassment can happen 24 hours a day and reach a wide audience within seconds, causing severe psychological distress to victims.\n\nFirst, hurtful comments and rumor-spreading online can lead to anxiety, depression, and low self-esteem. Victims often feel isolated and afraid to attend school.\n\nSecond, digital content is permanent. Once an insulting post or photo is uploaded, it leaves a lasting digital footprint that can harm both the victim and the perpetrator's future reputation.\n\nTherefore, students should think twice before posting anything online. Schools and parents must also actively educate teenagers about digital empathy, and anyone witnessing cyberbullying ought to report it immediately rather than sharing it.",
      "question": "Why does the author state that online harassment can be worse than traditional bullying?",
      "options": {
        "A": "Because it only happens during school hours",
        "B": "Because it can occur continuously at any time and spread rapidly to a massive audience",
        "C": "Because victims can easily delete everything on the internet",
        "D": "Because it never affects a student's mental health",
        "E": "Because parents always monitor every private message"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-19",
      "no": 19,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Recommendation",
      "level": "Pilihan Ganda",
      "stimulusText": "Stop Cyberbullying on Social Media\n\nCyberbullying has become a serious threat among teenagers in the digital era. Unlike traditional bullying, online harassment can happen 24 hours a day and reach a wide audience within seconds, causing severe psychological distress to victims.\n\nFirst, hurtful comments and rumor-spreading online can lead to anxiety, depression, and low self-esteem. Victims often feel isolated and afraid to attend school.\n\nSecond, digital content is permanent. Once an insulting post or photo is uploaded, it leaves a lasting digital footprint that can harm both the victim and the perpetrator's future reputation.\n\nTherefore, students should think twice before posting anything online. Schools and parents must also actively educate teenagers about digital empathy, and anyone witnessing cyberbullying ought to report it immediately rather than sharing it.",
      "question": "What should someone do if they witness cyberbullying according to the text?",
      "options": {
        "A": "Share the post to make it viral",
        "B": "Report it immediately instead of spreading it further",
        "C": "Write more insulting comments to the victim",
        "D": "Ignore the situation completely and laugh",
        "E": "Create a fake account to join the harassment"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-20",
      "no": 20,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Modal Verbs",
      "level": "Pilihan Ganda",
      "stimulusText": "Stop Cyberbullying on Social Media\n\nCyberbullying has become a serious threat among teenagers in the digital era. Unlike traditional bullying, online harassment can happen 24 hours a day and reach a wide audience within seconds, causing severe psychological distress to victims.\n\nFirst, hurtful comments and rumor-spreading online can lead to anxiety, depression, and low self-esteem. Victims often feel isolated and afraid to attend school.\n\nSecond, digital content is permanent. Once an insulting post or photo is uploaded, it leaves a lasting digital footprint that can harm both the victim and the perpetrator's future reputation.\n\nTherefore, students should think twice before posting anything online. Schools and parents must also actively educate teenagers about digital empathy, and anyone witnessing cyberbullying ought to report it immediately rather than sharing it.",
      "question": "Which modal verbs are used in the last paragraph to express recommendation?",
      "options": {
        "A": "can and may",
        "B": "should, must, and ought to",
        "C": "would and could",
        "D": "might and shall",
        "E": "used to and dare"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-21",
      "no": 21,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Main Issue",
      "level": "Pilihan Ganda",
      "stimulusText": "Reduce Plastic Waste at School\n\nEvery day, hundreds of single-use plastic bottles and food wrappers are discarded in school trash bins. Since plastic takes hundreds of years to decompose, this habit contributes significantly to environmental pollution.\n\nMoreover, burning plastic waste releases toxic chemicals into the air, endangering the respiratory health of students and teachers around the school area.\n\nTo solve this problem, all students must bring their own reusable tumblers and lunch boxes from home. Furthermore, the school cafeteria ought to stop providing plastic straws and bags, and student organizations should launch regular eco-friendly campaigns.",
      "question": "What is the main issue addressed in the text?",
      "options": {
        "A": "The high cost of healthy food in the school cafeteria",
        "B": "The environmental and health hazards of single-use plastic waste at school",
        "C": "The lack of trash bins in classrooms",
        "D": "The prohibition of bringing lunch from home",
        "E": "The benefits of burning plastic waste in the schoolyard"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-22",
      "no": 22,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Detailed Information",
      "level": "Pilihan Ganda",
      "stimulusText": "Reduce Plastic Waste at School\n\nEvery day, hundreds of single-use plastic bottles and food wrappers are discarded in school trash bins. Since plastic takes hundreds of years to decompose, this habit contributes significantly to environmental pollution.\n\nMoreover, burning plastic waste releases toxic chemicals into the air, endangering the respiratory health of students and teachers around the school area.\n\nTo solve this problem, all students must bring their own reusable tumblers and lunch boxes from home. Furthermore, the school cafeteria ought to stop providing plastic straws and bags, and student organizations should launch regular eco-friendly campaigns.",
      "question": "What happens when plastic waste is burned according to the second paragraph?",
      "options": {
        "A": "It turns into fertile compost for school gardens.",
        "B": "It emits poisonous gases that harm respiratory health.",
        "C": "It completely disappears without leaving any residue.",
        "D": "It purifies the surrounding air quality.",
        "E": "It reduces the amount of carbon emissions."
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-23",
      "no": 23,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Recommendation",
      "level": "Pilihan Ganda",
      "stimulusText": "Reduce Plastic Waste at School\n\nEvery day, hundreds of single-use plastic bottles and food wrappers are discarded in school trash bins. Since plastic takes hundreds of years to decompose, this habit contributes significantly to environmental pollution.\n\nMoreover, burning plastic waste releases toxic chemicals into the air, endangering the respiratory health of students and teachers around the school area.\n\nTo solve this problem, all students must bring their own reusable tumblers and lunch boxes from home. Furthermore, the school cafeteria ought to stop providing plastic straws and bags, and student organizations should launch regular eco-friendly campaigns.",
      "question": "Which of the following is recommended for students in the text?",
      "options": {
        "A": "Buying bottled drinks every break time",
        "B": "Bringing reusable tumblers and lunch boxes from home",
        "C": "Burning plastic wrappers behind the school building",
        "D": "Throwing plastic bags into the river",
        "E": "Avoiding the school cafeteria altogether"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-24",
      "no": 24,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Vocabulary",
      "level": "Pilihan Ganda",
      "stimulusText": "Reduce Plastic Waste at School\n\nEvery day, hundreds of single-use plastic bottles and food wrappers are discarded in school trash bins. Since plastic takes hundreds of years to decompose, this habit contributes significantly to environmental pollution.\n\nMoreover, burning plastic waste releases toxic chemicals into the air, endangering the respiratory health of students and teachers around the school area.\n\nTo solve this problem, all students must bring their own reusable tumblers and lunch boxes from home. Furthermore, the school cafeteria ought to stop providing plastic straws and bags, and student organizations should launch regular eco-friendly campaigns.",
      "question": "The word \"discarded\" in paragraph 1 has a similar meaning to ....",
      "options": {
        "A": "collected",
        "B": "thrown away",
        "C": "recycled",
        "D": "purchased",
        "E": "preserved"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-25",
      "no": 25,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Conjunction",
      "level": "Pilihan Ganda",
      "stimulusText": "Reduce Plastic Waste at School\n\nEvery day, hundreds of single-use plastic bottles and food wrappers are discarded in school trash bins. Since plastic takes hundreds of years to decompose, this habit contributes significantly to environmental pollution.\n\nMoreover, burning plastic waste releases toxic chemicals into the air, endangering the respiratory health of students and teachers around the school area.\n\nTo solve this problem, all students must bring their own reusable tumblers and lunch boxes from home. Furthermore, the school cafeteria ought to stop providing plastic straws and bags, and student organizations should launch regular eco-friendly campaigns.",
      "question": "What is the function of the word \"Furthermore\" in the third paragraph?",
      "options": {
        "A": "To show a contrast between two opposite ideas",
        "B": "To add another supporting recommendation",
        "C": "To indicate the cause of an event",
        "D": "To express doubt about the previous sentence",
        "E": "To conclude a narrative story"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-26",
      "no": 26,
      "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
      "subtopik": "Fact-Checking",
      "level": "Pilihan Ganda",
      "question": "Before sharing a sensational news article from an unfamiliar website on a class group chat, what is the wisest digital literacy action to take?",
      "options": {
        "A": "Forward it immediately so everyone knows first",
        "B": "Verify the information using credible news outlets and fact-checking platforms",
        "C": "Change the headline to make it even more dramatic",
        "D": "Assume it is true simply because it has many likes",
        "E": "Tag all teachers and friends without reading the full article"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-27",
      "no": 27,
      "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
      "subtopik": "Data Privacy",
      "level": "Pilihan Ganda",
      "question": "Which of the following practices helps protect your personal data privacy on social media?",
      "options": {
        "A": "Posting photos of your national ID card and home address publicly",
        "B": "Using the same simple password for every online account",
        "C": "Enabling two-factor authentication (2FA) and customizing privacy settings",
        "D": "Clicking suspicious links sent by unknown accounts",
        "E": "Sharing your one-time password (OTP) code with online acquaintances"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-28",
      "no": 28,
      "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
      "subtopik": "Digital Footprint",
      "level": "Pilihan Ganda",
      "question": "What is meant by a \"digital footprint\"?",
      "options": {
        "A": "A step-counting application installed on a smartphone",
        "B": "The trail of data and online activities a person leaves behind on the internet",
        "C": "The physical mark left on a touchscreen device",
        "D": "A software tool used to delete viruses from a computer",
        "E": "An offline document stored on a local hard drive"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-29",
      "no": 29,
      "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
      "subtopik": "Netiquette",
      "level": "Pilihan Ganda",
      "question": "Which sentence demonstrates good netiquette in an online discussion forum?",
      "options": {
        "A": "TYPING IN ALL CAPITAL LETTERS TO SHOW ANGER",
        "B": "Respecting differing viewpoints and using polite, constructive language",
        "C": "Mocking other participants' grammar mistakes publicly",
        "D": "Spamming unrelated advertisements in the comment section",
        "E": "Copying someone else's article without giving proper credit"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-30",
      "no": 30,
      "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
      "subtopik": "Phishing",
      "level": "Pilihan Ganda",
      "question": "An email claiming you won a luxury smartphone and asking you to enter your bank PIN on an unfamiliar link is a classic example of ....",
      "options": {
        "A": "phishing",
        "B": "cloud computing",
        "C": "digital archiving",
        "D": "open-source coding",
        "E": "software updating"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-31",
      "no": 31,
      "topik": "Analytical Exposition Text",
      "subtopik": "Conjunction",
      "level": "Pilihan Ganda",
      "question": "Many vocational students take part-time internships _____ they can gain real industry experience before graduating.\nChoose the correct conjunction to complete the sentence.",
      "options": {
        "A": "because of",
        "B": "so that",
        "C": "despite",
        "D": "due to",
        "E": "however"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-32",
      "no": 32,
      "topik": "Analytical Exposition Text",
      "subtopik": "Causal Conjunction",
      "level": "Pilihan Ganda",
      "question": "The outdoor sports event had to be postponed _____ the heavy torrential rain.\nChoose the grammatically correct linker.",
      "options": {
        "A": "because",
        "B": "due to",
        "C": "since",
        "D": "although",
        "E": "therefore"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-33",
      "no": 33,
      "topik": "Analytical Exposition Text",
      "subtopik": "Causal Conjunction",
      "level": "Pilihan Ganda",
      "question": "Plastic waste clogs drainage systems; _____, many urban areas suffer from severe flooding during the rainy season.\nWhich transitional word best fits the blank?",
      "options": {
        "A": "nevertheless",
        "B": "consequently",
        "C": "on the other hand",
        "D": "whereas",
        "E": "in contrast"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-34",
      "no": 34,
      "topik": "Analytical Exposition Text",
      "subtopik": "Simple Present Tense",
      "level": "Pilihan Ganda",
      "question": "Which of the following sentences uses the Simple Present Tense correctly for an exposition text?",
      "options": {
        "A": "Regular exercise reduce the risk of chronic diseases.",
        "B": "Regular exercise reduces the risk of chronic diseases.",
        "C": "Regular exercise reduced the risk of chronic diseases yesterday.",
        "D": "Regular exercise is reducing the risk last week.",
        "E": "Regular exercise will reduced the risk of chronic diseases."
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-35",
      "no": 35,
      "topik": "Analytical Exposition Text",
      "subtopik": "Mental Verb",
      "level": "Pilihan Ganda",
      "question": "Identify the mental verb in the following sentence:\n\"Many educators believe that critical thinking is essential for modern learners.\"",
      "options": {
        "A": "educators",
        "B": "believe",
        "C": "critical",
        "D": "essential",
        "E": "learners"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-36",
      "no": 36,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Passive Voice",
      "level": "Pilihan Ganda",
      "question": "Choose the best Passive Voice form to complete the recommendation sentence:\n\"Personal passwords _____ with anyone, including close friends.\"",
      "options": {
        "A": "must not share",
        "B": "must not be shared",
        "C": "must not sharing",
        "D": "must not shared",
        "E": "must not to be shared"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-37",
      "no": 37,
      "topik": "Analytical Exposition Text",
      "subtopik": "Text Organization",
      "level": "Pilihan Ganda",
      "question": "Arrange the following jumbled sentences into a coherent Analytical Exposition paragraph!\n(1) First, reading books regularly expands our vocabulary and improves writing skills.\n(2) Therefore, cultivating a daily reading habit brings immense intellectual benefits.\n(3) Reading is one of the most rewarding activities for personal growth.\n(4) Second, it stimulates imagination and strengthens analytical thinking.\nThe correct arrangement is ....",
      "options": {
        "A": "(3) – (1) – (4) – (2)",
        "B": "(1) – (3) – (4) – (2)",
        "C": "(3) – (2) – (1) – (4)",
        "D": "(2) – (1) – (4) – (3)",
        "E": "(4) – (1) – (3) – (2)"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-38",
      "no": 38,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Supporting Argument",
      "level": "Pilihan Ganda",
      "question": "Read the thesis statement below!\n\"Public transportation should be improved to reduce traffic congestion in big cities.\"\nWhich sentence is the most relevant supporting argument for this thesis?",
      "options": {
        "A": "Private luxury cars are becoming more expensive every year.",
        "B": "Reliable and affordable buses encourage commuters to leave their private vehicles at home, decreasing road density.",
        "C": "Many people enjoy listening to music while driving alone.",
        "D": "City parks need more trees and benches for visitors.",
        "E": "Bicycle lanes are rarely used during heavy storms."
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-39",
      "no": 39,
      "topik": "Hortatory Exposition Text",
      "subtopik": "Recommendation",
      "level": "Pilihan Ganda",
      "question": "Which closing sentence indicates that a text belongs to Hortatory Exposition rather than Analytical Exposition?",
      "options": {
        "A": "In conclusion, renewable energy is clearly the cleanest power source available today.",
        "B": "From the facts above, it is evident that reading improves brain function.",
        "C": "Therefore, the government ought to enforce stricter regulations on industrial waste disposal.",
        "D": "Thus, time management is undeniably a key factor in student success.",
        "E": "Based on those reasons, air pollution remains a major global challenge."
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "bing-40",
      "no": 40,
      "topik": "Digital Literacy & Social Media Ethics (Netiquette)",
      "subtopik": "Agreeing",
      "level": "Pilihan Ganda",
      "question": "Ari: \"I think we should verify this viral news before posting it on our school forum.\"\nBima: \"_____. Spreading unverified news can damage our school's credibility.\"\nWhich response best completes the dialogue?",
      "options": {
        "A": "I totally disagree with your caution",
        "B": "That's a very sensible point; let's check the official source first",
        "C": "Why bother checking when everyone already shared it?",
        "D": "I don't care whether the news is fake or real",
        "E": "You are overreacting about a simple post"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    }
  ],
  "mata-pelajaran-pilihan": [
    {
      "id": "toi-1",
      "no": 1,
      "topik": "Design Thinking dan Kendali Elektronika",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam merancang prototipe sistem penyortir buah otomatis berbasis Kecerdasan Artifisial menggunakan pendekatan Design Thinking, langkah awal yang harus dilakukan tim pengembang sebelum menentukan komponen elektronika adalah ....",
      "options": {
        "A": "langsung membeli kamera resolusi tinggi dan motor servo",
        "B": "melakukan observasi dan wawancara untuk memahami kebutuhan petani (empathize)",
        "C": "menulis kode program pengenalan warna buah secara lengkap",
        "D": "membuat kemasan kotak kontrol dari bahan akrilik",
        "E": "menguji kecepatan konveyor pada beban maksimal"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-2",
      "no": 2,
      "topik": "Design Thinking dan Kendali Elektronika",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Sebuah sistem kendali pendingin ruang server menggunakan sensor suhu untuk memantau kondisi ruangan secara terus-menerus dan menyesuaikan kecepatan kipas secara otomatis agar suhu tetap 20 °C. Sistem kendali elektronika tersebut termasuk jenis ....",
      "options": {
        "A": "sistem kendali lup terbuka (open-loop control system)",
        "B": "sistem kendali manual tanpa sensor",
        "C": "sistem kendali lup tertutup (closed-loop control system)",
        "D": "sistem kendali searah tanpa umpan balik",
        "E": "sistem kendali sakelar mekanik konvensional"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-3",
      "no": 3,
      "topik": "Design Thinking dan Kendali Elektronika",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pada prototipe tempat sampah pintar yang dapat membuka tutupnya secara otomatis ketika kamera KA mendeteksi tangan manusia mendekat, komponen yang berfungsi sebagai aktuator adalah ....",
      "options": {
        "A": "modul kamera OV2640",
        "B": "sensor ultrasonik HC-SR04",
        "C": "motor servo yang menggerakkan engsel tutup",
        "D": "kabel jumper penghubung papan sirkuit",
        "E": "baterai litium sebagai sumber tegangan"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-4",
      "no": 4,
      "topik": "Design Thinking dan Kendali Elektronika",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Alasan utama mikrokontroler seperti ESP32 sangat tepat dipilih dalam pembuatan prototipe kendali berbasis KA dan Internet of Things (IoT) adalah ....",
      "options": {
        "A": "membutuhkan pendingin cair berukuran besar agar tidak panas",
        "B": "sudah dilengkapi prosesor, memori, pin I/O, serta modul Wi-Fi/Bluetooth terintegrasi dalam satu papan",
        "C": "hanya dapat bekerja apabila terhubung ke komputer desktop secara terus-menerus",
        "D": "tidak memerlukan catu daya listrik saat mengendalikan relai",
        "E": "hanya mampu memproses sinyal analog tanpa dukungan sinyal digital"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-5",
      "no": 5,
      "topik": "Design Thinking dan Kendali Elektronika",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam perancangan prototipe kendali kecepatan motor DC menggunakan mikrokontroler, pin keluaran yang digunakan untuk mengatur variasi kecepatan putaran motor secara halus adalah pin dengan fitur ....",
      "options": {
        "A": "Analog to Digital Converter (ADC)",
        "B": "Pulse Width Modulation (PWM)",
        "C": "Reset (RST)",
        "D": "Ground (GND)",
        "E": "Voltage Reference (AREF)"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-6",
      "no": 6,
      "topik": "Design Thinking dan Kendali Elektronika",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang siswa merancang prototipe palang pintu parkir otomatis berbasis pengenalan pelat nomor. Mikrokontroler bertugas menerima sinyal hasil verifikasi dari modul kamera KA untuk menyalakan lampu hijau dan menggerakkan motor palang. Fungsi mikrokontroler pada sistem tersebut adalah sebagai ....",
      "options": {
        "A": "penyearah tegangan listrik bolak-balik",
        "B": "unit pemroses dan pengendali logika aktuator berdasarkan sinyal masukan",
        "C": "media penyimpanan awan (cloud server) berkapasitas terabita",
        "D": "sensor optik penangkap citra pelat nomor kendaraan",
        "E": "penstabil frekuensi jala-jala listrik PLN"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-7",
      "no": 7,
      "topik": "Design Thinking dan Kendali Elektronika",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Ketika menghubungkan sensor suhu analog (seperti LM35) ke papan mikrokontroler Arduino Uno agar nilai suhunya dapat dibaca oleh program, kaki keluaran sinyal sensor harus dihubungkan ke pin ....",
      "options": {
        "A": "pin Analog Input (A0–A5)",
        "B": "pin Reset (RESET)",
        "C": "pin Tegangan Referensi 3.3V",
        "D": "pin Ground (GND)",
        "E": "pin Komunikasi TX/RX"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-8",
      "no": 8,
      "topik": "Design Thinking dan Kendali Elektronika",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pada tahap pengujian prototipe (Test) alat pemilah sampah logam dan non-logam berbasis mikrokontroler, ditemukan motor servo sering bergetar tidak menentu saat bekerja bersamaan dengan relai. Langkah perbaikan teknis yang paling tepat adalah ....",
      "options": {
        "A": "menghapus seluruh baris program pada fungsi loop()",
        "B": "memisahkan jalur catu daya motor servo dari pin 5V mikrokontroler serta menyatukan jalur Ground",
        "C": "mengganti kabel data USB dengan kabel yang lebih panjang",
        "D": "mengubah pin output motor servo menjadi pin input analog",
        "E": "menurunkan tegangan suplai utama menjadi 1,5 Volt"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-9",
      "no": 9,
      "topik": "Berpikir Komputasional dan Algoritma",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Untuk mengatasi masalah kemacetan lalu lintas di persimpangan jalan raya yang kompleks, tim teknisi memecah permasalahan menjadi beberapa bagian kecil: analisis volume kendaraan per jalur, durasi lampu merah, perilaku pejalan kaki, dan kondisi cuaca. Penerapan pilar berpikir komputasional pada kegiatan tersebut adalah ....",
      "options": {
        "A": "abstraksi",
        "B": "algoritma",
        "C": "dekomposisi",
        "D": "pengenalan pola",
        "E": "enkripsi data"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-10",
      "no": 10,
      "topik": "Berpikir Komputasional dan Algoritma",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang operator mesin industri mengamati bahwa setiap kali suhu oli hidrolik melebihi 75 °C dan getaran motor meningkat, mesin akan mengalami henti mendadak dalam waktu 15 menit. Kemampuan mengenali kesamaan gejala sebelum kerusakan terjadi merupakan penerapan pilar ....",
      "options": {
        "A": "dekomposisi masalah",
        "B": "pengenalan pola (pattern recognition)",
        "C": "abstraksi data",
        "D": "pengurutan rekursif",
        "E": "perancangan antarmuka"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-11",
      "no": 11,
      "topik": "Berpikir Komputasional dan Algoritma",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam membuat sistem navigasi transportasi umum berbasis aplikasi, pengembang hanya menampilkan rute jalur, nama halte, dan estimasi waktu tempuh, sementara bentuk bangunan di pinggir jalan dan warna pepohonan tidak ditampilkan. Proses penyaringan informasi tersebut merupakan konsep ....",
      "options": {
        "A": "abstraksi",
        "B": "dekomposisi",
        "C": "algoritma",
        "D": "kompilasi",
        "E": "iterasi"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-12",
      "no": 12,
      "topik": "Berpikir Komputasional dan Algoritma",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Urutan langkah-langkah logis, terstruktur, dan sistematis yang disusun untuk menyelesaikan suatu permasalahan komputasi dari keadaan awal hingga mencapai tujuan disebut ....",
      "options": {
        "A": "abstraksi",
        "B": "dekomposisi",
        "C": "algoritma",
        "D": "spesifikasi",
        "E": "kalibrasi"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-13",
      "no": 13,
      "topik": "Berpikir Komputasional dan Algoritma",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam kehidupan sehari-hari, aplikasi pemutar musik atau platform belanja daring secara otomatis merekomendasikan lagu maupun produk yang sesuai dengan minat pengguna. Cara kerja sistem KA pada fenomena tersebut didasarkan pada ....",
      "options": {
        "A": "pengenalan pola dari riwayat interaksi dan preferensi pengguna sebelumnya",
        "B": "pemilihan produk secara acak tanpa mempertimbangkan data pengguna",
        "C": "pengaturan manual oleh operator manusia untuk setiap akun pengguna",
        "D": "penghapusan seluruh riwayat pencarian setiap kali aplikasi dibuka",
        "E": "penggunaan sensor suhu pada layar ponsel pintar pengguna"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-14",
      "no": 14,
      "topik": "Berpikir Komputasional dan Algoritma",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Terdapat daftar berisi 10.000 nomor induk siswa yang sudah tersusun urut dari kecil ke besar. Jika dibandingkan antara algoritma Linear Search dan Binary Search untuk mencari satu nomor tertentu, pernyataan analisis yang paling tepat berdasarkan kompleksitas waktu adalah ....",
      "options": {
        "A": "Linear Search lebih cepat karena memeriksa setiap elemen satu per satu dari awal",
        "B": "Binary Search jauh lebih cepat karena membagi ruang pencarian menjadi dua bagian pada setiap langkah",
        "C": "keduanya membutuhkan jumlah langkah maksimal yang sama persis",
        "D": "Binary Search tidak dapat digunakan pada data yang sudah terurut",
        "E": "Linear Search membutuhkan kapasitas memori sepuluh kali lipat lebih besar"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-15",
      "no": 15,
      "topik": "Berpikir Komputasional dan Algoritma",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Sebuah fungsi algoritma pemrosesan pohon keputusan (decision tree) pada sistem AI memanggil dirinya sendiri secara berulang untuk menelusuri cabang-cabang data hingga mencapai titik simpul akhir (base case). Teknik algoritma yang digunakan tersebut adalah ....",
      "options": {
        "A": "pengurutan gelembung (bubble sort)",
        "B": "pencarian beruntun (sequential search)",
        "C": "rekursi (recursion)",
        "D": "pencabangan tunggal",
        "E": "pemrosesan analog"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-16",
      "no": 16,
      "topik": "Berpikir Komputasional dan Algoritma",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Ketika menjalankan algoritma pengurutan data berjumlah jutaan baris pada sistem berbasis mikroprosesor, faktor kompleksitas ruang (space complexity) sangat penting diperhatikan karena berkaitan langsung dengan ....",
      "options": {
        "A": "besar kapasitas memori utama (RAM) yang dibutuhkan selama algoritma dieksekusi",
        "B": "luas ukuran fisik meja kerja tempat meletakkan komputer",
        "C": "panjang kabel jaringan internet yang terhubung ke server",
        "D": "tegangan listrik AC yang masuk ke adaptor komputer",
        "E": "resolusi layar monitor yang digunakan operator"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-17",
      "no": 17,
      "topik": "Kecerdasan Artifisial",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Prinsip dasar sistem Kecerdasan Artifisial (AI) dalam mengenali pola tulisan tangan atau objek gambar pada tahap pelatihan (training) adalah ....",
      "options": {
        "A": "menghafal satu gambar tunggal tanpa variasi apa pun",
        "B": "mempelajari fitur-fitur khas dari sekumpulan besar data latih berlabel untuk membangun model matematis",
        "C": "mengubah seluruh gambar menjadi sinyal suara berfrekuensi tinggi",
        "D": "menghapus piksel tepi gambar agar ukuran berkas menjadi nol",
        "E": "menunggu perintah manual dari pengguna setiap kali gambar baru muncul"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-18",
      "no": 18,
      "topik": "Kecerdasan Artifisial",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Penerapan prinsip pengenalan pola AI pada layanan surat elektronik (email) yang membantu pengguna terhindar dari pesan penipuan atau iklan tidak diinginkan adalah fitur ....",
      "options": {
        "A": "pengaturan ukuran huruf otomatis",
        "B": "penyaring pesan sampah (spam filter)",
        "C": "penghapus kontak otomatis",
        "D": "pengubah format dokumen PDF",
        "E": "penjadwal pengiriman berkas"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-19",
      "no": 19,
      "topik": "Kecerdasan Artifisial",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Di jalur produksi pabrik otomasi industri, kamera berkecepatan tinggi terhubung dengan sistem KA untuk mendeteksi botol minuman yang tutupnya miring atau retak secara otomatis. Pemanfaatan KA tersebut termasuk dalam bidang ....",
      "options": {
        "A": "Computer Vision untuk inspeksi kendali mutu (quality control)",
        "B": "Natural Language Processing untuk penerjemahan dokumen",
        "C": "Speech Synthesis untuk pengumuman pengeras suara pabrik",
        "D": "Recommender System untuk pemasaran daring",
        "E": "Sentiment Analysis untuk ulasan pelanggan"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-20",
      "no": 20,
      "topik": "Kecerdasan Artifisial",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Aplikasi peta digital di ponsel pintar mampu memprediksi rute tercepat dan memberikan peringatan kemacetan secara waktu nyata (real-time). Sistem KA melakukan hal tersebut dengan cara ....",
      "options": {
        "A": "mengambil foto satelit baru setiap satu detik secara manual",
        "B": "menganalisis pola pergerakan data lokasi anonim dari banyak pengguna jalan secara bersamaan",
        "C": "menghitung jumlah kendaraan yang terparkir di dalam garasi rumah",
        "D": "mematikan lampu lalu lintas di seluruh persimpangan kota",
        "E": "mengandalkan laporan tertulis dari petugas pos polisi"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-21",
      "no": 21,
      "topik": "Kecerdasan Artifisial",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Fitur buka kunci layar ponsel menggunakan pemindaian wajah (Face Unlock) tetap dapat mengenali pemiliknya meskipun menggunakan kacamata atau berada di ruangan yang agak redup. Hal ini menunjukkan bahwa sistem pengenalan pola AI bekerja dengan ....",
      "options": {
        "A": "mencocokkan struktur fitur geometri wajah utama, bukan sekadar kesamaan piksel warna permukaan",
        "B": "mengukur suhu tubuh pengguna melalui layar sentuh ponsel",
        "C": "mendeteksi detak jantung pengguna dari jarak jauh",
        "D": "menyamakan seluruh wajah manusia yang memiliki warna kulit serupa",
        "E": "membaca kata sandi suara secara diam-diam"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-22",
      "no": 22,
      "topik": "Kecerdasan Artifisial",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Apabila sebuah model AI dilatih menggunakan data gambar kucing yang semuanya berwarna putih, maka saat diuji dengan gambar kucing berwarna hitam model tersebut gagal mengenalinya. Penyebab utama kegagalan pengenalan pola tersebut adalah ....",
      "options": {
        "A": "kecepatan prosesor komputer terlalu tinggi",
        "B": "kurangnya keberagaman pada data latih (dataset bias / overfitting)",
        "C": "ukuran layar monitor terlalu lebar",
        "D": "kapasitas penyimpanan harddisk terlalu kosong",
        "E": "penggunaan kabel jaringan serat optik"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-23",
      "no": 23,
      "topik": "Kecerdasan Artifisial",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Sistem rumah pintar (smart home) memungkinkan penghuni menyalakan lampu atau pendingin ruangan hanya dengan mengucapkan kalimat perintah suara. Teknologi pemanfaatan suara oleh sistem KA pada perangkat tersebut dikenal sebagai ....",
      "options": {
        "A": "Speech Recognition (pengenalan ucapan)",
        "B": "Optical Character Recognition (OCR)",
        "C": "Image Segmentation",
        "D": "Thermal Imaging",
        "E": "Barcode Scanning"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-24",
      "no": 24,
      "topik": "Kecerdasan Artifisial",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam dunia medis modern, sistem KA dimanfaatkan untuk membantu dokter mendeteksi tanda-tanda kelainan paru-paru melalui hasil foto rontgen dada secara cepat. Contoh pemanfaatan tersebut merupakan pengolahan data berbasis ....",
      "options": {
        "A": "citra medis digital menggunakan algoritma Deep Learning / Computer Vision",
        "B": "gelombang ultrasonik suara detak jantung pasien",
        "C": "tekanan darah manual melalui manset lengan",
        "D": "riwayat pembayaran administrasi rumah sakit",
        "E": "sinyal gelombang radio frekuensi rendah"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-25",
      "no": 25,
      "topik": "Kecerdasan Artifisial",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Sebuah perusahaan otomasi membutuhkan tenaga ahli yang bertugas mengumpulkan, membersihkan, melatih model pengenalan pola citra, serta mengintegrasikan algoritma kecerdasan artifisial ke dalam sistem kendali robotik. Profesi yang paling sesuai dengan deskripsi pekerjaan tersebut adalah ....",
      "options": {
        "A": "Machine Learning / AI Engineer",
        "B": "Teknisi Instalasi Jaringan Listrik Tegangan Tinggi",
        "C": "Administrator Pengarsipan Surat Menyurat",
        "D": "Operator Mesin Bubut Manual",
        "E": "Desainer Grafis Kemasan Cetak"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-26",
      "no": 26,
      "topik": "Kecerdasan Artifisial",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Di bidang pertanian presisi (smart farming), pesawat nirawak (drone) berkamera terbang di atas lahan perkebunan untuk memetakan bagian tanaman yang terserang hama berdasarkan perubahan warna daun. Manfaat utama sistem KA pengenalan pola citra tersebut adalah ....",
      "options": {
        "A": "penyemprotan pestisida dapat dilakukan secara tepat sasaran hanya pada area yang sakit",
        "B": "menggantikan seluruh fungsi sinar matahari bagi proses fotosintesis tanaman",
        "C": "mengubah jenis tanaman pangan menjadi tanaman keras secara otomatis",
        "D": "menghentikan pertumbuhan akar tanaman agar tidak menembus tanah",
        "E": "menghilangkan kebutuhan air irigasi pada musim kemarau"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-27",
      "no": 27,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam pemrograman mikrokontroler berbasis bahasa C/C++ (Arduino IDE), fungsi yang dieksekusi hanya satu kali saat perangkat pertama kali dinyalakan atau di-reset untuk mengatur mode pin I/O adalah ....",
      "options": {
        "A": "void loop()",
        "B": "void setup()",
        "C": "int main()",
        "D": "digitalWrite()",
        "E": "analogRead()"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-28",
      "no": 28,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan potongan kode program prototipe kendali kipas otomatis berikut:if (suhu > 30) { digitalWrite(pinKipas, HIGH); } else { digitalWrite(pinKipas, LOW); }Makna logika dari baris program tersebut adalah ....",
      "options": {
        "A": "kipas akan menyala terus-menerus meskipun suhu ruangan di bawah 30 °C",
        "B": "kipas akan menyala jika nilai suhu melebihi 30, dan mati jika suhu bernilai 30 atau kurang",
        "C": "kipas akan mati secara permanen apabila suhu mencapai 35 °C",
        "D": "sensor suhu akan dimatikan setiap kali kipas berputar",
        "E": "kipas berputar dengan kecepatan setengah dari kapasitas maksimal"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-29",
      "no": 29,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pada prototipe sistem peringatan dini banjir, sensor ketinggian air dihubungkan ke pin digital nomor 4 sebagai masukan data. Perintah inisialisasi yang tepat dituliskan di dalam blok setup()adalah ....",
      "options": {
        "A": "pinMode(4, OUTPUT);",
        "B": "pinMode(4, INPUT);",
        "C": "digitalWrite(4, HIGH);",
        "D": "analogWrite(4, 255);",
        "E": "Serial.begin(4);"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-30",
      "no": 30,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang siswa ingin menampilkan nilai pembacaan sensor cahaya dari mikrokontroler ke layar monitor komputer untuk memantau akurasi prototipe sebelum diintegrasikan ke model K",
      "options": {
        "A": "Perintah komunikasi yang harus diaktifkan pada program adalah ....A. Serial.begin(9600); dan Serial.println(nilaiSensor);",
        "B": "pinMode(LED_BUILTIN, OUTPUT);",
        "C": "delay(1000);",
        "D": "analogReference(DEFAULT);",
        "E": "tone(8, 440);"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-31",
      "no": 31,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam rangkaian catu daya DC linier yang digunakan untuk menyuplai prototipe sistem kendali, komponen yang berfungsi menurunkan tegangan listrik AC 220V dari jala-jala PLN menjadi tegangan AC 12V adalah ....",
      "options": {
        "A": "dioda bridge",
        "B": "kapasitor elektrolit",
        "C": "transformator (trafo) step-down",
        "D": "IC regulator 7805",
        "E": "resistor variabel"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-32",
      "no": 32,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Setelah tegangan AC diturunkan oleh transformator, tahap berikutnya pada rangkaian catu daya adalah mengubah arus bolak-balik (AC) menjadi arus searah (DC) menggunakan rangkaian penyearah jembatan (bridge rectifier) yang tersusun atas ....",
      "options": {
        "A": "2 buah transistor NPN",
        "B": "4 buah dioda penyearah",
        "C": "3 buah induktor ferit",
        "D": "4 buah kapasitor keramik",
        "E": "2 buah sekering kaca"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-33",
      "no": 33,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Tegangan DC yang keluar dari rangkaian dioda penyearah masih memiliki riak gelombang (ripple) yang besar. Komponen yang dipasang paralel pada keluaran penyearah untuk menyaring dan meratakan riak tegangan tersebut adalah ....",
      "options": {
        "A": "kapasitor elektrolit (elko) berkapasitas besar",
        "B": "dioda pemancar cahaya (LED)",
        "C": "sakelar tekan (push button)",
        "D": "transformator step-up",
        "E": "potensiometer geser"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-34",
      "no": 34,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Prototipe sistem kendali menggunakan mikrokontroler yang membutuhkan tegangan kerja stabil sebesar +5 Volt DC, sedangkan tegangan setelah filter kapasitor terukur sebesar 12 Volt DC. Komponen IC regulator tegangan yang paling tepat dipasang agar keluaran catu daya menjadi +5 Volt DC stabil adalah ....",
      "options": {
        "A": "IC LM7805",
        "B": "IC LM7812",
        "C": "IC LM7905",
        "D": "IC NE555",
        "E": "IC LM358"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-35",
      "no": 35,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Apabila sebuah IC regulator tegangan linear (seperti LM7805) harus menurunkan tegangan masukan 15V menjadi 5V dengan arus beban yang cukup besar, komponen mekanik tambahan yang wajib dipasang pada badan IC regulator agar tidak rusak akibat panas berlebih adalah ....",
      "options": {
        "A": "pendingin aluminium (heatsink)",
        "B": "kumparan kawat tembaga",
        "C": "sakelar pemutus arus otomatis",
        "D": "baterai cadangan koin",
        "E": "antena pemancar sinyal"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-36",
      "no": 36,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pada pengujian rangkaian catu daya DC, tegangan keluaran setelah melewati kapasitor filter terukur baik, namun saat diukur pada pin keluaran IC regulator 7805 tegangannya bernilai 0 Volt. Kemungkinan penyebab kerusakan tersebut adalah ....",
      "options": {
        "A": "kabel steker PLN belum dicolokkan ke stopkontak",
        "B": "kumparan primer transformator putus total",
        "C": "IC regulator 7805 mengalami kerusakan atau jalur Ground regulator terputus",
        "D": "kapasitor filter memiliki kapasitas terlalu besar",
        "E": "lampu indikator daya berwarna hijau terlalu terang"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-37",
      "no": 37,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Urutan aliran proses konversi daya listrik pada rangkaian catu daya DC teregulasi dari sumber jala-jala PLN hingga siap digunakan oleh mikrokontroler yang paling tepat adalah ....",
      "options": {
        "A": "Penyearah → Trafo Step-Down → Regulator → Filter → Beban",
        "B": "Trafo Step-Down → Penyearah (Rectifier) → Filter (Kapasitor) → Regulator → Beban",
        "C": "Filter → Regulator → Trafo Step-Down → Penyearah → Beban",
        "D": "Regulator → Filter → Penyearah → Trafo Step-Down → Beban",
        "E": "Trafo Step-Down → Filter → Regulator → Penyearah → Beban"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-38",
      "no": 38,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "PGK",
      "question": "(Pilihan Ganda Kompleks) Dalam merancang sistem catu daya untuk prototipe otomasi yang menggabungkan mikrokontroler (5V) dan motor aktuator DC (12V), pernyataan teknis berikut yangbenar adalah .... (Pilih lebih dari satu jawaban)",
      "options": {
        "A": "diperlukan regulasi tegangan terpisah antara jalur logika mikrokontroler (5V) dan jalur daya motor (12V)",
        "B": "jalur referensi tegangan nol (Ground) antara catu daya 5V dan 12V harus dihubungkan bersama agar sinyal kendali terbaca akurat",
        "C": "motor aktuator DC berdaya besar sebaiknya disuplai langsung dari pin output digital mikrokontroler tanpa penguat",
        "D": "dioda pengaman (flyback diode) perlu dipasang paralel pada beban induktif seperti relai/motor untuk meredam lonjakan tegangan balik",
        "E": "kapasitor filter dipasang secara seri dengan beban agar arus listrik berhenti mengalir"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A,B,D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-39",
      "no": 39,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "PGK",
      "question": "(Pilihan Ganda Kompleks) Perhatikan karakteristik perbedaan antara Catu Daya Linier (Linear Power Supply) dan Catu Daya Pensakelaran (SMPS / Switching Power Supply)berikut! Pernyataan yang tepat adalah .... (Pilih lebih dari satu jawaban)",
      "options": {
        "A": "catu daya linier menggunakan transformator besi berfrekuensi rendah (50/60 Hz) sehingga ukurannya cenderung lebih berat dan besar",
        "B": "SMPS memiliki efisiensi daya yang lebih tinggi dan ukuran lebih ringkas dibandingkan catu daya linier pada daya yang sama",
        "C": "catu daya linier tidak memerlukan komponen penyearah dioda maupun kapasitor filter",
        "D": "SMPS bekerja dengan mengubah tegangan DC menjadi gelombang berfrekuensi tinggi sebelum diturunkan melalui trafo ferit kecil",
        "E": "catu daya linier menghasilkan panas lebih sedikit dibandingkan SMPS saat menurunkan selisih tegangan yang besar"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A,B,D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "toi-40",
      "no": 40,
      "topik": "Pemrograman dan Catu Daya",
      "subtopik": "",
      "level": "PGK",
      "question": "(Pilihan Ganda Kompleks) Saat melakukan pemeriksaan keamanan dan kelayakan catu daya sebelum dihubungkan ke modul kamera KA dan mikrokontroler yang sensitif terhadap tegangan berlebih, langkah pengujian yang wajib dilakukan teknisi adalah .... (Pilih lebih dari satu jawaban)",
      "options": {
        "A": "mengukur tegangan keluaran tanpa beban menggunakan multimeter digital untuk memastikan nilainya sesuai spesifikasi (misal 5,0V ± 5%)",
        "B": "memastikan polaritas kutub positif (+Vcc) dan kutub negatif (GND) tidak terbalik sebelum dihubungkan ke papan mikrokontroler",
        "C": "memasang sekering (fuse) pengaman arus berlebih pada sisi masukan catu daya",
        "D": "menghubungkan langsung kabel keluaran trafo AC 12V ke pin 5V mikrokontroler tanpa penyearah",
        "E": "melepas seluruh kapasitor filter agar tegangan keluaran berdenyut tajam"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A,B,C.",
      "hints": [],
      "keyTerms": []
    }
  ],
  "kreativitas-inovasi-kewirausahaan": [
    {
      "id": "pkk-1",
      "no": 1,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Istilah entrepreneur pertama kali diperkenalkan pada awal abad ke-18 oleh seorang ekonom berkebangsaan Prancis yang bernama ....",
      "options": {
        "A": "Joseph Schumpeter",
        "B": "Richard Cantillon",
        "C": "William Bygrave",
        "D": "Thomas W. Zimmerer",
        "E": "Stephen Covey"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-2",
      "no": 2,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Menurut Joseph Schumpeter, seorang wirausaha adalah inovator yang melakukan berbagai perubahan di pasar melalui penggabungan hal-hal baru, salah satunya adalah ....",
      "options": {
        "A": "mempertahankan metode produksi lama tanpa perubahan",
        "B": "memperkenalkan produk baru atau metode produksi baru",
        "C": "menghindari pembukaan pasar baru agar tidak menanggung risiko",
        "D": "membatasi sumber pasokan bahan baku dari satu pemasok saja",
        "E": "menyerahkan seluruh keputusan usaha kepada pemerintah"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-3",
      "no": 3,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam 10 karakter wirausaha menurut Bygrave (10 D), karakteristik seorang wirausaha yang selalu fokus, mencintai pekerjaannya, dan tidak mengenal lelah dalam memperhatikan bisnisnya disebut ....",
      "options": {
        "A": "Doers",
        "B": "Devotion",
        "C": "Details",
        "D": "Distribute",
        "E": "Decisiveness"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-4",
      "no": 4,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Karakteristik wirausahawan yang mampu menganalisis secara rinci hingga ke faktor-faktor kritis kecil yang dapat menghambat kegiatan usahanya menurut Bygrave disebut ....",
      "options": {
        "A": "Dream",
        "B": "Destiny",
        "C": "Details",
        "D": "Dollars",
        "E": "Dedication"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-5",
      "no": 5,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Sebuah wadah atau catatan khusus tempat seorang wirausaha mengumpulkan dan menyimpan berbagai macam ide yang muncul sewaktu-waktu agar tidak terlupakan disebut ....",
      "options": {
        "A": "Brainstorming session",
        "B": "Idea bank",
        "C": "Continuous improvement",
        "D": "Market research",
        "E": "Job sheet"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-6",
      "no": 6,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang karyawan tetap bekerja dengan sungguh-sungguh, penuh ketulusan, dan menjadikannya sebagai bentuk pengabdian meskipun menerima gaji yang pas-pasan. Perilaku tersebut mencerminkan aspek kerja prestatif, yaitu ....",
      "options": {
        "A": "kerja cerdas",
        "B": "kerja tuntas",
        "C": "kerja ikhlas",
        "D": "kerja mawas diri",
        "E": "kerja keras"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-7",
      "no": 7,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang pimpinan perusahaan sedang menghadapi masalah pribadi di rumah dengan keluarganya, namun ia tetap bersikap profesional, tenang, dan tidak melampiaskan emosinya kepada karyawan di kantor. Sikap ini merupakan contoh aspek kerja prestatif berupa ....",
      "options": {
        "A": "kerja mawas diri",
        "B": "kerja keras",
        "C": "kerja tuntas",
        "D": "kerja ikhlas",
        "E": "kerja lembur"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-8",
      "no": 8,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perilaku kerja yang tidak setengah-setengah serta mampu mengorganisasikan seluruh bagian usaha secara terpadu dari awal hingga akhir untuk mencapai hasil maksimal disebut ....",
      "options": {
        "A": "kerja ikhlas",
        "B": "kerja mawas diri",
        "C": "kerja cerdas",
        "D": "kerja tuntas",
        "E": "kerja sama"
      },
      "answer": "D",
      "explanation": "Kunci jawaban resmi: D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-9",
      "no": 9,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Peran wirausaha dalam perekonomian nasional yang berdampak langsung pada peningkatan penerimaan kas negara untuk membiayai pembangunan adalah ....",
      "options": {
        "A": "mengurangi jam kerja tenaga kerja lokal",
        "B": "menghasilkan penerimaan negara berupa pajak dari usaha yang berkembang",
        "C": "meningkatkan ketergantungan terhadap investasi asing",
        "D": "membatasi jumlah produksi barang dan jasa dalam negeri",
        "E": "memperlebar kesenjangan sosial antarwarga masyarakat"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-10",
      "no": 10,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Kemampuan seseorang untuk melahirkan sesuatu yang baru, baik berupa gagasan maupun karya nyata yang relatif berbeda dengan apa yang telah ada sebelumnya disebut ....",
      "options": {
        "A": "kreatif",
        "B": "inovatif",
        "C": "konsisten",
        "D": "persuasif",
        "E": "selektif"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-11",
      "no": 11,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Berikut ini yang merupakan ciri-ciri peluang usaha yang potensial untuk dijalankan dalam jangka panjang adalah ....",
      "options": {
        "A": "hanya didasarkan pada ambisi pribadi tanpa riset pasar",
        "B": "memiliki nilai jual, mampu bertahan lama di pasar, dan skalanya dapat ditingkatkan menjadi industri",
        "C": "menghabiskan seluruh modal investasi sejak awal berdiri",
        "D": "bersifat musiman sementara dan mudah ditiru pesaing",
        "E": "tidak memiliki keunggulan bersaing dibandingkan produk lama"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-12",
      "no": 12,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Menurut Zimmerer, salah satu faktor utama yang menyebabkan seorang wirausaha mengalami kegagalan dalam menjalankan usahanya adalah ....",
      "options": {
        "A": "memiliki perencanaan usaha yang terukur",
        "B": "tidak kompeten dalam manajerial dan tidak mampu mengelola keuangan",
        "C": "melakukan pengawasan peralatan secara berkala",
        "D": "memilih lokasi usaha yang strategis dan mudah dijangkau",
        "E": "memiliki sikap sungguh-sungguh dan tekun"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-13",
      "no": 13,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam falsafah keberhasilan wirausaha DORAEMON menurut Adyaksa Dault, huruf M (Mapping) memiliki arti ....",
      "options": {
        "A": "memiliki impian besar di masa depan",
        "B": "mampu melakukan pemetaan usaha dengan analisis SWOT",
        "C": "memiliki jaringan atau relasi usaha yang luas",
        "D": "menyusun perencanaan secara sistematis",
        "E": "memiliki semangat kerja yang tinggi"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-14",
      "no": 14,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang siswa SMK memanfaatkan kain perca sisa konveksi dan sedotan plastik bekas untuk diolah menjadi hiasan dinding dan kotak tisu bernilai jual tinggi. Upaya memanfaatkan peluang usaha secara kreatif tersebut termasuk kategori ....",
      "options": {
        "A": "memanfaatkan kejadian atau peristiwa musiman",
        "B": "memanfaatkan barang yang tidak terpakai menjadi produk bernilai jual",
        "C": "mengandalkan modal pinjaman bank dalam jumlah besar",
        "D": "meniru sepenuhnya produk merek terkenal tanpa modifikasi",
        "E": "menunggu bantuan peralatan dari pemerintah daerah"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-15",
      "no": 15,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang wirausaha kuliner menggabungkan konsep penyajian kopi kekinian dengan cita rasa jamu tradisional Nusantara sehingga tercipta formula minuman baru yang digemari anak muda. Menurut Kuratko, jenis inovasi tersebut dinamakan ....",
      "options": {
        "A": "invensi",
        "B": "ekstensi",
        "C": "duplikasi",
        "D": "sintesis",
        "E": "reduksi"
      },
      "answer": "D",
      "explanation": "Kunci jawaban resmi: D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-16",
      "no": 16,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Inspirasi dan sumber peluang usaha dapat berasal dari faktor internal maupun faktor eksternal. Berikut ini yang termasuk sumber peluang usaha dari faktor eksternal adalah ....",
      "options": {
        "A": "pengetahuan yang dimiliki wirausaha",
        "B": "pengalaman pribadi saat bekerja",
        "C": "masalah yang dihadapi masyarakat dan kebutuhan yang belum terpenuhi",
        "D": "intuisi dan pemikiran yang muncul dari diri sendiri",
        "E": "keterampilan teknis hasil pendidikan formal"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-17",
      "no": 17,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam pendekatan Analisis SWOT, komponen yang merupakan faktor internal dari dalam perusahaan itu sendiri adalah ....",
      "options": {
        "A": "Strength dan Opportunity",
        "B": "Strength dan Weakness",
        "C": "Opportunity dan Threat",
        "D": "Weakness dan Threat",
        "E": "Strength dan Threat"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-18",
      "no": 18,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pada analisis peluang usaha menggunakan metode 5W + 1H, pertanyaan yang digunakan untuk menentukan sasaran tenaga kerja maupun pihak-pihak yang akan terlibat dalam operasional usaha adalah ....",
      "options": {
        "A": "What",
        "B": "Where",
        "C": "When",
        "D": "Who",
        "E": "Why"
      },
      "answer": "D",
      "explanation": "Kunci jawaban resmi: D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-19",
      "no": 19,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Tujuan utama dilakukannya Studi Kelayakan Usaha sebelum memulai atau mengembangkan suatu bisnis adalah ....",
      "options": {
        "A": "menjamin usaha pasti terbebas dari persaingan pasar",
        "B": "menghindari keterlanjuran penanaman modal yang terlalu besar pada peluang bisnis yang kurang menguntungkan",
        "C": "mempercepat proses pembubaran perusahaan",
        "D": "mengurangi kualitas bahan baku agar biaya produksi nol",
        "E": "menggantikan fungsi pemasaran produk kepada konsumen"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-20",
      "no": 20,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Tahapan studi kelayakan usaha setelah mengumpulkan, mengolah, dan menganalisis data penelitian usaha untuk menilai usulan proyek yang akan didirikan disebut tahap ....",
      "options": {
        "A": "penemuan ide",
        "B": "penelitian usaha",
        "C": "evaluasi",
        "D": "pelaksanaan",
        "E": "pemasaran"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-21",
      "no": 21,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Hak atas kekayaan yang lahir karena kemampuan intelektual manusia di bidang ilmu pengetahuan, seni, sastra, maupun teknologi disebut HAKI. Sifat HAKI yang memberikan hak monopoli kepada pemilik untuk melarang pihak lain membuat ciptaan yang sama tanpa izin adalah ....",
      "options": {
        "A": "bersifat sementara dan terbuka",
        "B": "bersifat eksklusif dan mutlak",
        "C": "bersifat sukarela tanpa perlindungan hukum",
        "D": "bersifat kolektif milik umum sejak awal",
        "E": "bersifat tidak dapat dialihkan selamanya"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-22",
      "no": 22,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Prinsip HAKI yang menegaskan bahwa perkembangan ilmu pengetahuan, sastra, dan seni bertujuan untuk meningkatkan taraf kehidupan dan peradaban manusia adalah prinsip ....",
      "options": {
        "A": "ekonomi",
        "B": "keadilan",
        "C": "kebudayaan",
        "D": "sosial",
        "E": "monopoli"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-23",
      "no": 23,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam Hak Cipta, hak yang melekat secara abadi pada diri pencipta untuk dicantumkan namanya pada ciptaan dan tidak dapat dihilangkan dengan alasan apa pun meskipun hak ciptanya telah dialihkan disebut ....",
      "options": {
        "A": "hak ekonomi",
        "B": "hak moral",
        "C": "hak paten",
        "D": "hak merek",
        "E": "hak waris"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-24",
      "no": 24,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Karya intelektual berupa buku, program komputer (software), seni batik, fotografi, dan karya arsitektur termasuk ke dalam kelompok perlindungan ....",
      "options": {
        "A": "Hak Paten",
        "B": "Hak Cipta",
        "C": "Hak Merek",
        "D": "Rahasia Dagang",
        "E": "Desain Tata Letak Sirkuit Terpadu"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-25",
      "no": 25,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Undang-Undang Republik Indonesia yang mengatur tentang Desain Tata Letak Sirkuit Terpadu (DTLST) adalah ....",
      "options": {
        "A": "UU No. 29 Tahun 2000",
        "B": "UU No. 30 Tahun 2000",
        "C": "UU No. 31 Tahun 2000",
        "D": "UU No. 32 Tahun 2000",
        "E": "UU No. 15 Tahun 2001"
      },
      "answer": "D",
      "explanation": "Kunci jawaban resmi: D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-26",
      "no": 26,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Informasi yang tidak diketahui oleh umum di bidang teknologi dan/atau bisnis (seperti resep formula produk atau metode produksi khusus), mempunyai nilai ekonomi karena berguna dalam kegiatan usaha, dan dijaga kerahasiaannya oleh pemiliknya dilindungi melalui ....",
      "options": {
        "A": "Indikasi Geografis",
        "B": "Rahasia Dagang",
        "C": "Desain Industri",
        "D": "Hak Cipta",
        "E": "Varietas Tanaman"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-27",
      "no": 27,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Suatu karya intelektual atau invensi di bidang teknologi dapat memperoleh perlindungan Hak Paten apabila memenuhi tiga persyaratan substantif, yaitu ....",
      "options": {
        "A": "bersifat mahal, rumit, dan terbatas",
        "B": "bersifat baru (kebaruan), inventif, dan aplikatif",
        "C": "bersifat estetis, dekoratif, dan sementara",
        "D": "bersifat populer, tiruan, dan ekonomis",
        "E": "bersifat abstrak, teoretis, dan alami"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-28",
      "no": 28,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Perhatikan daftar temuan berikut! (1) Mesin pengolah limbah plastik menjadi bahan bakar alternatif. (2) Rumus matematika baru untuk menghitung luas bangun ruang. (3) Metode pembedahan dan perawatan medis pada manusia. (4) Alat penyaring asap kendaraan bermotor berbasis teknologi baru. Berdasarkan ketentuan undang-undang, temuan yang tidak dapat dipatenkan ditunjukkan oleh nomor ....",
      "options": {
        "A": "(1) dan (2)",
        "B": "(1) dan (4)",
        "C": "(2) dan (3)",
        "D": "(2) dan (4)",
        "E": "(3) dan (4)"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-29",
      "no": 29,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Setelah permohonan pendaftaran paten diajukan dan seluruh persyaratan lengkap diterima oleh Direktorat Jenderal Kekayaan Intelektual (DJKI), pengumuman permohonan paten akan dipublikasikan secara umum setelah jangka waktu ....",
      "options": {
        "A": "3 bulan",
        "B": "6 bulan",
        "C": "12 bulan",
        "D": "18 bulan",
        "E": "24 bulan"
      },
      "answer": "D",
      "explanation": "Kunci jawaban resmi: D.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-30",
      "no": 30,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Pemegang Hak Paten berkewajiban membayar biaya pemeliharaan tahunan sesuai tanggal pemberian paten. Apabila pemegang paten tidak membayar biaya pemeliharaan selama 3 tahun berturut-turut, akibat hukum yang terjadi adalah ....",
      "options": {
        "A": "masa perlindungan paten diperpanjang secara otomatis",
        "B": "paten dinyatakan batal demi hukum",
        "C": "biaya pemeliharaan tahun berikutnya dibebaskan oleh negara",
        "D": "hak paten dialihkan menjadi hak merek dagang",
        "E": "inventor mendapatkan keringanan pajak penghasilan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-31",
      "no": 31,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam 10 karakter wirausaha menurut Bygrave (10 D), karakter Dollars memiliki makna bahwa bagi seorang wirausaha sejati ....",
      "options": {
        "A": "uang adalah satu-satunya ukuran keberhasilan hidup",
        "B": "uang bukan semata-mata tujuan utama yang hendak dicapai, melainkan ukuran keberhasilan dan dampak manfaat usaha",
        "C": "modal uang harus dipinjam dalam jumlah sebesar-besarnya",
        "D": "keuntungan usaha tidak perlu dicatat dalam pembukuan",
        "E": "seluruh pendapatan usaha harus langsung dibagikan habis"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B. Dollars bukan berarti uang adalah tujuan utama, melainkan indikator dampak dan keberhasilan usaha.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-32",
      "no": 32,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Menurut Stephen Covey dalam bukunya First Things First, terdapat empat sisi potensial yang dimiliki manusia untuk mengembangkan perilaku kerja prestatif, salah satunya adalah Creative Imagination yang berarti ....",
      "options": {
        "A": "sikap mawas diri dalam menghadapi kritikan",
        "B": "mempertajam suara hati nurani saat mengambil keputusan",
        "C": "berpikir mengarah ke depan untuk memecahkan masalah dengan imajinasi serta adaptasi yang tepat",
        "D": "pandangan independen tanpa mau mendengarkan masukan tim",
        "E": "kebiasaan menunda pekerjaan hingga mendekati batas waktu"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C. Creative Imagination adalah kemampuan berpikir ke depan untuk memecahkan masalah.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-33",
      "no": 33,
      "topik": "Sikap dan Perilaku Wirausaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Sesi adu ide bersama anggota tim untuk mengumpulkan sebanyak mungkin gagasan kreatif dalam memecahkan masalah atau merancang produk baru disebut ....",
      "options": {
        "A": "Brainstorming session",
        "B": "Quality control",
        "C": "After-sales service",
        "D": "Bookkeeping",
        "E": "Stock opname"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A. Brainstorming adalah metode diskusi untuk menghasilkan ide kreatif.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-34",
      "no": 34,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang pelaku usaha mikro melihat peluang saat musim hujan tiba dengan memproduksi jas hujan bermotif batik modern dan payung lipat antiangin. Cara memanfaatkan peluang usaha secara kreatif tersebut termasuk kategori ....",
      "options": {
        "A": "memanfaatkan barang bekas yang tidak terpakai",
        "B": "memanfaatkan bahan tambang dari dalam bumi",
        "C": "memanfaatkan kejadian atau peristiwa musiman yang sedang berlangsung",
        "D": "meniru sepenuhnya produk impor tanpa perubahan",
        "E": "mengandalkan promosi dari mulut ke mulut tanpa inovasi"
      },
      "answer": "C",
      "explanation": "Kunci jawaban resmi: C. Peluang musiman dimanfaatkan dengan membuat produk yang sesuai kebutuhan saat itu (musim hujan).",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-35",
      "no": 35,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Seorang perajin mengubah fungsi ban bekas kendaraan yang semula merupakan limbah menjadi kursi taman yang unik dan nyaman diduduki. Berdasarkan identifikasi kreativitas, tindakan membentuk fungsi baru pada suatu benda tersebut dinamakan ....",
      "options": {
        "A": "To create (menciptakan)",
        "B": "To modify (memodifikasi)",
        "C": "To combine (mengombinasikan)",
        "D": "To duplicate (menggandakan)",
        "E": "To eliminate (menghilangkan)"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B. Modifikasi adalah mengubah bentuk atau fungsi barang yang sudah ada menjadi produk baru.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-36",
      "no": 36,
      "topik": "Peluang Usaha",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Dalam melakukan persiapan analisis peluang usaha, langkah awal yang perlu dilakukan sebelum menyusun pengadaan modal, mengurus izin usaha, dan menetapkan lokasi adalah ....",
      "options": {
        "A": "membubarkan mitra usaha lama",
        "B": "membuat sketsa atau gambaran bidang usaha yang akan ditekuni",
        "C": "melakukan promosi besar-besaran sebelum produk tersedia",
        "D": "menjual aset pribadi untuk membiayai kerugian",
        "E": "menutup akses informasi dari pelanggan"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B. Membuat sketsa/gambaran bidang usaha adalah langkah fundamental sebelum detail operasional lainnya.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-37",
      "no": 37,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Tanda yang berupa gambar, nama, kata, huruf-huruf, angka-angka, susunan warna, atau kombinasi dari unsur-unsur tersebut yang memiliki daya pembeda dan digunakan dalam kegiatan perdagangan barang atau jasa disebut ....",
      "options": {
        "A": "Paten",
        "B": "Merek",
        "C": "Hak Cipta",
        "D": "Rahasia Dagang",
        "E": "Varietas Tanaman"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B. Merek berfungsi sebagai tanda pembeda barang/jasa dalam perdagangan.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-38",
      "no": 38,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Tanda yang menunjukkan daerah asal suatu barang karena faktor lingkungan geografis, termasuk faktor alam, faktor manusia, atau kombinasi keduanya yang memberikan ciri dan kualitas tertentu pada barang yang dihasilkan (seperti Kopi Gayo atau Ubi Cilembu) dilindungi melalui ....",
      "options": {
        "A": "Desain Tata Letak Sirkuit Terpadu",
        "B": "Indikasi Geografis",
        "C": "Hak Cipta Sinematografi",
        "D": "Paten Sederhana",
        "E": "Rahasia Dagang"
      },
      "answer": "B",
      "explanation": "Kunci jawaban resmi: B. Indikasi Geografis melindungi produk yang memiliki ciri khas berdasarkan daerah asalnya.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-39",
      "no": 39,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Kreasi tentang bentuk, konfigurasi, atau komposisi garis atau warna yang berbentuk tiga dimensi atau dua dimensi yang memberikan kesan estetis dan dapat dipakai untuk menghasilkan suatu produk atau komoditas industri dilindungi oleh ....",
      "options": {
        "A": "UU No. 31 Tahun 2000 tentang Desain Industri",
        "B": "UU No. 29 Tahun 2000 tentang Varietas Tanaman",
        "C": "UU No. 30 Tahun 2000 tentang Rahacia Dagang",
        "D": "UU No. 14 Tahun 2001 tentang Paten",
        "E": "UU No. 19 Tahun 2002 tentang Hak Cipta"
      },
      "answer": "A",
      "explanation": "Kunci jawaban resmi: A. Desain Industri melindungi bentuk/estetika produk.",
      "hints": [],
      "keyTerms": []
    },
    {
      "id": "pkk-40",
      "no": 40,
      "topik": "Hak Atas Kekayaan Intelektual (HAKI)",
      "subtopik": "",
      "level": "Pilihan Ganda",
      "question": "Hak Perlindungan Varietas Tanaman (PVT) yang dimiliki oleh pemulia tanaman dapat beralih atau dialihkan kepada pihak lain melalui beberapa cara yang sah secara hukum, kecuali ....",
      "options": {
        "A": "pewarisan",
        "B": "hibah",
        "C": "wasiat",
        "D": "perjanjian lisan tanpa bukti tertulis",
        "E": "perjanjian dalam bentuk akta notaris"
      },
      "answer": "D",
      "explanation": "Kunci jawaban resmi: D. Pengalihan hak harus dilakukan secara tertulis (akta) agar memiliki kekuatan hukum.",
      "hints": [],
      "keyTerms": []
    }
  ]
};
  Object.entries(patches).forEach(([subjectId, questions]) => {
    const entry = bank[subjectId] || (bank[subjectId] = { id: subjectId, namaMapel: subjectId, durasiMenit: 90, latihan: [] });
    const existing = new Set((entry.latihan || []).map((question) => question.id));
    entry.latihan = (entry.latihan || []).concat(questions.filter((question) => !existing.has(question.id)));
  });
})();
