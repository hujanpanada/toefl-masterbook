// FASE I: FONDASI & ANATOMI KALIMAT TUNGGAL (Bab 0, Bab 1, Bab 2)
window.TOEFL_CHAPTERS = window.TOEFL_CHAPTERS || [];

window.TOEFL_CHAPTERS.push(
  // =========================================================================
  // BAB 0: PETA JALAN & ANATOMI TES TOEFL
  // =========================================================================
  {
    id: "bab-0",
    number: "Bab 0",
    phaseId: "fase-1",
    phaseLabel: "Fase I · Fondasi & Anatomi Kalimat",
    title: "Peta Jalan, Format Tes & Cara Belajar Berbasis Alur Struktur",
    subtitle: "Mengapa 80% pejuang TOEFL gagal saat belajar secara acak atau berdasarkan 'mudah-sulit', dan bagaimana menguasai mesin tata bahasa Inggris dari akar hingga puncak.",
    estMinutes: 15,
    prereqText: "Titik Awal (Tidak butuh prasyarat)",
    unlocksText: "Bab 1 (Kelas Kata & Morfologi)",
    goldenRules: [
      "Jangan belajar grammar berdasarkan label 'Basic–Intermediate–Advanced'; pelajari berdasarkan urutan ketergantungan komponen kalimat.",
      "Pada TOEFL ITP Structure & Written Expression (40 soal / 25 menit), Anda hanya punya rata-rata 37,5 detik per soal—kecepatan lahir dari pengenalan pola struktural, bukan menerjemahkan kata demi kata.",
      "Hampir setiap soal grammar TOEFL menguji salah satu dari 4 pilar: (1) Kelengkapan Subject–Finite Verb, (2) Ketepatan Waktu/Tenses & Keselarasan Verb, (3) Ketepatan Konektor & Klausa, atau (4) Bentuk Kata & Kesetaraan (Word Form & Parallelism)."
    ],
    sections: [
      {
        heading: "0.1 Mengapa Buku Ini Disusun Berdasarkan Alur Belajar (Bukan Tingkat Kesulitan)?",
        prose: `<p>Banyak buku persiapan TOEFL membagi materi menjadi <em>Easy, Medium, Hard</em>. Akibatnya fatal: Anda disuruh menghafal <em>Simple Present</em> di halaman awal, lalu melompat ke <em>Pronoun</em>, lalu tiba-tiba bertemu <em>Reduced Clause</em> di akhir tanpa pernah memahami bagaimana <em>Participle</em> dan <em>Adjective Clause</em> bekerja bersama.</p>
        <p>Bahasa Inggris pada hakikatnya adalah <strong>sistem arsitektur bertingkat</strong>. Anda tidak mungkin memahami <em>Subject-Verb Agreement</em> (Bab 7) sebelum tahu cara menyaring <em>Prepositional Phrase</em> yang menyamar sebagai subjek (Bab 2), dan Anda tidak mungkin memilih bentuk <em>Verb</em> yang tepat sebelum menguasai matriks <em>16 Tenses</em> sepenuhnya (Bab 3–6). Karena itu, panduan ini disusun mengikuti <strong>6 Fase Ketergantungan Konsep</strong>:</p>
        <ol>
          <li><strong>Fase I (Bab 0–2):</strong> Mengenali komponen kata (Noun, Verb, Adj, Adv, Determiner) lalu merakit kerangka <code>Subject + Finite Verb</code> murni tanpa terjebak pengganggu.</li>
          <li><strong>Fase II (Bab 3–6):</strong> Membedah mesin waktu bahasa Inggris secara utuh—seluruh <strong>16 Tenses</strong> dalam matriks <code>4 Waktu × 4 Aspek</code>, hukum <em>Stative Verbs</em>, kontras sinyal waktu, dan <em>Sequence of Tenses</em>.</li>
          <li><strong>Fase III (Bab 7–9):</strong> Mengendalikan keselarasan dan perubahan kata kerja: 18 aturan <em>Subject-Verb Agreement</em>, <em>Modals & Perfect Modals</em>, <em>Passive Voice</em>, <em>Causative</em>, serta membedakan kata kerja asli dari <em>Verbals</em> (Gerund, Infinitive, Participle).</li>
          <li><strong>Fase IV (Bab 10–11):</strong> Merakit kalimat majemuk dengan matematika konektor (<em>Noun, Adjective, Adverb Clauses</em>), lalu memangkasnya menjadi <em>Reduced Clauses</em>.</li>
          <li><strong>Fase V (Bab 12–14):</strong> Struktur tingkat lanjut & simetri kalimat: <em>Conditionals, Wish, Mandative Subjunctive, Parallelism, Comparisons, Inversion</em>, serta 12 jebakan spesifik <em>Written Expression</em>.</li>
          <li><strong>Fase VI (Bab 15):</strong> Penerapan struktural pada <em>Listening</em>, <em>Reading</em>, adaptasi <em>TOEFL iBT</em>, dan Ujian Simulasi Diagnostik penuh.</li>
        </ol>`
      },
      {
        heading: "0.2 Perbandingan Anatomi TOEFL ITP vs TOEFL iBT",
        prose: `<p>Sebelum menyelam ke aturan tata bahasa, kenali medan tempur Anda. Di Indonesia (untuk beasiswa LPDP dalam/luar negeri tertentu, CPNS/BUMN, syarat sidang skripsi/tesis, dan pertukaran akademik), <strong>TOEFL ITP (Institutional Testing Program)</strong> dan <strong>TOEFL iBT (Internet-Based Test)</strong> adalah dua standar resmi ETS.</p>`,
        table: {
          caption: "Perbandingan Struktur Resmi TOEFL ITP vs TOEFL iBT",
          headers: ["Komponen", "TOEFL ITP (Level 1)", "TOEFL iBT (Format Terbaru ETS)", "Peran Grammar & Tenses"],
          rows: [
            ["Listening", "50 Soal · ±35 Menit (Part A Short Dialogues, Part B Conversations, Part C Talks)", "28 Soal · ±36 Menit (3 Lectures + 2 Campus Conversations)", "Memahami Conditional, Wish, Negative Comparatives, Passive, dan Idiom"],
            ["Structure & Written Expression", "40 Soal · 25 Menit (No. 1–15 Structure, No. 16–40 Written Expression)", "Tidak diuji terpisah, melainkan dinilai langsung dalam rubrik Speaking & Writing", "100% penentu skor Seksi 2 ITP (nilai konversi hingga 68 poin -> berkontribusi ~226 poin total)"],
            ["Reading", "50 Soal · 55 Menit (5 teks akademik @ ±350 kata)", "20 Soal · 35 Menit (2 teks akademik mendalam @ ±700 kata)", "Membedah kalimat panjang 40+ kata yang penuh Reduced Clauses & Inversion"],
            ["Speaking & Writing", "Tidak ada", "Speaking: 4 Tasks (16 mnt) · Writing: 2 Tasks (29 mnt)", "Akurasi Tenses, Subjunctive, Clause Connectors, & bebas Run-on/Fragment wajib untuk skor 25–30"],
            ["Rentang Skor", "310 – 677 (Rata-rata konversi 3 seksi × 10 ÷ 3)", "0 – 120 (4 seksi × 30 poin)", "Seksi Structure adalah pendongkrak skor tercepat menuju 550–630+!"]
          ]
        }
      },
      {
        heading: "0.3 Manajemen Waktu Detik-demi-Detik di Seksi Structure & Written Expression",
        prose: `<p>Seksi 2 TOEFL ITP terdiri atas <strong>40 soal dalam 25 menit</strong>. Banyak peserta kehabisan waktu karena membaca seluruh kalimat lalu menerjemahkannya ke bahasa Indonesia. Gunakan pembagian waktu taktis berikut:</p>`,
        formulas: [
          {
            label: "Bagian A · Structure (Soal No. 1–15) — Target: Maksimal 10 Menit (±40 detik/soal)",
            formula: "1. Cari Finite Verb & Konektor lebih dulu  ->  2. Coret opsi yang membuat Double Subject / Double Verb  ->  3. Cek Tense & Agreement",
            note: "Jangan membaca arti kosakata sulit seperti istilah biologi atau astronomi; perlakukan kata benda asing cukup sebagai simbol [X]."
          },
          {
            label: "Bagian B · Written Expression (Soal No. 16–40) — Target: Maksimal 15 Menit (±35 detik/soal)",
            formula: "Cek 4 kata bergaris bawah (A, B, C, D) terhadap: (1) S-V Agreement & Tense  ->  (2) Word Form (-tion/-ous/-ly)  ->  (3) Pronoun/Article/Number  ->  (4) Parallelism/Preposition",
            note: "Kata yang TIDAK digarisbawahi adalah 100% BENAR dan menjadi petunjuk kunci (clue) seperti sinyal waktu atau subjek asli!"
          }
        ]
      }
    ],
    drills: [
      {
        q: "Dalam kalimat TOEFL sepanjang 35 kata pada bagian Structure, langkah PERTAMA yang paling efisien dilakukan dalam 5 detik awal adalah...",
        options: [
          "Menerjemahkan seluruh kata benda ilmiah agar paham topik kalimatnya",
          "Memindai keberadaan Finite Verb (kata kerja utama) dan Connector (kata hubung), serta mengurung Prepositional Phrases",
          "Membaca keempat pilihan jawaban A, B, C, D berdasarkan mana yang terdengar paling enak di telinga",
          "Mencari kata sifat yang paling panjang di akhir kalimat"
        ],
        answer: 1,
        explanation: "Mengandalkan 'feeling/telinga' atau menerjemahkan kosakata teknis membuang waktu dan mudah terjebak distractor ETS. Memindai kerangka Finite Verb + Connector langsung menyisihkan 2–3 opsi yang cacat struktur."
      },
      {
        q: "Pada soal Written Expression (nomor 16–40), bagian kalimat yang TIDAK diberi garis bawah berfungsi sebagai...",
        options: [
          "Bagian yang boleh diabaikan sama sekali karena tidak ditanyakan",
          "Bagian yang mungkin juga mengandung kesalahan tata bahasa tersembunyi",
          "Fakta gramatikal yang 100% benar dan wajib dijadikan patokan (seperti penanda waktu, jumlah subjek, atau pasangan konjungsi)",
          "Sekadar pengecoh panjang kalimat"
        ],
        answer: 2,
        explanation: "Bagian yang tidak bergaris bawah dijamin 100% benar oleh pembuat soal. Di sanalah petunjuk emas berada: misalnya kata 'in 1889' yang tidak digarisbawahi memaksa verb yang digarisbawahi wajib berbentuk Past Tense."
      }
    ],
    flashcards: [
      { front: "Berapa jumlah soal dan batas waktu Structure & Written Expression TOEFL ITP?", back: "40 soal dalam 25 menit (Nomor 1–15: Structure / melengkapi kalimat; Nomor 16–40: Written Expression / mencari garis bawah yang salah)." },
      { front: "Mengapa 'ear-testing' (menebak mana yang terdengar enak) berbahaya di TOEFL?", back: "Karena ETS sengaja membuat kalimat yang terdengar wajar dalam percakapan sehari-hari namun melanggar grammar formal akademik (misal: subjek jamak dipisahkan frasa preposisi tunggal panjang tepat di depan verb)." }
    ]
  },

  // =========================================================================
  // BAB 1: KELAS KATA & MORFOLOGI (PARTS OF SPEECH & WORD FORMS)
  // =========================================================================
  {
    id: "bab-1",
    number: "Bab 1",
    phaseId: "fase-1",
    phaseLabel: "Fase I · Fondasi & Anatomi Kalimat",
    title: "Kelas Kata, Sistem Noun–Determiner, Pronoun & Morfologi Word Form",
    subtitle: "Mengenal seluruh 'bahan baku' kalimat: bagaimana kata benda dihitung, bagaimana artikel & quantifier dipasangkan, aturan lengkap pronoun, hingga membedakan akhiran Noun, Verb, Adjective, dan Adverb.",
    estMinutes: 45,
    prereqText: "Bab 0 (Peta Jalan TOEFL)",
    unlocksText: "Bab 2 (Anatomi Kalimat Inti: Subject, Verb & Distractors)",
    goldenRules: [
      "Singular Countable Noun (kata benda tunggal yang dapat dihitung, seperti 'planet' atau 'researcher') HARAM berdiri sendirian tanpa determiner (a/an, the, my, this, each, one).",
      "Uncountable Noun (information, equipment, furniture, research, news, evidence, advice, traffic) SELALU dianggap TUNGGAL, tidak pernah berakhiran -s, dan tidak boleh memakai a/an/many/few/number of.",
      "Adjective hanya menjelaskan Noun atau menyusul Linking Verb; Adverb menjelaskan Verb, Adjective, Adverb lain, atau keseluruhan kalimat.",
      "Jangan tertukar antara Person Noun (chemist, architect, philosopher, critic) dan Field/Concept Noun (chemistry, architecture, philosophy, criticism)!"
    ],
    sections: [
      {
        heading: "1.1 Sistem Kata Benda (Nouns): Countable vs Uncountable & Jamak Tak Beraturan",
        prose: `<p>Di bagian <em>Written Expression</em>, sekitar 5–7 soal dari 25 soal selalu menguji ketelitian Anda terhadap kata benda. Kesalahan paling umum penutur Indonesia adalah menganggap semua kata benda bisa diberi akhiran <code>-s</code> atau menganggap kata seperti <em>informations</em> dan <em>equipments</em> itu sah (keduanya <strong>100% SALAH</strong> dalam bahasa Inggris!).</p>
        <p>Pahami tiga hukum mutlak kata benda bahasa Inggris:</p>
        <ul>
          <li><strong>Hukum Singular Countable Noun:</strong> Kata benda tunggal yang bisa dihitung (<em>book, theory, experiment, university</em>) <strong>tidak boleh telanjang</strong> tanpa penentu (determiner). Salah: <code>Scientist published paper.</code> Benar: <code><strong>A</strong> scientist published <strong>the</strong> paper.</code> atau dibuat jamak: <code>Scientists published papers.</code></li>
          <li><strong>Hukum Uncountable (Mass) Noun:</strong> Kata benda tak terhitung tidak memiliki bentuk jamak dan selalu memakai kata kerja <strong>tunggal</strong>. Untuk menghitungnya, gunakan satuan takaran: <em>a piece of equipment, an item of news, a body of evidence</em>.</li>
          <li><strong>Hukum Irregular & Latin/Greek Plurals:</strong> TOEFL merupakan tes akademik sehingga sangat gemar memakai kata benda ilmiah serapan Latin/Yunani yang bentuk jamaknya <strong>tidak berakhiran -s</strong>!</li>
        </ul>`,
        table: {
          caption: "Daftar Wajib Hafal: Uncountable Nouns & Irregular Academic Plurals di TOEFL",
          headers: ["Kategori", "Daftar Kata Frekuensi Tertinggi di TOEFL", "Aturan & Jebakan ETS"],
          rows: [
            ["Uncountable Nouns (Selalu Tunggal, TANPA -s)", "information, equipment, furniture, luggage, baggage, machinery, jewelry, scenery, traffic, advice, evidence, research, knowledge, news, progress, homework, work, money, weather, clothing", "SALAH: many informations / an equipment / these furnitures. BENAR: much information / a piece of equipment / this furniture IS..."],
            ["Latin/Greek: -on / -um -> -a", "criterion -> criteria, phenomenon -> phenomena, bacterium -> bacteria, datum -> data, curriculum -> curricula, medium -> media, stratum -> strata", "JEBAKAN: 'phenomena' dan 'criteria' adalah JAMAK! SALAH: a phenomena / this criteria. BENAR: a phenomenon / these criteria ARE..."],
            ["Latin: -is -> -es", "analysis -> analyses, crisis -> crises, hypothesis -> hypotheses, thesis -> theses, diagnosis -> diagnoses, oasis -> oases, parenthesis -> parentheses", "Tunggalnya berakhiran -is (one analysis is...), jamaknya -es (several analyses are...)."],
            ["Latin: -us -> -i & -a -> -ae", "alumnus -> alumni, fungus -> fungi, nucleus -> nuclei, stimulus -> stimuli, syllabus -> syllabi; alga -> algae, vertebra -> vertebrae, larva -> larvae", "Perhatikan: 'algae' jamak (Algae ARE photosynthetic organisms), tunggalnya 'alga'."],
            ["Irregular Klasik & Zero-Change Plurals", "child -> children, tooth -> teeth, foot -> feet, mouse -> mice, person -> people; species -> species, series -> series, sheep -> sheep, deer -> deer, fish -> fish, aircraft -> aircraft", "'species' dan 'series' punya ejaan SAMA untuk tunggal & jamak! Cek determiner-nya: 'This species IS...' vs 'These species ARE...'"],
            ["Person Noun vs Concept/Field Noun", "chemist vs chemistry · biologist vs biology · historian vs history · musician vs music · poet/poem vs poetry · critic vs criticism · politician vs politics · architect vs architecture", "ETS sering menulis: 'Emily Dickinson was a famous American poetry (SALAH -> poet!)' atau 'the founder of modern chemist (SALAH -> chemistry!)'."]
          ]
        },
        xrayExamples: [
          {
            wrong: "Recent researches have provided many new informations about a phenomena called bioluminescence.",
            right: "Recent research has provided much new information about a phenomenon called bioluminescence.",
            breakdown: "[Uncountable Subject: Recent research] + [Singular Verb: has provided] + [Uncountable Quantifier: much new information] + [Prep + Singular Determiner + Singular Latin Noun: about a phenomenon]",
            note: "Tiga jebakan sekaligus dalam satu kalimat: 'research' dan 'information' adalah uncountable (tanpa -s, pakai 'has' dan 'much'), sedangkan artikel 'a' mewajibkan bentuk tunggal 'phenomenon', bukan jamak 'phenomena'."
          }
        ]
      },
      {
        heading: "1.2 Sistem Determiner: Articles (a, an, the) & Quantifiers",
        prose: `<p>Setelah mengenali jenis kata benda, langkah logis berikutnya adalah memasangkan <strong>penentu (determiner)</strong> di depannya. Kesalahan memasangkan quantifier untuk kata benda dapat dihitung vs tak dapat dihitung muncul hampir di setiap paket soal TOEFL.</p>
        <h4>A. Aturan Presisi Artikel <code>a</code>, <code>an</code>, dan <code>the</code></h4>
        <ul>
          <li><strong><code>a</code> vs <code>an</code> ditentukan oleh BUNYI (fonetik), BUKAN huruf pertama!</strong>
            <ul>
              <li>Gunakan <code>a</code> di depan bunyi konsonan (termasuk bunyi <em>"yu"</em> dan <em>"wa"</em>): <code>a university</code>, <code>a European treaty</code>, <code>a uniform</code>, <code>a unique artifact</code>, <code>a unit</code>, <code>a universal law</code>, <code>a one-way street</code>.</li>
              <li>Gunakan <code>an</code> di depan bunyi vokal (termasuk huruf <em>h</em> bisu dan singkatan berbunyi vokal): <code>an hour</code>, <code>an honest judge</code>, <code>an heir</code>, <code>an herb</code> (AmE), <code>an X-ray</code> (dibaca <em>eks-rei</em>), <code>an MRI scan</code> (dibaca <em>em-ar-ai</em>).</li>
            </ul>
          </li>
          <li><strong>Kapan WAJIB memakai <code>the</code> di TOEFL:</strong>
            <ol>
              <li>Benda unik di alam semesta / konteks: <em>the Sun, the Moon, the Earth's crust, the atmosphere, the environment, the equator</em>.</li>
              <li>Bentuk <strong>Superlative</strong> & <strong>Ordinal Numbers</strong>: <em>the most abundant gas, the first satellite, the nineteenth century, the only survivor</em> (Catatan: jika nomor ditaruh setelah kata benda, TANPA <em>the</em>: <em>Chapter One, World War II</em>).</li>
              <li><strong>Alat musik</strong> yang dimainkan (dalam konteks umum): <em>play the piano, mastered the violin</em> (tetapi olahraga TANPA <em>the</em>: <em>play basketball, play chess</em>).</li>
              <li><strong>Dekade & kelompok kepulauan/pegunungan/sungai/samudra/negara berserikat:</strong> <em>in the 1920s, the Pacific Ocean, the Mississippi River, the Andes, the Philippines, the United States, the Netherlands</em> (tetapi danau tunggal, gunung tunggal, benua, dan negara biasa TANPA <em>the</em>: <em>Lake Superior, Mount Everest, Asia, France</em>).</li>
              <li>Pola spesifik <code>the + Noun + of + Noun</code> (terutama konsep yang dibatasi): <em>the history of architecture</em> vs umum tanpa pembatas: <em>History teaches us...</em></li>
              <li>Bagian tubuh pada kalimat pasif/preposisi tindakan: <em>struck him on <strong>the</strong> head</em>; serta penemuan ilmiah tunggal sebagai kelas: <em><strong>The</strong> telegraph revolutionized communication</em>.</li>
            </ol>
          </li>
        </ul>`,
        table: {
          caption: "Matriks Pasangan Quantifier: Countable vs Uncountable (Wajib Presisi!)",
          headers: ["Makna", "HANYA untuk Countable Jamak (+ Noun-s)", "HANYA untuk Uncountable (+ Mass Noun)", "Bisa Keduanya"],
          rows: [
            ["Banyak", "many, a large/great number of, numerous, dozens of, scores of", "much, a large/great amount of, a great deal of", "a lot of, lots of, plenty of, abundant"],
            ["Sedikit (Positif = ada beberapa)", "a few (+ plural noun), several", "a little (+ uncountable noun)", "some"],
            ["Sangat Sedikit (Negatif = hampir tidak ada)", "few (+ plural noun), very few, only a few (hati-hati: 'only a few' = positif terbatas)", "little (+ uncountable noun), very little", "hardly any, scarcely any"],
            ["Lebih sedikit (Komparatif)", "fewer (+ plural noun: fewer accidents)", "less (+ uncountable noun: less pollution)", "— (JANGAN pakai 'less people' di TOEFL!)"],
            ["Setiap / Masing-masing", "both (+ 2 jamak), various, sundry", "—", "all, most, any, no, none of the (Catatan: each & every + SINGULAR Countable Noun!)"]
          ]
        },
        trapAlert: "JEBAKAN MATRIKS 'OTHER': Bedakan 5 bentuk ini dengan tajam! (1) 'another + Singular Countable Noun' (= satu lagi yang tak spesifik: another planet); (2) 'other + Plural/Uncountable Noun' (= yang lain secara umum: other planets); (3) 'others' (berdiri sendiri sebagai pronoun jamak TANPA noun di belakangnya! SALAH: others planets!); (4) 'the other + Singular/Plural Noun' (= sisa yang sudah spesifik/diketahui: one side... the other side); (5) 'the others' (pronoun jamak spesifik berdiri sendiri TANPA noun)."
      },
      {
        heading: "1.3 Sistem Pronoun Lengkap & Kesesuaian Antecedent",
        prose: `<p>Pronoun adalah kata ganti kata benda. Di TOEFL, kesalahan pronoun selalu jatuh pada salah satu dari <strong>4 jebakan</strong>:</p>
        <ol>
          <li><strong>Salah Kasus (Case Error):</strong> Memakai Object Pronoun di posisi Subject atau sebaliknya (misal setelah preposisi <code>between, except, among, for, to, with</code> <strong>WAJIB Object Pronoun</strong>: <em>between you and <strong>me</strong></em>, BUKAN <em>between you and I</em>!).</li>
          <li><strong>Possessive Adjective vs Possessive Pronoun & <code>its</code> vs <code>it's</code>:</strong> <code>its</code> = kepemilikan benda/hewan (tanpa apostrof!); <code>it's</code> = <em>it is / it has</em> (kontraksi tidak dipakai di tulisan formal TOEFL!).</li>
          <li><strong>Bentuk Reflexive Palsu:</strong> Dalam bahasa Inggris standar, <strong>TIDAK ADA</strong> kata <code>hisself</code>, <code>theirselves</code>, atau <code>ourself</code>! Yang benar adalah <code>himself</code>, <code>themselves</code>, dan <code>ourselves</code>. Gunakan reflexive ketika Subject dan Object merujuk entitas yang sama (<em>The octopus camouflages <strong>itself</strong></em>).</li>
          <li><strong>Pronoun–Antecedent Agreement (Kesesuaian Jumlah):</strong> Jika kata benda yang dirujuk (antecedent) tunggal, kata gantinya wajib tunggal (<code>it / its</code>); jika jamak, wajib jamak (<code>they / them / their</code>). ETS sangat suka menaruh kata benda tunggal di awal kalimat, lalu menyelipkan 15 kata, lalu di akhir kalimat memakai <code>their</code> (SALAH -> harus <code>its</code>!).</li>
        </ol>`,
        table: {
          caption: "Tabel Master 5 Kasus Pronoun Bahasa Inggris",
          headers: ["Subject (sebelum Verb)", "Object (setelah Verb / Preposisi)", "Possessive Adjective (+ WAJIB Noun)", "Possessive Pronoun (TANPA Noun)", "Reflexive / Intensive"],
          rows: [
            ["I", "me", "my + Noun", "mine", "myself"],
            ["you", "you", "your + Noun", "yours", "yourself / yourselves"],
            ["he", "him", "his + Noun", "his", "himself (BUKAN hisself!)"],
            ["she", "her", "her + Noun", "hers", "herself"],
            ["it", "it", "its + Noun (TANPA apostrof!)", "—", "itself"],
            ["we", "us", "our + Noun", "ours", "ourselves"],
            ["they", "them", "their + Noun", "theirs", "themselves (BUKAN theirselves!)"],
            ["one (formal)", "one", "one's + Noun (pakai apostrof!)", "—", "oneself"]
          ]
        },
        xrayExamples: [
          {
            wrong: "When a starfish loses one of their arms, they can regenerate a new limb within several months.",
            right: "When a starfish loses one of its arms, it can regenerate a new limb within several months.",
            breakdown: "[Antecedent Tunggal: a starfish] -> [Possessive Tunggal: its arms] -> [Subject Pronoun Tunggal: it can regenerate]",
            note: "Antecedent-nya adalah 'a starfish' (tunggal!). Kata 'arms' yang jamak sering menipu mata peserta sehingga membiarkan 'their' dan 'they'."
          }
        ]
      },
      {
        heading: "1.4 Morfologi Word Form: Membedakan Noun, Verb, Adjective & Adverb",
        prose: `<p>Soal <strong>Word Form</strong> menyumbang porsi terbesar di <em>Written Expression</em> (hingga 25% dari soal garis bawah!). Kabar baiknya: Anda bahkan tidak perlu tahu arti kamus suatu kata untuk menjawab benar—cukup kenali <strong>akhiran (suffix)</strong> dan <strong>slot posisi sintaksisnya</strong>!</p>`,
        table: {
          caption: "Peta Morfologi Akhiran Kata (Derivational Suffixes) & Slot Posisinya",
          headers: ["Kelas Kata", "Akhiran Penanda Khas (Suffixes)", "Contoh Keluarga Kata", "Slot Posisi Baku dalam Kalimat"],
          rows: [
            ["NOUN (Kata Benda)", "-tion/-sion, -ment, -ness, -ity/-ty, -ance/-ence, -ship, -hood, -ism, -cy, -ure, -logy; Pelaku: -er/-or, -ist, -ian, -ant/-ent, -ee", "creation, creativity, creator · significance · maintenance · diversity", "Setelah Determiner (a/the/my/many), setelah Adjective, sebagai Subject/Object, atau setelah Preposition."],
            ["VERB (Kata Kerja)", "-ize/-ise, -ify, -ate, -en (awalan en-: enable, enlarge)", "create · signify · maintain · diversify · strengthen · clarify", "Tepat setelah Subject (atau setelah Modal/Auxiliary: can clarify, has diversified)."],
            ["ADJECTIVE (Kata Sifat)", "-ous, -ful, -less, -able/-ible, -ive, -al/-ial, -ic/-ical, -ant/-ent, -ary/-ory, -ish, -y, V-ing / V3", "creative · significant · diverse · economical (hemat) vs economic (ekonomi) · historic vs historical", "(1) Sebelum Noun: [Adj + Noun]; (2) Setelah Linking Verb: [seem/become/remain/be + Adj]; (3) Setelah Indefinite Pronoun: [something unusual]."],
            ["ADVERB (Kata Keterangan)", "-ly (dibentuk dari Adj + -ly), -ward(s), -wise", "creatively · significantly · diversely · economically", "(1) Menjelaskan Verb biasa: [Verb + Adv] / [Adv + V3/V-ing]; (2) Menjelaskan Adjective: [Adv + Adj + Noun: 'extremely dense gas']; (3) Di awal kalimat sebelum koma: [Traditionally, ...]."]
          ]
        },
        formulas: [
          {
            label: "Rantai Modifikasi Emas TOEFL (Urutan Kata di Dalam Noun Phrase)",
            formula: "Determiner  +  Adverb  +  Adjective  +  Noun  (Contoh: a  remarkably  accurate  prediction)",
            note: "JANGAN menaruh Adjective untuk menjelaskan Adjective lain! SALAH: 'a remarkable accurate prediction' -> 'remarkable' wajib diubah menjadi Adverb 'remarkably' karena menjelaskan Adjective 'accurate'!"
          },
          {
            label: "Aturan Linking Verb vs Action Verb",
            formula: "Subject + Linking Verb (be, seem, appear, become, feel, look, smell, taste, sound, remain, stay, grow, prove) + ADJECTIVE",
            note: "Contoh: 'The alloy remains stable (Adj, BUKAN stably)' vs Action Verb dengan objek: 'The technician tested the alloy carefully (Adv)'."
          },
          {
            label: "Aturan Hyphenated Number-Noun Adjective (Kata Benda Pengukur Berstrip)",
            formula: "Determiner + Angka-Satuan(TUNGGAL!) + Noun  (Contoh: a five-hundred-page manuscript / a three-week voyage)",
            note: "Ketika angka + kata benda dirangkai tanda hubung (-) di depan kata benda lain, ia berubah menjadi ADJECTIVE sehingga TIDAK BOLEH berakhiran -s! SALAH: a three-weeks voyage."
          }
        ],
        trapAlert: "WASPADA IRREGULAR & CONFUSING ADVERBS! (1) 'good' adalah Adjective, 'well' adalah Adverb ('performs well'; 'well' hanya jadi Adjective jika berarti sehat: 'feels well'). (2) 'fast', 'hard', 'late', 'high', 'early' punya bentuk Adjective & Adverb yang SAMA (TANPA -ly!). Hati-hati: 'hardly' = hampir tidak (bukan dengan keras!), 'lately' = akhir-akhir ini (bukan terlambat!), 'highly' = sangat (abstrak: highly respected), 'nearly' = hampir. (3) Kata berakhiran -ly yang ternyata ADJECTIVE (bukan Adverb!): friendly, costly, likely, lively, lonely, lovely, deadly, scholarly, timely, daily, yearly!"
      }
    ],
    drills: [
      {
        q: "Pilih bagian yang SALAH (Written Expression): '<u>Many</u> (A) of the <u>equipments</u> (B) used in modern oceanography <u>rely</u> (C) on acoustic signals to map the seafloor <u>accurately</u> (D).'",
        options: [
          "(A) Many & (B) equipments — keduanya berkaitan dengan kesalahan menganggap 'equipment' sebagai countable noun",
          "(B) equipments saja — tetapi sebenarnya 'Many' dan 'rely' juga ikut cacat; dalam soal ETS standar: 'Much of the equipments (B) used... relies...'",
          "(C) rely",
          "(D) accurately"
        ],
        answer: 0,
        explanation: "Kata 'equipment' adalah Uncountable Noun murni! Ia TIDAK PERNAH boleh berakhiran -s ('equipments' selalu 100% salah di TOEFL) dan tidak boleh dipasangkan dengan 'many' atau verb jamak. Kalimat benarnya: 'Much of the equipment used in modern oceanography relies on acoustic signals to map the seafloor accurately.'"
      },
      {
        q: "The surface of Venus is shrouded by _____ clouds of sulfuric acid that trap thermal radiation.",
        options: [
          "extreme dense",
          "extremely densely",
          "extremely dense",
          "extremity dense"
        ],
        answer: 2,
        explanation: "Kita membutuhkan penjelas sebelum kata benda 'clouds'. Kata yang menjelaskan Noun 'clouds' wajib berupa Adjective ('dense'), sedangkan kata yang menjelaskan Adjective 'dense' wajib berupa Adverb ('extremely'). Pola: [Adverb + Adjective + Noun] = 'extremely dense clouds'."
      },
      {
        q: "During a _____ expedition across Antarctica, the glaciologists collected ice cores dating back 800,000 years.",
        options: [
          "four-months",
          "four-month",
          "four month's",
          "fourth-months"
        ],
        answer: 1,
        explanation: "Frasa angka + satuan yang dirangkai tanda hubung sebelum kata benda ('expedition') berfungsi sebagai Adjective. Dalam bahasa Inggris, Adjective tidak pernah berbentuk jamak (-s), sehingga wajib tunggal: 'a four-month expedition'."
      },
      {
        q: "Unlike _____ terrestrial mammals, bats possess forelimbs modified into true wings capable of sustained flight.",
        options: [
          "others",
          "another",
          "other",
          "the others"
        ],
        answer: 2,
        explanation: "Di belakang titik-titik terdapat Plural Countable Noun ('terrestrial mammals'). 'another' hanya untuk tunggal; 'others' dan 'the others' adalah pronoun yang HARAM diikuti kata benda. Hanya 'other' yang boleh diikuti kata benda jamak ('other terrestrial mammals')."
      },
      {
        q: "Cari bagian yang SALAH: '<u>A</u> (A) honest assessment of the <u>criteria</u> (B) reveals that the sample size <u>remained</u> (C) too <u>small</u> (D) for statistical certainty.'",
        options: [
          "(A) A — seharusnya 'An' karena huruf 'h' pada 'honest' tidak berbunyi (silent h)",
          "(B) criteria — seharusnya 'criterion'",
          "(C) remained — seharusnya 'was remaining'",
          "(D) small — seharusnya 'smally'"
        ],
        answer: 0,
        explanation: "Kata 'honest' dilafalkan dengan bunyi vokal di awal (/ˈɒnɪst/, silent h), sehingga wajib memakai artikel 'An' ('An honest assessment'). Opsi B ('the criteria' boleh jamak), C ('remained' adalah linking verb), dan D ('small' adalah adjective setelah linking verb 'remained') semuanya sudah benar."
      }
    ],
    flashcards: [
      { front: "Sebutkan 8 Uncountable Nouns jebakan terpopuler di TOEFL yang TIDAK PERNAH boleh diberi akhiran -s!", back: "information, equipment, furniture, research, advice, evidence, news, luggage/machinery/traffic." },
      { front: "Apa bentuk tunggal dari 'phenomena', 'criteria', 'analyses', dan 'bacteria'?", back: "phenomenon, criterion, analysis, bacterium." },
      { front: "Apa perbedaan 'hard' vs 'hardly' dan 'late' vs 'lately'?", back: "'hard' = keras/giat (Adj & Adv), sedangkan 'hardly' = hampir tidak! 'late' = terlambat (Adj & Adv), sedangkan 'lately' = baru-baru ini/akhir-akhir ini!" },
      { front: "Apa rumus rantai modifikasi di dalam Noun Phrase berpenjelas ganda?", back: "Determiner + Adverb + Adjective + Noun (contoh: 'an unusually rapid reaction', BUKAN 'unusual rapid')." }
    ]
  },

  // =========================================================================
  // BAB 2: ANATOMI KALIMAT INTI & PENGGANGGU (SUBJECT, FINITE VERB, DISTRACTORS)
  // =========================================================================
  {
    id: "bab-2",
    number: "Bab 2",
    phaseId: "fase-1",
    phaseLabel: "Fase I · Fondasi & Anatomi Kalimat",
    title: "Anatomi Kalimat Inti, Finite Verb vs Non-Finite & 3 Pengganggu Utama",
    subtitle: "Hukum kerangka tunggal bahasa Inggris: cara membedah kalimat 35 kata dalam 5 detik dengan membuang Prepositional Phrases, Appositives, dan Participial Modifiers—serta jebakan pasangan kata kerja Raise/Rise, Lay/Lie, Set/Sit.",
    estMinutes: 50,
    prereqText: "Bab 1 (Kelas Kata & Morfologi)",
    unlocksText: "Bab 3–6 (Sistem Lengkap 16 Tenses)",
    widgetId: "xray-stripper",
    goldenRules: [
      "HUKUM KERANGKA TUNGGAL: Setiap klausa independen bahasa Inggris WAJIB memiliki minimal dan maksimal 1 Subject + 1 Finite Verb (kecuali ada kata hubung / connector).",
      "Kata benda apa pun yang berada tepat setelah Preposisi (in, on, at, of, from, with, by, during, across, among, despite, throughout) adalah OBJECT OF PREPOSITION dan 100% TIDAK MUNGKIN menjadi Subject kalimat!",
      "V-ing sendirian (tanpa am/is/are/was/were), V3 sendirian (tanpa have/has/had/be), dan To + V1 BUKANLAH Finite Verb (kata kerja utama)!",
      "Appositive (frasa kata benda penjelas yang diapit dua koma, atau berada sebelum koma di awal kalimat) hanyalah keterangan sisipan—bukan Subject tambahan dan tidak butuh Verb sendiri."
    ],
    sections: [
      {
        heading: "2.1 Hukum Emas #1: Satu Subject + Satu Finite Verb",
        prose: `<p>Berbeda dengan bahasa Indonesia yang mengizinkan kalimat tanpa kata kerja (misalnya <em>"Gedung itu sangat tinggi"</em>), bahasa Inggris adalah bahasa yang <strong>berpusat pada kata kerja (verb-centric)</strong>. Kalimat <em>"The building very tall"</em> adalah cacat fatal karena kehilangan <strong>Finite Verb</strong> (<code>is</code>).</p>
        <p>Pada soal nomor 1–15 TOEFL ITP (Structure), <strong>lebih dari separuh soal</strong> bisa langsung dijawab hanya dengan mengecek apakah kalimat kehilangan Subject, kehilangan Finite Verb, atau justru kelebihan Subject (<em>Double Subject</em>: <code>The glacier it moved...</code> -> SALAH!).</p>
        <h4>Apa Saja yang Sah Menjadi Subject?</h4>
        <ol>
          <li><strong>Noun / Noun Phrase:</strong> <em><u>Subterranean rivers</u> carve limestone caves.</em></li>
          <li><strong>Pronoun:</strong> <em><u>They</u> dissolve calcium carbonate.</em></li>
          <li><strong>Gerund Phrase (<code>V-ing</code> sebagai kata benda):</strong> <em><u>Measuring seismic waves</u> requires sensitive instruments.</em></li>
          <li><strong>To-Infinitive Phrase:</strong> <em><u>To predict volcanic eruptions</u> remains challenging.</em></li>
          <li><strong>Noun Clause:</strong> <em><u>How migratory birds sense magnetic fields</u> intrigues biologists.</em></li>
          <li><strong>Dummy <code>It</code> / Expletive <code>There</code>:</strong> <em><u>It</u> is difficult to isolate the compound; <u>There</u> exist three isotopes of hydrogen.</em></li>
        </ol>`,
        table: {
          caption: " Perbedaan Kritis: FINITE VERB (Sah Jadi Predikat Utama) vs NON-FINITE (BUKAN Verb Utama!)",
          headers: ["Status", "Bentuk yang Termasuk", "Contoh BENAR (Kalimat Utuh)", "Contoh JEBAKAN TOEFL (Fragment / Tanpa Verb!)"],
          rows: [
            ["FINITE VERB (Sah menjadi Verb Utama kalimat)", "1. V1 / V1+s/es (breaks)\n2. V2 (broke)\n3. Aux + V-ing (is/was breaking)\n4. Have/Has/Had + V3 (has broken)\n5. Be + V3 [Pasif] (was broken)\n6. Modal + V1 (can break)", "The spacecraft orbits Jupiter.\nThe treaty was signed in 1959.", "—"],
            ["NON-FINITE #1: Bare V-ing (Participle/Gerund tanpa to be)", "orbiting, developing, containing, consisting", "The probe orbiting Jupiter sends data. ('sends' adalah Finite Verb; 'orbiting' hanya penjelas!)", "SALAH: The spacecraft orbiting Jupiter every three days. (Tidak ada Finite Verb!)"],
            ["NON-FINITE #2: Bare V3 (Past Participle tanpa have/be)", "discovered, built, known, located, published (hati-hati: V2 & V3 reguler sama-sama -ed! Bedakan lewat ada/tidaknya objek langsung!)", "Artifacts found in the tomb belonged to a king. ('found' = V3 pasif penjelas; 'belonged' = V2 utama!)", "SALAH: The temple built on the cliff by ancient monks. ('built' tanpa 'was' + diikuti 'by' adalah V3 pasif, BUKAN V2 aktif!)"],
            ["NON-FINITE #3: To-Infinitive", "to orbit, to discover, to be built", "Scientists hope to isolate the gene. ('hope' = Finite Verb)", "SALAH: Several nations to establish a lunar base by 2035. (Tanpa Finite Verb!)"]
          ]
        },
        trapAlert: "CARA KILAT MEMBEDAKAN V2 (Verb Utama Aktif) vs V3 (Participle Pasif Tanpa 'Be') UNTUK KATA BERAKHIRAN -ED: Ambil contoh kata 'constructed' (kata kerja transitif = membutuhkan objek). Jika tertulis: 'The Romans constructed an aqueduct' -> ada objek langsung ('an aqueduct'), berarti 'constructed' adalah V2 AKTIF (Finite Verb). Tetapi jika tertulis: 'The aqueduct constructed in 50 B.C. ...' -> TIDAK ADA objek langsung setelahnya (langsung preposisi 'in / by'), berarti 'constructed' adalah V3 PASIF (= 'which was constructed') yang BUKAN Finite Verb, sehingga kalimat itu MASIH BUTUH Finite Verb utama!"
      },
      {
        heading: "2.2 Tiga Pengganggu Utama (Distractors) yang Menyamar di Kalimat TOEFL",
        prose: `<p>Mengapa kalimat TOEFL terlihat begitu panjang dan menakutkan? Karena ETS menimbun kerangka sederhana <code>Subject + Verb</code> dengan tiga jenis "aksesoris" panjang. Begitu Anda mencoret ketiganya dengan pensil imajiner, kalimat 35 kata menyusut menjadi 4 kata!</p>
        <h4>Pengganggu 1: Prepositional Phrases (<code>Preposition + Noun Phrase</code>)</h4>
        <p>Hafalkan preposisi jebakan TOEFL: <code>in, on, at, of, to, for, from, with, without, by, about, under, over, above, below, between, among, through, throughout, across, along, around, during, despite, within, beyond, into, onto, upon, near, like, unlike, except</code>.</p>
        <p><strong>Aturan Besi:</strong> Kurung setiap preposisi hingga kata benda terakhirnya! Apa pun yang ada di dalam kurung itu <strong>BUKAN Subject</strong>. Bahkan jika sebuah kalimat dibuka oleh tiga Prepositional Phrase beruntun di awal kalimat tanpa koma atau dengan koma, jangan tertipu mengira itu Subject!</p>
        <h4>Pengganggu 2: Appositives (Frasa Kata Benda Penjelas Setara)</h4>
        <p>Appositive adalah frasa kata benda (Noun Phrase) yang diletakkan berdampingan dengan kata benda lain untuk memberi definisi atau jabatan tambahan, dan selalu dipisahkan oleh koma. Ada <strong>dua pola baku Appositive</strong> yang wajib Anda kuasai untuk soal Structure:</p>`,
        formulas: [
          {
            label: "Pola Appositive 1 (Di Tengah — Diapit DUA Koma)",
            formula: "Subject ,  [ Appositive Noun Phrase ] ,  Finite Verb ...",
            note: "Contoh: 'The peregrine falcon, [the fastest bird on Earth], reaches speeds over 300 km/h.' — Jangan taruh Verb atau 'it/which' tanpa verb di dalam Appositive!"
          },
          {
            label: "Pola Appositive 2 (Di Awal Kalimat — Diikuti SATU Koma Lalu Subject Asli!)",
            formula: "[ Appositive Noun Phrase ] ,  Subject  +  Finite Verb ...",
            note: "Contoh: '[A pioneer in radioactivity], Marie Curie won two Nobel Prizes.' — Jika di awal kalimat sebelum koma HANYA ada Noun Phrase tanpa preposisi dan tanpa verb, maka kata tepat setelah koma WAJIB berupa Subject yang setara maknanya!"
          }
        ],
        xrayExamples: [
          {
            wrong: "In the deep trenches of the western Pacific Ocean at depths exceeding ten kilometers live a remarkable variety of pressure-resistant organisms. (Wait: is 'live' or 'lives' right? Let's strip the distractors!)",
            right: "In the deep trenches of the western Pacific Ocean at depths exceeding ten kilometers lives a remarkable variety of pressure-resistant organisms. (atau: 'Through the narrow strait between the two islands flows a powerful tidal current.')",
            breakdown: "[Prep Phrase 1: In the deep trenches] [Prep Phrase 2: of the western Pacific Ocean] [Prep Phrase 3: at depths exceeding ten kilometers] + [Inverted Verb: flows/lives] + [True Subject: a powerful tidal current / a remarkable variety]",
            note: "Tiga Prepositional Phrase di awal kalimat semuanya BUKAN Subject! Ketika ekspresi tempat membuka kalimat tanpa koma, posisi Verb dan Subject berbalik (Inversion, dibahas tuntas di Bab 14)."
          },
          {
            wrong: " Tunguska event, it was a massive explosion in Siberia in 1908, flattened eighty million trees.",
            right: "The Tunguska event, a massive explosion in Siberia in 1908, flattened eighty million trees.",
            breakdown: "[Subject: The Tunguska event] , [Appositive: a massive explosion in Siberia in 1908] , [Finite Verb: flattened] [Object: eighty million trees]",
            note: "Menaruh 'it was' di antara dua koma tanpa kata hubung 'which' menciptakan dua klausa independen yang bertabrakan (Comma Splice). Cukup gunakan Noun Phrase murni sebagai Appositive!"
          }
        ]
      },
      {
        heading: "2.3 Lima Pola Kalimat & 3 Pasang Verb Transitif vs Intransitif Paling Mematikan",
        prose: `<p>Kata kerja dalam bahasa Inggris terbagi menjadi <strong>Transitive Verb (VT)</strong> yang <strong>WAJIB diikuti Direct Object</strong> (dan oleh sebab itu bisa dipasifkan) serta <strong>Intransitive Verb (VI)</strong> yang <strong>HARAM diikuti Direct Object langsung</strong> (dan <strong>TIDAK BISA dipasifkan</strong>!).</p>
        <p>ETS secara khusus sangat menggemari <strong>tiga pasang kata kerja kembar</strong> yang maknanya mirip tetapi status transitif/intransitifnya berlawanan. Hafalkan tabel ini sampai di luar kepala:</p>`,
        table: {
          caption: "3 Pasang Verb Paling Membingungkan di TOEFL: Transitive (+ Objek) vs Intransitive (Tanpa Objek)",
          headers: ["Pasangan Makna", "INTRANSITIVE (Tanpa Objek & Haram Pasif!)", "TRANSITIVE (Wajib Ada Objek, atau Bentuk Pasif be+V3!)", "Contoh Kontras TOEFL"],
          rows: [
            ["Naik vs Menaikkan", "RISE — ROSE — RISEN (rising)\n(naik/terbit sendiri)", "RAISE — RAISED — RAISED (raising)\n(menaikkan / mengangkat / membesarkan / mengumpulkan sesuatu)", "BENAR: Sea levels have RISEN rapidly. (tanpa objek)\nBENAR: Warming oceans RAISE sea levels. (ada objek 'sea levels')"],
            ["Berbaring/Terletak vs Meletakkan\n(Bonus: LIE - LIED - LIED = berbohong [VI])", "LIE — LAY — LAIN (lying)\n(berbaring / berada / terletak di suatu tempat)", "LAY — LAID — LAID (laying)\n(meletakkan / menaruh sesuatu / bertelur [lay eggs])", "WASPADA! V2 dari 'lie' (terletak) adalah 'LAY'!\nBENAR: The ruins LIE (V1) / LAY (V2) along the coast.\nBENAR: Workers LAID (V2 dari lay) cables across the seabed."],
            ["Duduk/Berada vs Menaruh/Mengatur", "SIT — SAT — SAT (sitting)\n(duduk / berada)", "SET — SET — SET (setting)\n(menaruh / mengatur / menetapkan sesuatu)", "BENAR: The observatory SITS atop an extinct volcano.\nBENAR: The treaty SET strict limits on emissions."]
          ]
        }
      }
    ],
    drills: [
      {
        q: "_____ a dense atmosphere composed primarily of nitrogen, Titan is the only moon in the solar system known to harbor stable liquid on its surface.",
        options: [
          "It possesses",
          "Possessing",
          "Possesses",
          "Because possesses"
        ],
        answer: 1,
        explanation: "Klausa utama setelah koma SUDAH lengkap memiliki Subject ('Titan') dan Finite Verb ('is'). Jika kita memilih A ('It possesses') tanpa konektor, terjadi tabrakan dua klausa (comma splice). C kehilangan subjek. D kehilangan subjek setelah 'Because'. Opsi B ('Possessing...') adalah Participial Modifier yang sah menjelaskan 'Titan'!"
      },
      {
        q: "The ancient city of Petra, _____ into rose-red sandstone cliffs in southern Jordan, served as a major caravan hub.",
        options: [
          "was carved",
          "it was carved",
          "carved",
          "carving"
        ],
        answer: 2,
        explanation: "Subject kalimat adalah 'The ancient city of Petra' dan Finite Verb utamanya sudah ada yaitu 'served'. Bagian di antara dua koma tidak boleh berisi Finite Verb lagi tanpa konektor (sehingga A dan B salah). Karena kota Petra 'dipahat' (pasif) dan tidak diikuti objek langsung, kita gunakan Past Participle 'carved' (= which was carved)."
      },
      {
        q: "Throughout the nineteenth century, rapid industrialization across Western Europe _____ millions of rural laborers toward urban manufacturing centers.",
        options: [
          "drawing",
          "to draw",
          "drawn",
          "drew"
        ],
        answer: 3,
        explanation: "Buang pengganggu: '[Throughout the nineteenth century], Subject = [rapid industrialization] [across Western Europe]'. Kalimat ini BELUM punya Finite Verb sama sekali! 'drawing', 'to draw', dan 'drawn' semuanya Non-Finite. Hanya 'drew' (V2 dari draw, selaras dengan sinyal lampau 'nineteenth century') yang merupakan Finite Verb."
      },
      {
        q: "Cari bagian yang SALAH: 'When water temperatures <u>raise</u> (A) above a critical threshold, reef-building corals <u>expel</u> (B) the symbiotic algae <u>living</u> (C) within <u>their</u> (D) tissues.'",
        options: [
          "(A) raise — seharusnya 'rise' karena tidak diikuti Direct Object (intransitif)",
          "(B) expel — seharusnya 'expels'",
          "(C) living — seharusnya 'lived'",
          "(D) their — seharusnya 'its'"
        ],
        answer: 0,
        explanation: "Setelah kata kerja di (A) langsung muncul prepositional phrase 'above a critical threshold' (tidak ada Direct Object!). Kata kerja 'raise' adalah transitif (wajib ada objek: raise something). Untuk makna 'naik sendiri', wajib memakai kata kerja intransitif 'rise' ('When water temperatures rise...')."
      },
      {
        q: "A masterpiece of Roman hydraulic engineering, _____ carried fresh water fifty kilometers from mountain springs to the town of Nîmes.",
        options: [
          "was the Pont du Gard",
          "for the Pont du Gard",
          "the Pont du Gard",
          "that the Pont du Gard"
        ],
        answer: 2,
        explanation: "Bagian sebelum koma ('A masterpiece of Roman hydraulic engineering,') adalah Appositive Noun Phrase di awal kalimat. Setelah koma sudah ada Finite Verb 'carried', sehingga titik-titik tepat setelah koma WAJIB diisi oleh Subject murni ('the Pont du Gard') yang dirujuk oleh appositive tersebut."
      }
    ],
    flashcards: [
      { front: "Mengapa kata benda setelah kata 'of', 'in', 'throughout', atau 'despite' tidak pernah bisa menjadi Subject?", back: "Karena kata benda setelah preposisi berstatus sebagai Object of Preposition—hanya kata benda yang bebas dari preposisi yang dapat menjadi Subject." },
      { front: "Sebutkan perubahan V1 – V2 – V3 – V-ing dari 'lie' (berbaring/terletak) vs 'lay' (meletakkan)!", back: "LIE (intransitif, tanpa objek): lie – lay – lain – lying. LAY (transitif, wajib objek): lay – laid – laid – laying. (Hati-hati: V2 dari 'lie' ejaannya persis 'lay'!)" },
      { front: "Bagaimana cara membedakan kata berakhiran -ed sebagai V2 (Finite Verb aktif) vs V3 (Participle pasif penjelas)?", back: "Untuk verb transitif (seperti build/discover/design): jika diikuti Direct Object langsung, ia adalah V2 aktif; jika langsung diikuti preposisi ('in', 'by', 'from') tanpa objek, ia adalah V3 pasif (bukan Finite Verb!)." }
    ]
  }
);
