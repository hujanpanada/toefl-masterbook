// FASE III: KESELARASAN, MODIFIKASI & TRANSFORMASI KATA KERJA (Bab 7, Bab 8, Bab 9)
window.TOEFL_CHAPTERS = window.TOEFL_CHAPTERS || [];

window.TOEFL_CHAPTERS.push(
  // =========================================================================
  // BAB 7: 18 ATURAN SUBJECT-VERB AGREEMENT
  // =========================================================================
  {
    id: "bab-7",
    number: "Bab 7",
    phaseId: "fase-3",
    phaseLabel: "Fase III · Keselarasan & Transformasi Verb",
    title: "Subject–Verb Agreement: 18 Hukum Keselarasan Subjek & Kata Kerja",
    subtitle: "Mengawinkan ilmu Subject (Bab 2) dan Tenses (Bab 3–6): 18 aturan lengkap penentu kata kerja tunggal vs jamak yang mendominasi soal Written Expression nomor 16–40.",
    estMinutes: 50,
    prereqText: "Bab 2 (Subject vs Distractors) & Bab 3–6 (16 Tenses)",
    unlocksText: "Bab 8 (Modals, Passive Voice & Causatives)",
    goldenRules: [
      "PARADOKS AKHIRAN -S BAHASA INGGRIS: Akhiran -s/-es pada NOUN menandakan JAMAK (planets), tetapi akhiran -s/-es pada PRESENT VERB menandakan TUNGGAL (orbits)! Dalam pasangan normal Subject + Present Verb, biasanya hanya salah satu yang membawa -s.",
      "Frasa pengiring seperti 'along with, together with, as well as, in addition to, accompanied by, including' TIDAK PERNAH menambah jumlah Subject—abaikan sepenuhnya!",
      "Hafalkan kontras kembar abadi TOEFL: 'A number of + Plural Noun -> PLURAL VERB (are/have)' vs 'THE number of + Plural Noun -> SINGULAR VERB (is/has)'!",
      "Pada 'either...or', 'neither...nor', dan 'not only...but also', Verb tunduk 100% pada Subject yang PALING DEKAT dengannya (Proximity Rule)!"
    ],
    sections: [
      {
        heading: "7.1 Mengapa Subject–Verb Agreement Selalu Menjebak di TOEFL?",
        prose: `<p>Secara konsep, aturannya terdengar sepele: <em>Subject Tunggal mendapat Verb Tunggal (<code>is, was, has, does, V1+s/es</code>), dan Subject Jamak mendapat Verb Jamak (<code>are, were, have, do, V1</code>)</em>. Namun ETS menyembunyikan subjek asli di balik jarak 10–15 kata, membalik posisi subjek ke belakang kata kerja, atau memakai kata ganti kuantitas yang menipu mata.</p>
        <p>Kuasai ke-18 aturan lengkap di bawah ini secara berurutan agar tidak ada satu pun variasi soal S-V Agreement yang bisa mengecoh Anda:</p>`,
        table: {
          caption: "Ensiklopedia 18 Aturan Subject–Verb Agreement Standar ETS TOEFL",
          headers: ["No. & Nama Aturan", "Pola Sintaksis", "Keputusan Verb", "Contoh Kalimat Standar TOEFL"],
          rows: [
            ["1. Prepositional Phrase Pemisah", "Subject + [of/in/on/from/with ...] + Verb", "Ikuti Subject di DEPAN preposisi!", "The concentration [of greenhouse gases in polar ice cores] INDICATES (tunggal) past climates."],
            ["2. Accompaniment Phrases (Pengiring)", "S1 + [along with / together with / as well as / in addition to / accompanied by / including + S2] + Verb", "100% ikuti S1 saja! (Bukan 'and'!)", "The lead astronomer, together with three graduate assistants, IS ANALYZING (tunggal) the comet."],
            ["3. Subjek Gabungan 'AND'", "S1 + and + S2 + Verb", "JAMAK (kecuali S1 & S2 merujuk 1 kesatuan/jabatan tunggal atau didahului 'Each/Every')", "Copper and tin FORM bronze. (Jamak)\nEvery stem and leaf CONTAINS chlorophyll. (Tunggal krn 'Every'!)"],
            ["4. Indefinite Pronouns Selalu Tunggal", "each, every, everyone, everybody, everything, someone, somebody, something, anyone, anybody, anything, no one, nobody, nothing, either, neither, one (+ of + Plural Noun)", "SELALU TUNGGAL!", "Each of the sixty moons orbiting Saturn HAS (BUKAN have!) unique surface features.\nNeither of the hypotheses EXPLAINS the anomaly."],
            ["5. Kata Kuantitas SANAM & Pecahan/Persen", "Some / Any / None / All / Most / Half / Majority / Dua-pertiga / 40% + OF THE + Noun + Verb", "Ikuti Noun SETELAH 'of'!\n(Catatan: 'The majority' sendirian tanpa 'of' = tunggal)", "Most of the radiation IS reflected. (uncountable)\nMost of the samples WERE contaminated. (plural)\nTwo-thirds of the Earth's surface LIES underwater."],
            ["6. A Number of vs The Number of", "• A number of + Plural Noun\n• The number of + Plural Noun", "• A number of -> JAMAK\n• THE number of -> TUNGGAL", "A number of meteoroids ENTER the atmosphere daily.\nThe number of endangered amphibians HAS risen."],
            ["7. Correlative Conjunctions (Proximity)", "Either S1 or S2 · Neither S1 nor S2 · Not only S1 but also S2 + Verb", "Ikuti S2 (Subject PALING DEKAT ke Verb)!", "Neither the rings nor the planet itself EMITS visible light.\nNeither the planet nor its rings EMIT visible light."],
            ["8. Gerund, Infinitive & Noun Clause sbg Subject", "[V-ing ...] / [To V1 ...] / [What/That/How S+V] + Verb", "SELALU TUNGGAL (kecuali 2 gerund terpisah dihubungkan 'and')", "Decoding ancient scripts REQUIRES patience.\nWhat triggered the extinction REMAINS debated."],
            ["9. Satuan Waktu, Uang, Jarak, Berat, Volume", "[Angka Jamak + years / dollars / miles / kilograms / liters] + Verb", "TUNGGAL (dianggap 1 unit total)!", "Four hundred light-years IS a relatively short cosmic distance.\nFifty gallons of water WAS evaporated."],
            ["10. Kata Berakhiran -S tetapi TUNGGAL", "Ilmu (-ics: physics, economics, linguistics, mathematics, statistics [ilmu], optics, genetics), Penyakit (measles, mumps, diabetes, rabies), 'news', judul buku, 'the United States'", "SELALU TUNGGAL!\n(Hati-hati: jika 'statistics/acoustics' berarti angka data/sifat ruangan -> JAMAK!)", "Thermodynamics GOVERNS energy transfer.\nThe statistics cited in the report WERE inaccurate. (= data angka)"],
            ["11. Kata TANPA -S tetapi SELALU JAMAK", "people, police, cattle, poultry, clergy, fungi, bacteria, phenomena, criteria, data (akademik tradisional), alumni, algae", "SELALU JAMAK!", "Marine bacteria PLAY a vital role in nutrient cycling."],
            ["12. Benda Berpasangan (Bipartite Nouns)", "scissors, tweezers, pliers, tongs, glasses, binoculars, trousers, jeans, shears", "JAMAK! (Menjadi TUNGGAL jika didahului 'A pair of ...')", "Specialized forceps WERE used.\nA pair of specialized forceps WAS used."],
            ["13. 'The + Adjective' (Kelompok Manusia)", "the elderly, the poor, the rich, the blind, the deaf, the unemployed, the injured", "SELALU JAMAK (= 'people who are...')!\n(Jika abstrak: 'the unknown' = tunggal)", "The elderly ARE particularly vulnerable to heat waves."],
            ["14. Collective Nouns (Kelompok Organisasi)", "committee, jury, team, family, audience, crew, flock, herd, colony, congress, public, staff", "Di American English TOEFL: STANDARNYA TUNGGAL!", "A colony of honeybees COMMUNICATES through chemical pheromones."],
            ["15. There / Here (Expletive Inversion)", "There / Here + BE (verb) + True Subject", "Ikuti True Subject SETELAH Verb!", "There HAVE BEEN several breakthroughs in fusion.\nThere WAS little evidence of erosion."],
            ["16. Inversi Tempat / Negatif", "[Prep Phrase Tempat / Negative Word] + Verb + True Subject", "Ikuti True Subject SETELAH Verb!", "Among the coral reefs DWELL hundreds of endemic fish species."],
            ["17. Adjective Clause ('who/which/that')", "... Noun + who/which/that + VERB ...", "Verb di dalam Adjective Clause mengikuti Noun (antecedent) tepat di depannya!", "It is one of the few elements that EXIST as diatomic gases. ('that' merujuk ke 'elements' jamak!)\nHati-hati: 'THE ONLY ONE of the elements that EXISTS...' -> tunggal!"],
            ["18. Many a + Singular Noun / More than one", "• Many a + Singular Noun\n• More than one + Singular Noun", "Secara tata bahasa SELALU TUNGGAL (meski maknanya banyak)!", "Many a scholar HAS attempted to decipher the Linear A script.\nMore than one asteroid PASSES near Earth monthly."]
          ]
        },
        trapAlert: "JEBAKAN LEVEL TINGGI ('ONE OF THE [Jamak] THAT [Verb Jamak]' vs 'THE ONLY ONE OF THE [Jamak] THAT [Verb Tunggal]'):\n• 'Mercury is one of the planets that ORBIT close to the Sun.' -> Dari banyak planet yang mengorbit dekat Matahari, Merkurius adalah salah satunya ('that' = 'planets' -> ORBIT!).\n• 'Earth is THE ONLY ONE of the planets that SUPPORTS complex life.' -> Kata 'the only' menarik rujukan 'that' langsung ke 'one' -> SUPPORTS!"
      }
    ],
    drills: [
      {
        q: "The number of exoplanets confirmed through transit photometry _____ grown exponentially since the launch of space-based observatories.",
        options: [
          "have",
          "has",
          "are",
          "were"
        ],
        answer: 1,
        explanation: "Perhatikan kata pembukanya: 'THE number of ...' selalu membutuhkan kata kerja TUNGGAL ('has grown'), terlepas dari kata jamak 'exoplanets' setelah 'of'. Jika kalimatnya 'A number of exoplanets...', barulah memakai 'have'."
      },
      {
        q: "Neither the atmospheric pressure sensors nor the primary radar antenna _____ damaged during the probe's descent.",
        options: [
          "were",
          "are",
          "was",
          "have been"
        ],
        answer: 2,
        explanation: "Pada pasangan 'Neither ... nor ...', kata kerja tunduk pada subjek yang PALING DEKAT dengan kata kerja, yaitu 'the primary radar antenna' (tunggal!). Karena konteksnya lampau ('during the probe's descent'), jawabannya adalah 'was'."
      },
      {
        q: "Cari bagian yang SALAH: 'Each of the delicate glass <u>instruments</u> (A) crafted for early barometers <u>were</u> (B) calibrated by hand to ensure <u>consistent</u> (C) atmospheric <u>readings</u> (D).'",
        options: [
          "(A) instruments",
          "(B) were — seharusnya 'was' karena subjek utamanya adalah 'Each' (selalu tunggal!)",
          "(C) consistent",
          "(D) readings"
        ],
        answer: 1,
        explanation: "'Each of + the + Plural Noun' wajib menggunakan kata benda jamak setelah 'of' (jadi A 'instruments' sudah BENAR), tetapi kata kerja utamanya tunduk pada 'Each' yang selalu TUNGGAL, sehingga (B) 'were' salah dan wajib diganti 'was'."
      },
      {
        q: "Along the tectonic boundary beneath the Atlantic Ocean _____ a continuous mountain chain known as the Mid-Atlantic Ridge.",
        options: [
          "lie",
          "lying",
          "lies",
          "are lying"
        ],
        answer: 2,
        explanation: "Kalimat dibuka oleh dua Prepositional Phrase tempat ('Along the tectonic boundary' + 'beneath the Atlantic Ocean'), sehingga mengalami inversi [Verb + Subject]. Subjek aslinya berada di belakang, yaitu 'a continuous mountain chain' (tunggal!), sehingga wajib memakai Finite Verb tunggal intransitif: 'lies'."
      },
      {
        q: "Silica aerogel is one of the lightest solid materials that _____ ever been synthesized in a laboratory.",
        options: [
          "has",
          "have",
          "is",
          "was"
        ],
        answer: 1,
        explanation: "Pola 'one of the [Superlative + Plural Noun: lightest solid materials] that + [Plural Verb]': kata 'that' merujuk pada 'materials' (jamak!), bukan 'one'. Maka kata kerjanya wajib jamak: 'have' ('that have ever been synthesized')."
      }
    ],
    flashcards: [
      { front: "Apa perbedaan verb untuk 'A number of students...' vs 'The number of students...'?", back: "'A number of students' (= banyak siswa) -> Verb JAMAK (are/have). 'The number of students' (= jumlah/angka siswa) -> Verb TUNGGAL (is/has)." },
      { front: "Apakah 'as well as' dan 'together with' membuat subjek tunggal menjadi jamak seperti kata 'and'?", back: "TIDAK PERNAH! Frasa pengiring ('as well as, together with, along with, in addition to') diabaikan; verb tetap mengikuti subjek pertama." },
      { front: "Verb tunggal atau jamak untuk 'Many a scientist...' dan 'More than one experiment...'?", back: "Keduanya memakai Verb TUNGGAL ('Many a scientist HAS...', 'More than one experiment WAS...')." }
    ]
  },

  // =========================================================================
  // BAB 8: MODALS, PERFECT MODALS, PASSIVE VOICE & CAUSATIVE VERBS
  // =========================================================================
  {
    id: "bab-8",
    number: "Bab 8",
    phaseId: "fase-3",
    phaseLabel: "Fase III · Keselarasan & Transformasi Verb",
    title: "Sistem Modals, Perfect Modals, Passive Voice Lengkap & Causative Verbs",
    subtitle: "Menguasai kata bantu modal masa kini & masa lalu, merakit kalimat pasif di seluruh tenses tanpa terkecoh kata kerja intransitif, jebakan used to vs be used to, serta rumus aktif-pasif Causative (make, have, get, let, help).",
    estMinutes: 55,
    prereqText: "Bab 3–7 (16 Tenses & Subject-Verb Agreement)",
    unlocksText: "Bab 9 (Verbals: Gerund, Infinitive & Participle)",
    goldenRules: [
      "HUKUM BESI MODAL: Setelah Modal murni (can, could, may, might, must, shall, should, will, would, had better, would rather), kata kerja berikutnya WAJIB berbentuk Bare Infinitive (V1 murni: be / have / V1)—HARAM ditambah -s, -ed, -ing, atau 'to'!",
      "HUKUM MUTLAK PASSIVE VOICE: Tidak akan pernah ada makna pasif tanpa pasangan [Keluarga BE + V3]! Sebaliknya, kata kerja INTRANSITIF (occur, happen, exist, consist, appear, rise, fall, die, arrive) HARAM dipasifkan!",
      "Bedakan tiga kembar 'USED': (1) 'used to + V1' = kebiasaan/keadaan dulu yg kini berhenti; (2) 'be/get used to + V-ing / Noun' = terbiasa dengan; (3) 'be used to + V1' (subjek benda mati!) = digunakan untuk!",
      "CAUSATIVE: 'make / have / let + Orang + V1 murni' vs 'get + Orang + TO V1'; tetapi jika objeknya BENDA yang dikenai aksi (Pasif): 'have / get + Benda + V3'!"
    ],
    sections: [
      {
        heading: "8.1 Simple Modals, Semi-Modals & Perfect Modals (Deduksi/Penyesalan Masa Lalu)",
        prose: `<p>Di TOEFL, kesalahan Modals terbagi menjadi dua: <strong>kesalahan bentuk</strong> (menulis <em>can obtains</em>, <em>must to go</em>, atau <em>would has</em>) dan <strong>kesalahan waktu</strong> (memakai modal masa kini untuk menyimpulkan kejadian masa lalu, padahal seharusnya memakai <strong>Perfect Modal: <code>Modal + have + V3</code></strong>!).</p>`,
        table: {
          caption: "Peta Lengkap Modals, Semi-Modals & Perfect Modals di TOEFL",
          headers: ["Konstruksi", "Rumus Wajib", "Makna Akademik & Logis di TOEFL", "Contoh Standar TOEFL"],
          rows: [
            ["Simple Modals (Kini / Umum / Depan)", "can, could, may, might, must, should, will, would + V1 murni\n(Pasif: Modal + BE + V3)", "Kemampuan, izin/kemungkinan (may/might/could), keharusan/kesimpulan kuat masa kini (must), saran/ekspektasi (should).", "Lichens CAN SURVIVE extreme desiccation.\nSamples MUST BE STORED below freezing."],
            ["Had better & Would rather", "• had better (not) + V1\n• would rather (not) + V1\n(Beda subjek: S1 would rather + S2 + V2 / had V3!)", "'had better' = sebaiknya; 'would rather' = lebih memilih. Ingat: TANPA 'to'!", "Researchers would rather REPLICATE (bukan to replicate) the trial first."],
            ["MUST HAVE + V3", "must + have + V3\n(Pasif: must + have + been + V3)", "KESIMPULAN LOGIS PASTI tentang MASA LALU ('pasti dulu telah terjadi' berdasarkan bukti ilmiah!). BUKAN kewajiban!", "Deep channels on Mars indicate that liquid water MUST HAVE FLOWED across its surface billions of years ago."],
            ["COULD / MAY / MIGHT HAVE + V3", "could / may / might + have + V3", "KEMUNGKINAN di MASA LALU ('mungkin dulu telah terjadi'), atau kemampuan masa lalu yg tak terpakai (could have V3).", "An asteroid impact MAY HAVE TRIGGERED the sudden cooling."],
            ["SHOULD HAVE + V3", "should (not) + have + V3", "EKSPEKTASI TAK TERWUJUD / KRITIK MASA LALU ('seharusnya dulu dilakukan, faktanya TIDAK dilakukan'!).", "The engineers SHOULD HAVE REINFORCED the levee before the hurricane hit."],
            ["CAN'T / COULDN'T HAVE + V3", "cannot / could not + have + V3", "KEMUSTAHILAN LOGIS di MASA LALU ('mustahil dulu telah terjadi').", "Prehistoric artisans COULD NOT HAVE SMELTED iron without high-temperature furnaces."]
          ]
        },
        formulas: [
          {
            label: "Tiga Wajah 'USED TO' yang Paling Sering Menjebak di TOEFL!",
            formula: "1. [Orang/Tempat] + USED TO + V1 (dulu biasa/pernah)  |  2. [Makhluk Hidup] + BE/GET USED TO + V-ing/Noun (terbiasa dgn)  |  3. [Benda/Alat] + BE USED TO + V1 / FOR V-ing (dipakai untuk)",
            note: "Cek SUBJEKNYA! Jika subjeknya Manusia: 'Sherpas ARE USED TO CLIMBING (terbiasa mendaki) at high altitudes.' Jika subjeknya Alat/Benda: 'Barometers ARE USED TO MEASURE / FOR MEASURING (dipakai untuk mengukur) air pressure!' Jangan terbalik!"
          }
        ]
      },
      {
        heading: "8.2 Sistem Lengkap Passive Voice, Stative Passives & Verb Haram Pasif",
        prose: `<p>Dalam kalimat <strong>Aktif</strong>, Subject melakukan pekerjaan. Dalam kalimat <strong>Pasif</strong>, Subject dikenai pekerjaan. Di soal <em>Structure</em> & <em>Written Expression</em>, gunakan <strong>3 Uji Cepat</strong> untuk mendeteksi apakah kata kerja wajib Aktif atau Pasif:</p>
        <ol>
          <li><strong>Uji Pelaku vs Penderita:</strong> Apakah subjeknya benda mati yang tidak mungkin melakukan aksi itu sendiri? (Misal: <em>The manuscript wrote...</em> -> SALAH! Naskah tidak bisa menulis sendiri -> <em>The manuscript <strong>was written</strong>...</em>).</li>
          <li><strong>Uji Direct Object:</strong> Untuk kata kerja transitif murni (seperti <em>discover, build, invent, publish, require, compose, locate</em>), jika <strong>TIDAK ADA Direct Object</strong> tepat di belakangnya (melainkan langsung titik, koma, atau preposisi <code>by / in / on / for / from</code>), maka 99% kata kerja tersebut <strong>WAJIB PASIF (<code>be + V3</code>)</strong>!</li>
          <li><strong>Uji Kata Kerja Intransitif (HARAM PASIF!):</strong> Sebaliknya, kata kerja intransitif <strong>TIDAK PERNAH BOLEH berbentuk <code>be + V3</code></strong>, apa pun subjeknya!</li>
        </ol>`,
        table: {
          caption: "Daftar Kata Kerja Intransitif HARAM PASIF & Daftar Stative Passive Prepositions",
          headers: ["Kategori", "Daftar Wajib Hafal", "Contoh SALAH vs BENAR di TOEFL"],
          rows: [
            ["15 Kata Kerja Intransitif HARAM PASIF!", "occur, happen, take place, exist, appear, disappear, vanish, consist (of), belong (to), depend (on), result (from/in), arise, rise, fall, collapse, die, arrive, remain, seem, emerge", "SALAH: The earthquake was occurred at dawn.\nBENAR: The earthquake OCCURRED at dawn.\nSALAH: Dinosaurs were disappeared 66 million years ago.\nBENAR: Dinosaurs DISAPPEARED 66 million years ago."],
            ["Stative Passives (Pasif tanpa 'by', memakai preposisi idiomatik baku!)", "• be composed of / be made up of\n• be made of (bahan fisik masih terlihat) vs be made from (bahan berubah kimiawi)\n• be known for (= terkenal krn) / be known as (= dikenal sbg)\n• be located in/at / be situated in\n• be dedicated/committed/devoted to (+ Noun/V-ing)\n• be associated with / be equipped with / be covered with\n• be involved in / be interested in / be based on", "SALAH: Coal is composed by carbon.\nBENAR: Coal IS COMPOSED OF carbon.\nSALAH: Marie Curie was known as her research.\nBENAR: Marie Curie WAS KNOWN FOR her research (atau KNOWN AS a physicist)."]
          ]
        }
      },
      {
        heading: "8.3 Causative Verbs (Make, Have, Get, Let, Help): Rumus Aktif & Pasif",
        prose: `<p><strong>Causative Verbs</strong> digunakan ketika Subjek tidak melakukan tindakan sendiri, melainkan <em>menyuruh, memaksa, meminta, atau mengizinkan</em> pihak lain melakukannya, atau menyuruh suatu benda dikerjakan. Kuncinya hanya satu: <strong>lihat siapa/apa yang berada tepat setelah kata kerja Causative!</strong> Apakah ia <strong>Pelaku (Aktif)</strong> atau <strong>Sasaran yang Dikerjai (Pasif)</strong>?</p>`,
        table: {
          caption: "Matriks Rumus Mutlak 5 Causative Verbs di TOEFL",
          headers: ["Causative Verb", "Nuansa Makna", "Rumus AKTIF (+ Pelaku / Orang)", "Rumus PASIF (+ Objek Benda yang Dikerjai)"],
          rows: [
            ["MAKE", "Memaksa / menyebabkan mutlak", "S + MAKE + Someone/Something + V1 murni!\n(Catatan: Jika 'make' sendiri dipasifkan -> WAJIB muncul 'to': 'be MADE TO V1'!)", "— (Gunakan have/get untuk pasif kausatif; Catatan: 'make + Obj + Adj/V3' sbg keadaan: 'make the text understood')"],
            ["HAVE", "Meminta / menugaskan (wewenang/jasa)", "S + HAVE + Someone + V1 murni!\n(The director HAD the technician CALIBRATE the lens.)", "S + HAVE + Something + V3!\n(The director HAD the lens CALIBRATED.)"],
            ["GET", "Membujuk / mengupayakan", "S + GET + Someone + TO + V1! (Pakai TO!)\n(She GOT the archive TO RELEASE the logs.)", "S + GET + Something + V3! (Tanpa to!)\n(She GOT the logs RELEASED.)"],
            ["LET", "Mengizinkan (= allow/permit)", "S + LET + Someone/Something + V1 murni!\n(Bandingkan: ALLOW / PERMIT / FORCE / CAUSE / ENABLE + Obj + TO V1!)", "S + LET + Something + BE + V3"],
            ["HELP", "Membantu", "S + HELP + Someone + V1 murni ATAU to V1\n(Keduanya benar di TOEFL; V1 murni sangat sering muncul!)", "—"]
          ]
        },
        xrayExamples: [
          {
            wrong: "High temperatures and intense pressure deep within the mantle make metamorphic rocks to recrystallize without melting.",
            right: "High temperatures and intense pressure deep within the mantle make metamorphic rocks recrystallize without melting.",
            breakdown: "[Subject: High temperatures and intense pressure...] + [Causative Verb: make] + [Active Agent: metamorphic rocks] + [Bare Infinitive (V1 murni): recrystallize]",
            note: "Berbeda dengan 'cause + Obj + TO V1', kata kerja kausatif aktif 'make' HARAM memakai 'to' (kecuali kalimatnya pasif: 'Metamorphic rocks ARE MADE TO recrystallize')."
          }
        ]
      }
    ],
    drills: [
      {
        q: "Fossilized pollen grains trapped in ancient lake sediments indicate that dense temperate forests _____ much of what is now arid steppe.",
        options: [
          "must once cover",
          "must have once covered",
          "should once cover",
          "must be covering once"
        ],
        answer: 1,
        explanation: "Bukti ilmiah saat ini ('indicate') digunakan untuk menarik KESIMPULAN LOGIS PASTI mengenai masa purba ('ancient lake sediments', 'once'). Rumus deduksi masa lalu adalah Perfect Modal: 'must + have + V3' ('must have once covered')."
      },
      {
        q: "Indigenous communities living in the high Andes are used to _____ in oxygen-thin air at elevations above 4,000 meters.",
        options: [
          "work",
          "working",
          "worked",
          "be working"
        ],
        answer: 1,
        explanation: "Subjeknya adalah manusia ('Indigenous communities') dan didahului oleh 'are used to' yang bermakna 'terbiasa dengan' (= accustomed to). Di sini 'to' adalah PREPOSISI, sehingga wajib diikuti Gerund (V-ing): 'working'!"
      },
      {
        q: "Cari bagian yang SALAH: 'A total solar eclipse <u>is occurred</u> (A) only when the Moon <u>passes</u> (B) directly between the Sun and Earth, <u>casting</u> (C) a narrow shadow <u>across</u> (D) the planet.'",
        options: [
          "(A) is occurred — seharusnya 'occurs' karena 'occur' adalah kata kerja intransitif yang HARAM dipasifkan",
          "(B) passes",
          "(C) casting",
          "(D) across"
        ],
        answer: 0,
        explanation: "Kata kerja 'occur' (sama halnya dengan 'happen' dan 'take place') adalah intransitif murni—tidak pernah memiliki objek dan TIDAK PERNAH boleh dibuat pasif ('is occurred' / 'was occurred' selalu 100% salah!). Ganti menjadi Simple Present aktif: 'occurs'."
      },
      {
        q: "Before submitting the telescope mirror for orbital assembly, NASA engineers had the entire optical surface _____ to nanometer precision.",
        options: [
          "polish",
          "to polish",
          "polished",
          "polishing"
        ],
        answer: 2,
        explanation: "Konstruksi Causative 'had + [Objek Benda: the entire optical surface]': permukaan cermin tidak memoles sendiri, melainkan DIPOLES (pasif). Rumus Causative Pasif adalah [have/get + Something + V3] -> 'polished'."
      },
      {
        q: "Symbiotic bacteria residing in the digestive tracts of termites help their hosts _____ tough cellulose fibers in wood.",
        options: [
          "breaking down",
          "broke down",
          "break down",
          "broken down"
        ],
        answer: 2,
        explanation: "Kata kerja 'help' diikuti objek pelaku ('their hosts') hanya mengizinkan Bare Infinitive (V1 murni: 'break down') atau To-Infinitive ('to break down'), tidak pernah V-ing atau V2/V3."
      }
    ],
    flashcards: [
      { front: "Apa perbedaan makna 'must have + V3' vs 'should have + V3'?", back: "'must have + V3' = kesimpulan logis bahwa sesuatu PASTI sudah terjadi di masa lalu; 'should have + V3' = sesuatu SEHARUSNYA dilakukan di masa lalu, tetapi faktanya TIDAK dilakukan." },
      { front: "Sebutkan 8 kata kerja intransitif yang paling sering dijebakkan dalam bentuk pasif palsu di TOEFL!", back: "occur, happen, take place, exist, consist, appear, disappear, rise/fall/collapse/die." },
      { front: "Bandingkan rumus Causative Aktif untuk MAKE, HAVE, dan GET, lalu rumus Pasifnya!", back: "Aktif: MAKE/HAVE + Orang + V1 murni; GET + Orang + TO V1.\nPasif: HAVE / GET + Benda + V3!" }
    ]
  },

  // =========================================================================
  // BAB 9: VERBALS — GERUND, INFINITIVE, PARTICIPLE & DANGLING MODIFIERS
  // =========================================================================
  {
    id: "bab-9",
    number: "Bab 9",
    phaseId: "fase-3",
    phaseLabel: "Fase III · Keselarasan & Transformasi Verb",
    title: "Verbals: Gerund, Infinitive, Participle & Jebakan Dangling Modifiers",
    subtitle: "Ketika kata kerja melepas jabatannya sebagai predikat dan beralih fungsi menjadi Kata Benda (Gerund/Infinitive) atau Kata Sifat (Participle)—beserta jebakan 'to + V-ing' dan Dangling Participle di awal kalimat.",
    estMinutes: 55,
    prereqText: "Bab 8 (Modals, Passive & Causative)",
    unlocksText: "Bab 10 & Bab 11 (Klausa Majemuk & Reduced Clauses)",
    goldenRules: [
      "HUKUM MUTLAK PREPOSISI: Setiap kata kerja yang diletakkan tepat setelah PREPOSISI (in, on, at, of, for, by, without, before, after, despite, upon) WAJIB berbentuk GERUND (V-ing)!",
      "WASPADAI FRASA BERAKHIRAN PREPOSISI 'TO': Frasa seperti 'look forward to, object to, contribute to, lead to, be dedicated to, be committed to, be accustomed to, be opposed to' menggunakan 'to' sebagai PREPOSISI, sehingga WAJIB diikuti V-ing (atau Noun), BUKAN V1!",
      "Untuk menyatakan TUJUAN ('agar / untuk'), bahasa Inggris akademik menggunakan TO-INFINITIVE ([in order] to + V1), BUKAN 'for + V-ing' (kecuali menjelaskan fungsi umum alat: 'a tool for cutting')!",
      "ATURAN ANTI-DANGLING PARTICIPLE: Jika kalimat dibuka oleh frasa V-ing atau V3 sebelum koma, maka SUBJECT klausa utama tepat setelah koma WAJIB merupakan entitas yang melakukan aksi V-ing atau mengalami aksi V3 tersebut!"
    ],
    sections: [
      {
        heading: "9.1 Gerund (V-ing sebagai Noun) vs To-Infinitive (to + V1): Daftar Verb Wajib & Jebakan 'To'",
        prose: `<p>Ketika dua kata kerja bertemu berurutan dalam satu klausa (misalnya <em>enjoy + read</em> atau <em>decide + go</em>), kata kerja pertama adalah <strong>Finite Verb</strong>, sedangkan kata kerja kedua <strong>wajib diubah menjadi Verbal</strong>—entah <strong>Gerund (<code>V-ing</code>)</strong> atau <strong>To-Infinitive (<code>to + V1</code>)</strong>, bergantung pada kata kerja pertamanya!</p>`,
        table: {
          caption: "Peta Wajib Hafal: Verb Peminta Gerund vs Verb Peminta To-Infinitive vs Preposisi 'To + V-ing'",
          headers: ["Kelompok Aturan", "Daftar Kata Kunci Frekuensi Tinggi di TOEFL", "Contoh Benar di TOEFL"],
          rows: [
            ["1. Verb + WAJIB GERUND (V-ing)", "admit, appreciate, avoid, consider, delay, deny, detest, discuss, enjoy, escape, finish, involve, keep, mind, miss, postpone, practice, quit, recall, recommend, resent, resist, risk, suggest, tolerate", "Astronomers AVOID OBSERVING (bukan to observe) near bright urban lights.\nThe panel SUGGESTED REVISING the protocol."],
            ["2. Frasa Preposisi 'TO' + WAJIB GERUND (V-ing)!\n(Jebakan Emas TOEFL!)", "contribute to, lead to, object to, resort to, look forward to, be dedicated to, be devoted to, be committed to, be accustomed to, be used to (terbiasa), be opposed to, prior to, in addition to, owing to, due to", "Deforestation CONTRIBUTES TO ACCELERATING (BUKAN contribute to accelerate!) soil erosion.\nShe WAS DEDICATED TO PRESERVING folk music."],
            ["3. Verb + WAJIB TO-INFINITIVE (to + V1)", "agree, appear, arrange, attempt, claim, decide, demand, deserve, endeavor, expect, fail, hesitate, hope, learn, manage, offer, plan, pretend, promise, refuse, seem, strive, tend, threaten, wish", "Early aviators FAILED TO RECOGNIZE wind shear.\nNoble gases TEND TO REMAIN chemically inert."],
            ["4. Verb + Object + TO-INFINITIVE", "allow, ask, cause, compel, convince, enable, encourage, force, instruct, invite, order, permit, persuade, remind, require, teach, tell, urge, warn", "Microscopes ENABLE biologists TO OBSERVE organelles. (Catatan: Jika tanpa objek, allow/permit/advise/recommend + V-ing: 'allows observing'!)"],
            ["5. Adjective & Ordinal/Superlative + TO-INFINITIVE", "• Adjective: easy, difficult, hard, impossible, likely, reluctant, eager, anxious, ready, fortunate, dangerous + to V1\n• the first / the second / the last / the only / the best + Noun + to V1", "Plutonium is DIFFICULT TO ISOLATE.\nValentina Tereshkova became THE FIRST woman TO ORBIT Earth."],
            ["6. Possessive sebelum Gerund (Formal TOEFL)", "Subject/Object + [Possessive Adjective / Noun's: his, their, its, Mendel's] + V-ing", "Historians appreciated HIS DOCUMENTING (lebih formal daripada 'him documenting') the oral dialect."]
          ]
        },
        formulas: [
          {
            label: "4 Kata Kerja dengan Perubahan Makna Tajam: Gerund vs Infinitive",
            formula: "• STOP + V-ing (berhenti melakukan X)  vs  STOP + to V1 (berhenti sejenak demi melakukan Y)\n• REMEMBER / FORGET + V-ing (ingat/lupa bahwa DULU sudah melakukan)  vs  + to V1 (ingat/lupa utk melakukan tugas)\n• TRY + V-ing (mencoba sbg eksperimen)  vs  TRY + to V1 (berusaha keras)",
            note: "Selain itu, setelah kata kerja persepsi (see, watch, hear, feel, observe, notice + Object): diikuti V1 murni (melihat aksi utuh dari awal-akhir) atau V-ing (melihat aksi sedang berlangsung)."
          }
        ]
      },
      {
        heading: "9.2 Participles sebagai Adjective (V-ing Aktif vs V3 Pasif) & Dangling Modifiers",
        prose: `<p>Ketika <code>V-ing</code> (<em>Present Participle</em>) atau <code>V3</code> (<em>Past Participle</em>) berfungsi menjelaskan kata benda, aturan pemilihannya sangat jernih:</p>
        <ul>
          <li>Gunakan <strong><code>V-ing</code> (Aktif / Penyebab)</strong> jika kata benda yang dijelaskan <em>melakukan tindakan</em> atau <em>menimbulkan efek</em>: <code>an <strong>exhausting</strong> journey</code> (perjalanan yang melelahkan), <code><strong>polluting</strong> industries</code> (industri yang mencemari), <code>rapidly <strong>growing</strong> cities</code>.</li>
          <li>Gunakan <strong><code>V3</code> (Pasif / Penerima)</strong> jika kata benda yang dijelaskan <em>menerima tindakan</em> atau <em>merasakan dampak</em>: <code><strong>exhausted</strong> climbers</code> (pendaki yang kelelahan), <code><strong>polluted</strong> estuaries</code> (muara yang tercemar), <code>newly <strong>discovered</strong> comets</code>.</li>
        </ul>
        <h4>Hukum Dangling Participial Phrases (Soal Favorit Structure No. 10–15!)</h4>
        <p>Sering kali sebuah kalimat dibuka oleh frasa Participle (<code>V-ing...</code>, <code>Having + V3...</code>, atau <code>V3...</code>) lalu diikuti tanda koma <code>,</code>. Karena frasa di depan koma tidak menulis subjeknya sendiri, secara tata bahasa ia <strong>meminjam kata tepat setelah koma (Subject klausa utama) sebagai pelakunya</strong>!</p>`,
        xrayExamples: [
          {
            wrong: "Orbiting the Earth at an altitude of 540 kilometers, astronomers used the Hubble Space Telescope to capture deep-field images.",
            right: "Orbiting the Earth at an altitude of 540 kilometers, the Hubble Space Telescope enabled astronomers to capture deep-field images.",
            breakdown: "[Active Participial Phrase: Orbiting the Earth at 540 km] , [Logical Subject that orbits!: the Hubble Space Telescope] + [Finite Verb: enabled...]",
            note: "Pada kalimat salah, tepat setelah koma muncul 'astronomers'—seolah-olah para astronomlah yang melayang mengorbit Bumi di ketinggian 540 km! Subjek tepat setelah koma WAJIB 'the Hubble Space Telescope'."
          },
          {
            wrong: "First synthesizing in 1907 by Leo Baekeland, Bakelite marked the dawn of the modern synthetic plastics industry.",
            right: "First synthesized in 1907 by Leo Baekeland, Bakelite marked the dawn of the modern synthetic plastics industry.",
            breakdown: "[Passive Participial Phrase: First synthesized in 1907 by Leo Baekeland] , [Logical Subject (Passive Receiver): Bakelite] + [Finite Verb: marked]",
            note: "Subjek setelah koma adalah 'Bakelite' (plastik). Plastik tidak menyintesis, melainkan DISINTESIS oleh Baekeland, sehingga wajib memakai V3 pasif 'synthesized' (bukan V-ing 'synthesizing')."
          }
        ]
      }
    ],
    drills: [
      {
        q: "Extensive wetland restoration along coastal deltas contributes significantly to _____ storm surges before they reach inland settlements.",
        options: [
          "absorb",
          "absorbing",
          "absorbed",
          "be absorbed"
        ],
        answer: 1,
        explanation: "Pada frasa 'contributes (significantly) to', kata 'to' adalah PREPOSISI (bukan penanda infinitive!). Karena diikuti objek langsung 'storm surges' (aktif menyerap gelombang badai), setelah preposisi 'to' wajib memakai Gerund aktif: 'absorbing'!"
      },
      {
        q: "Buried beneath thick layers of volcanic ash for nearly seventeen centuries, _____ preserved vivid frescoes and everyday household objects.",
        options: [
          "archaeologists excavating Pompeii",
          "the discovery of Pompeii",
          "the Roman city of Pompeii",
          "it was the city of Pompeii"
        ],
        answer: 2,
        explanation: "Tanyakan pada frasa pembuka sebelum koma: 'SIAPA/APA yang terkubur (Buried) di bawah abu vulkanik selama 17 abad?' Bukan arkeolognya (A), bukan penemuannya (B), dan D membuat kalimat gagal karena setelahnya masih ada verb 'preserved' tanpa konektor. Yang terkubur adalah kotanya: 'the Roman city of Pompeii'!"
      },
      {
        q: "Cari bagian yang SALAH: 'In 1928, Alexander Fleming became the first microbiologist <u>observing</u> (A) that mold of the genus Penicillium <u>could inhibit</u> (B) the growth of <u>surrounding</u> (C) bacterial <u>colonies</u> (D).'",
        options: [
          "(A) observing — seharusnya 'to observe' karena didahului ordinal 'the first + Noun'",
          "(B) could inhibit",
          "(C) surrounding",
          "(D) colonies"
        ],
        answer: 0,
        explanation: "Setelah ekspresi bilangan bertingkat ('the first, the second, the last, the only + Noun'), bahasa Inggris baku mewajibkan To-Infinitive ('the first microbiologist to observe...'), bukan Gerund/Participle 'observing'."
      },
      {
        q: "_____ their wings up to eighty times per second, hummingbirds are the only avian group capable of sustained backward flight.",
        options: [
          "Beat",
          "Beaten",
          "Beating",
          "They beat"
        ],
        answer: 2,
        explanation: "Subjek setelah koma adalah 'hummingbirds' dan sudah memiliki Finite Verb 'are' (jadi D salah karena comma splice, A juga verb). Karena burung kolibri secara AKTIF mengepakkan ('their wings' = ada objek langsung!), gunakan Present Participle aktif: 'Beating'."
      }
    ],
    flashcards: [
      { front: "Sebutkan 6 frasa populer di TOEFL yang berakhiran 'to' tetapi WAJIB diikuti V-ing (Gerund), bukan V1!", back: "contribute to, lead to, object to, look forward to, be dedicated/committed/devoted to, be accustomed/used to." },
      { front: "Apa syarat mutlak kalimat yang dibuka oleh frasa Participle (V-ing / V3) sebelum koma?", back: "Subject tepat setelah koma WAJIB merupakan pelaku (jika V-ing) atau sasaran penderita (jika V3) dari aksi participle tersebut (tidak boleh Dangling!)." },
      { front: "Bentuk verbal apa yang wajib dipakai setelah 'the first / the last / the only + Noun'?", back: "To-Infinitive (to + V1, atau pasif: to be + V3). Contoh: 'the first spacecraft to leave the solar system'." }
    ]
  }
);
