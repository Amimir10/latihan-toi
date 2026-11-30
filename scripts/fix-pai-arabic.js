const fs = require('fs');
const path = require('path');

let content = fs.readFileSync(path.join(__dirname, '..', 'content-import.js'), 'utf8');

// Replace pai-bp-1 question and options
content = content.replace(
  /"id": "pai-bp-1",([\s\S]*?)"question": "[^"]+",([\s\S]*?)"options": \{([\s\S]*?)\},/,
  `"id": "pai-bp-1",$1"question": "Perhatikan kutipan Q.S. Ali 'Imran/3: 190 berikut! .......... إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالأَرْضِ وَاخْتِلافِ اللَّيْلِ وَالنَّهَارِ لآيَاتٍ Lafaz yang paling tepat untuk melengkapi akhir ayat tersebut adalah ....",$2"options": {
        "A": "لِقَوْمٍ يَعْقِلُونَ",
        "B": "لِأُولِي الأَلْبَابِ",
        "C": "لِقَوْمٍ يَتَفَكَّرُونَ",
        "D": "لِلْمُتَّقِينَ",
        "E": "لِقَوْمٍ يُؤْمِنُونَ"
      },`
);

// Replace pai-bp-2 stimulus rows
content = content.replace(
  /"id": "pai-bp-2",([\s\S]*?)"stimulus": \[([\s\S]*?)\]\s*,\s*"question":/,
  `"id": "pai-bp-2",$1"stimulus": [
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
      ],"question":`
);

// Replace pai-bp-3 question
content = content.replace(
  /"id": "pai-bp-3",([\s\S]*?)"question": "[^"]+",/,
  `"id": "pai-bp-3",$1"question": "Perhatikan potongan Q.S. Ali 'Imran/3: 190 berikut! إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالأَرْضِ وَاخْتِلافِ اللَّيْلِ وَالنَّهَارِ لآيَاتٍ لِأُولِي الأَلْبَابِ Hukum bacaan tajwid pada lafaz yang bergaris bawah secara berurutan dari kanan ke kiri adalah ....",`
);

// Replace pai-bp-4 question and options
content = content.replace(
  /"id": "pai-bp-4",([\s\S]*?)"question": "[^"]+",([\s\S]*?)"options": \{([\s\S]*?)\},/,
  `"id": "pai-bp-4",$1"question": "Perhatikan kutipan hadis riwayat Muslim tentang keutamaan menuntut ilmu berikut! .......... مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللهُ لَهُ بِهِ طَرِيقًا Lafaz yang tepat untuk melengkapi potongan hadis tersebut adalah ....",$2"options": {
        "A": "إِلَى الْمَسْجِدِ",
        "B": "إِلَى الْجَنَّةِ",
        "C": "إِلَى الرِّزْقِ",
        "D": "إِلَى الْخَيْرِ",
        "E": "إِلَى الدُّنْيَا"
      },`
);

// Replace pai-bp-10 question
content = content.replace(
  /"id": "pai-bp-10",([\s\S]*?)"question": "[^"]+",/,
  `"id": "pai-bp-10",$1"question": "Perhatikan potongan Q.S. ar-Rahman/55: 33 berikut: لا تَنْفُذُونَ إِلا بِسُلْطَانٍ .Isi kandungan pokok yang terkandung pada potongan ayat tersebut adalah ....",`
);

// Replace pai-bp-11 question
content = content.replace(
  /"id": "pai-bp-11",([\s\S]*?)"question": "[^"]+",/,
  `"id": "pai-bp-11",$1"question": "Perhatikan potongan Q.S. Ali 'Imran/3: 191 berikut! رَبَّنَا مَا خَلَقْتَ هَذَا بَاطِلا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ Isi kandungan utama dari penggalan doa Ulil Albab tersebut adalah ....",`
);

fs.writeFileSync(path.join(__dirname, '..', 'content-import.js'), content, 'utf8');
console.log("Successfully updated PAI Arabic texts in content-import.js to standard Uthmani right-to-left order.");
