// FASE II: MESIN WAKTU BAHASA INGGRIS — SISTEM LENGKAP 16 TENSES (Bab 3, Bab 4, Bab 5, Bab 6)
window.TOEFL_CHAPTERS = window.TOEFL_CHAPTERS || [];

window.TOEFL_CHAPTERS.push(
  // =========================================================================
  // BAB 3: LOGIKA MATRIKS 16 TENSES, IRREGULAR VERBS & STATIVE VERBS
  // =========================================================================
  {
    id: "bab-3",
    number: "Bab 3",
    phaseId: "fase-2",
    phaseLabel: "Fase II · Mesin Waktu 16 Tenses",
    title: "Logika Matriks 16 Tenses (4×4), Irregular Verbs Jebakan & Hukum Stative Verbs",
    subtitle: "Berhenti menghafal 16 rumus secara terpisah! Pahami mesin penggabung 4 Kerangka Waktu × 4 Aspek, kuasai Irregular Verbs jebakan TOEFL (seperti find vs found), dan pahami kata kerja yang haram memakai -ing.",
    estMinutes: 55,
    prereqText: "Bab 2 (Finite Verb vs Non-Finite Verb)",
    unlocksText: "Bab 4, 5, dan 6 (Penerapan Detail 16 Tenses & Harmony of Tenses)",
    widgetId: "tenses-simulator",
    goldenRules: [
      "16 Tenses bukanlah 16 aturan acak, melainkan perkalian sistematis antara 4 WAKTU (Present, Past, Future, Past Future) × 4 ASPEK (Simple, Continuous, Perfect, Perfect Continuous).",
      "Setiap Aspek memiliki DNA morfologi tetap: Continuous SELALU mengandung [BE + V-ing]; Perfect SELALU mengandung [HAVE + V3]; Perfect Continuous menggabungkan keduanya menjadi [HAVE + BEEN + V-ing]!",
      "STATIVE VERBS (kata kerja keadaan/mental/kepemilikan seperti know, believe, consist, contain, belong, own, seem, prefer) DILARANG memakai seluruh 8 tenses ber-aspek Continuous (-ing)!",
      "Waspadai pasangan kata kerja jebakan 'find–found–found' (menemukan) vs 'found–founded–founded' (mendirikan institusi/kota)!"
    ],
    sections: [
      {
        heading: "3.1 Membongkar Mesin Matriks 4 Waktu × 4 Aspek (Tanpa Hafalan Buta)",
        prose: `<p>Mengapa banyak pelajar lupa rumus <em>Future Perfect Continuous</em> atau <em>Past Future Perfect</em> tiga hari setelah menghafalnya? Karena mereka menghafalnya sebagai 16 kotak terpisah. Padahal bahasa Inggris merakit ke-16 tenses tersebut hanya dari <strong>empat blok bangunan</strong>!</p>
        <p>Setiap nama tense memberi tahu Anda <strong>persis</strong> cara merakit kata kerjanya dari kiri ke kanan:</p>
        <ol>
          <li><strong>Kata pertama menentukan WAKTU (pada kata kerja paling kiri!):</strong>
            <ul>
              <li><strong>Present</strong> = Bentuk ke-1 (<code>V1(s/es)</code>, <code>am/is/are</code>, <code>have/has</code>)</li>
              <li><strong>Past</strong> = Bentuk ke-2 (<code>V2</code>, <code>was/were</code>, <code>had</code>)</li>
              <li><strong>Future</strong> = Tambahkan modal <code>will + bentuk dasar murni (V1 / be / have)</code></li>
              <li><strong>Past Future</strong> = Mundurkan <code>will</code> menjadi <code>would + bentuk dasar murni (V1 / be / have)</code></li>
            </ul>
          </li>
          <li><strong>Kata berikutnya menentukan ASPEK (cara kita memandang jalannya peristiwa):</strong>
            <ul>
              <li><strong>Simple</strong> = Titik utuh / fakta / kebiasaan (cukup <code>V1</code> atau <code>V2</code>).</li>
              <li><strong>Continuous</strong> = Sedang berlangsung pada titik acuan -> wajib rakitan <code>BE + V-ing</code>.</li>
              <li><strong>Perfect</strong> = Sudah selesai / berdampak <em>sebelum</em> titik acuan -> wajib rakitan <code>HAVE + V3</code>.</li>
              <li><strong>Perfect Continuous</strong> = Sudah mulai sebelum titik acuan DAN masih berlangsung hingga titik acuan -> kawinkan <code>HAVE + V3</code> dengan <code>BE + V-ing</code> menjadi <strong><code>HAVE + BEEN + V-ing</code></strong>!</li>
            </ul>
          </li>
        </ol>
        <p>Gunakan <strong>Simulator Matriks 16 Tenses Interaktif</strong> di bawah bab ini untuk menguji bagaimana satu kalimat akademik berubah wujud secara otomatis di ke-16 tenses (aktif maupun pasif) beserta visualisasi garis waktunya!</p>`,
        table: {
          caption: "Tabel Master 16 Tenses: Rumus Inti dalam Satu Pandangan (4 Waktu × 4 Aspek)",
          headers: ["Kerangka Waktu", "1. SIMPLE (Titik / Fakta)", "2. CONTINUOUS (Sedang: be + V-ing)", "3. PERFECT (Sudah: have + V3)", "4. PERFECT CONTINUOUS (Durasi: have + been + V-ing)"],
          rows: [
            ["PRESENT (Kini)", "1. Simple Present\nV1 (s/es)", "2. Present Continuous\nam/is/are + V-ing", "3. Present Perfect\nhave/has + V3", "4. Present Perfect Cont.\nhave/has + been + V-ing"],
            ["PAST (Lampau)", "5. Simple Past\nV2", "6. Past Continuous\nwas/were + V-ing", "7. Past Perfect\nhad + V3", "8. Past Perfect Cont.\nhad + been + V-ing"],
            ["FUTURE (Depan)", "9. Simple Future\nwill + V1", "10. Future Continuous\nwill + be + V-ing", "11. Future Perfect\nwill + have + V3", "12. Future Perfect Cont.\nwill + have + been + V-ing"],
            ["PAST FUTURE (Depan dari Lampau)", "13. Simple Past Future\nwould + V1", "14. Past Future Cont.\nwould + be + V-ing", "15. Past Future Perfect\nwould + have + V3", "16. Past Future Perf. Cont.\nwould + have + been + V-ing"]
          ]
        }
      },
      {
        heading: "3.2 Irregular Verbs & Pasangan Verb Kembar Paling Sering Menjebak di TOEFL",
        prose: `<p>Di bagian <em>Written Expression</em>, ETS sangat jarang menguji kata kerja mudah seperti <em>go–went–gone</em>. Mereka sengaja memilih kata kerja tidak beraturan yang ejaannya menipu (misalnya menaruh <code>began</code> setelah <code>has</code>, menulis <code>broadcasted</code>, atau menukar <code>found</code> [menemukan] dengan <code>founded</code> [mendirikan]).</p>`,
        table: {
          caption: "Katalog Irregular Verbs & Verb Kembar Frekuensi Tertinggi di TOEFL",
          headers: ["Kelompok Pola", "Daftar Perubahan V1 — V2 — V3", "Catatan Jebakan Spesifik ETS"],
          rows: [
            ["Pola A–A–A (TIDAK BERUBAH sama sekali!)", "broadcast – broadcast – broadcast · cast – cast – cast · cost – cost – cost · cut – cut – cut · forecast – forecast – forecast · hit – hit – hit · hurt – hurt – hurt · put – put – put · quit – quit – quit · read – read – read · set – set – set · shed – shed – shed · shut – shut – shut · split – split – split · spread – spread – spread", "SALAH BESAR di TOEFL: 'costed', 'casted', 'spreaded', 'splitted', 'shedded'! Jika subjeknya tunggal lampau: 'The project cost (V2) millions' (tanpa -s = Past!)."],
            ["Pola Vokal i – a – u", "begin – began – begun · drink – drank – drunk · ring – rang – rung · shrink – shrank – shrunk · sing – sang – sung · sink – sank – sunk · spring – sprang – sprung · swim – swam – swum", "JEBAKAN FAVORIT: Menaruh V2 setelah have/has/had/be! SALAH: 'has began', 'was sank', 'had shrank' -> WAJIB V3: 'has begun', 'was sunk', 'had shrunk'!"],
            ["Pasangan Kembar Mematikan (Beda Arti!)", "1. FIND – FOUND – FOUND (menemukan)\n   vs FOUND – FOUNDED – FOUNDED (mendirikan organisasi/universitas/kota!)\n2. FALL – FELL – FALLEN (jatuh/turun)\n   vs FEEL – FELT – FELT (merasa)\n   vs FELL – FELLED – FELLED (menebang pohon)\n3. WIND – WOUND – WOUND (berkelok/memutar)\n   vs WOUND – WOUNDED – WOUNDED (melukai)\n4. HANG – HUNG – HUNG (menggantung benda)\n   vs HANG – HANGED – HANGED (menghukum gantung)", "Kalimat sejarah TOEFL: 'Harvard University was FOUNDED (didirikan, BUKAN found!) in 1636.'\n'Temperatures FELL (V2 dari fall, BUKAN felt!) sharply.'"],
            ["Irregular Akademik Lainnya yang Wajib Hafal", "arise – arose – arisen · bear – bore – borne (menanggung/melahirkan; catatan: 'was born' = lahir) · bind – bound – bound · breed – bred – bred · choose – chose – chosen · deal – dealt – dealt · flee – fled – fled · freeze – froze – frozen · grind – ground – ground · lead – led – led (BUKAN lead-lead!) · seek – sought – sought · shake – shook – shaken · strike – struck – struck · tear – tore – torn · weave – wove – woven · withdraw – withdrew – withdrawn", "Perhatikan ejaan V2/V3 dari 'lead' (memimpin/menyebabkan) adalah 'LED' (timah hitam baru dieja 'lead'). SALAH: 'have lead to' -> BENAR: 'have led to'."]
          ]
        }
      },
      {
        heading: "3.3 Hukum Stative (Non-Progressive) Verbs: Kata Kerja yang Haram Memakai -ing",
        prose: `<p>Dari ke-16 tenses di atas, <strong> separuhnya (8 tenses) adalah keluarga Continuous/Progressive</strong> yang menggunakan <code>be + V-ing</code>. Namun, tidak semua kata kerja menggambarkan aksi fisik yang sedang dikerjakan. Kata kerja yang menyatakan <strong>keadaan batin, kepemilikan, komposisi, atau persepsi pasif</strong> disebut <strong>Stative Verbs</strong>.</p>
        <p><strong>Hukum Besi:</strong> Stative Verbs <strong>TIDAK BOLEH</strong> dipakai dalam bentuk Continuous (<code>am/is/are/was/were/been + V-ing</code>), meskipun di dalam kalimat terdapat kata <em>right now, currently,</em> atau <em>for ten years</em>! Gunakan pasangan Simple atau Perfect-nya.</p>`,
        table: {
          caption: "5 Kelompok Stative Verbs & Pengecualian Kata Kerja Bermakna Ganda",
          headers: ["Kategori Stative", "Daftar Kata Kerja", "Makna STATIVE (HARAM -ing)", "Makna ACTION / Dinamis (BOLEH -ing)"],
          rows: [
            ["1. Mental & Kognisi", "know, believe, understand, realize, recognize, remember, forget, suppose, doubt, mean, agree", "Scientists know (BUKAN are knowing) the atomic mass.", "think (= berpendapat: I think so [Stative]) vs think (= memikirkan proses: Researchers are thinking of a new method [Action])"],
            ["2. Kepemilikan & Komposisi Ilmiah (Sangat Sering di TOEFL!)", "own, possess, belong to, consist of, contain, include, comprise, lack, owe", "The atmosphere consists of (BUKAN is consisting of) 78% nitrogen.", "have (= memiliki: Bats have wings [Stative]) vs have (= mengalami/makan: is having an effect / having dinner [Action])"],
            ["3. Keadaan, Ukuran & Penampilan", "be, seem, appear, look, resemble, cost, weigh, measure, equal, matter, exist", "The specimen weighs (BUKAN is weighing) four kilograms; It appears intact.", "appear (= tampil di panggung: is appearing in a play); weigh (= menimbang dgn alat: The chemist is weighing the powder)"],
            ["4. Indra / Persepsi", "see, hear, smell, taste, feel, sound", "The solution smells acidic. (memiliki bau = Stative)", "smell/taste (= mencium/mencicipi sengaja: The chef is tasting the broth)"],
            ["5. Emosi & Keinginan", "like, love, hate, dislike, prefer, want, need, wish, appreciate, envy", "Most amphibians need (BUKAN are needing) moist habitats.", "—"]
          ]
        }
      }
    ],
    drills: [
      {
        q: "The Massachusetts Institute of Technology, _____ in 1861 in response to the increasing industrialization of the United States, pioneered laboratory-based instruction.",
        options: [
          "found",
          "was founded",
          "founded",
          "finding"
        ],
        answer: 2,
        explanation: "Dua konsep diuji sekaligus: (1) MIT 'didirikan' -> kata kerja dasarnya adalah 'found – founded – founded' (bukan 'find – found – found'!). (2) Karena sudah ada Finite Verb utama 'pioneered', bagian appositive/reduced clause di antara dua koma wajib memakai V3 pasif murni tanpa 'was', yaitu 'founded' (= which was founded)."
      },
      {
        q: "Cari bagian yang SALAH: 'Although the human brain <u>weighs</u> (A) only about three pounds, it <u>is consisting</u> (B) of nearly eighty-six billion neurons that <u>transmit</u> (C) electrochemical signals <u>continuously</u> (D).'",
        options: [
          "(A) weighs",
          "(B) is consisting — seharusnya 'consists' karena 'consist' adalah Stative Verb",
          "(C) transmit",
          "(D) continuously"
        ],
        answer: 1,
        explanation: "Kata kerja 'consist (of)' menyatakan komposisi/keadaan tetap (Stative Verb) sehingga DILARANG keras menggunakan bentuk Continuous ('is consisting'). Bentuk yang benar adalah Simple Present 'consists'."
      },
      {
        q: "Over the past century, global vaccination campaigns have _____ the incidence of several once-deadly infectious diseases.",
        options: [
          "shrank",
          "shrunk",
          "shrink",
          "shrinking"
        ],
        answer: 1,
        explanation: "Setelah auxiliary 'have' pada Present Perfect wajib diikuti Past Participle (V3). Pola kata kerja 'shrink' adalah i–a–u: shrink (V1) – shrank (V2) – shrunk (V3). Memilih 'shrank' (V2) setelah 'have' adalah jebakan klasik TOEFL."
      },
      {
        q: "Cari bagian yang SALAH: 'The restoration of the nineteenth-century observatory <u>costed</u> (A) far more than the municipality <u>had anticipated</u> (B) when construction <u>began</u> (C) three years <u>ago</u> (D).'",
        options: [
          "(A) costed — seharusnya 'cost' karena perubahan verb-nya adalah cost–cost–cost",
          "(B) had anticipated",
          "(C) began",
          "(D) ago"
        ],
        answer: 0,
        explanation: "'cost' termasuk kelompok kata kerja A–A–A (cost – cost – cost) untuk arti berharga/memakan biaya. Bentuk 'costed' untuk harga bangunan tidak baku dalam grammar standar TOEFL."
      }
    ],
    flashcards: [
      { front: "Apa rumus struktural tetap untuk aspek Continuous, Perfect, dan Perfect Continuous?", back: "Continuous = BE + V-ing; Perfect = HAVE + V3; Perfect Continuous = HAVE + BEEN + V-ing." },
      { front: "Apa perbedaan 'find – found – found' dan 'found – founded – founded'?", back: "'find – found – found' = menemukan sesuatu; 'found – founded – founded' = mendirikan institusi, kota, atau organisasi." },
      { front: "Sebutkan 6 Stative Verbs ilmiah yang paling sering muncul di TOEFL dan haram memakai -ing!", back: "consist (of), contain, belong (to), possess/own, seem/appear (= tampak), know/understand/resemble." }
    ]
  },

  // =========================================================================
  // BAB 4: KELUARGA PRESENT TENSES (TENSES 1–4)
  // =========================================================================
  {
    id: "bab-4",
    number: "Bab 4",
    phaseId: "fase-2",
    phaseLabel: "Fase II · Mesin Waktu 16 Tenses",
    title: "Keluarga Present Tenses (Tenses 1–4) & Garis Batas dengan Masa Lampau",
    subtitle: "Menguasai Simple Present, Present Continuous, Present Perfect, dan Present Perfect Continuous—terutama kontras hidup-mati antara 'since 1990' (Present Perfect) vs 'in 1990' (Simple Past).",
    estMinutes: 50,
    prereqText: "Bab 3 (Logika Matriks Tenses & Stative Verbs)",
    unlocksText: "Bab 5 (Keluarga Past Tenses)",
    goldenRules: [
      "Simple Present adalah tense utama wacana ilmiah TOEFL untuk menyatakan hukum alam, definisi, sifat spesies, dan fakta geografis yang berlaku lintas waktu.",
      "Present Perfect (have/has + V3) WAJIB memiliki hubungan dengan masa kini. Begitu muncul penanda waktu lampau spesifik yang sudah putus (in 1985, yesterday, ago, during the Renaissance, when + V2), Present Perfect 100% GUGUR!",
      "Bedakan dengan presisi: 'SINCE + titik awal waktu' (since 1998, since the Industrial Revolution, since + S + V2) vs 'FOR + rentang durasi waktu' (for three decades, for centuries).",
      "Dalam pola 'since + Klausa', klausa setelah 'since' memakai Simple Past (V2), sedangkan klausa utamanya memakai Present Perfect (have/has + V3)!"
    ],
    sections: [
      {
        heading: "4.1 Tense #1 & #2: Simple Present vs Present Continuous",
        prose: `<p>Kedua tense ini sama-sama berada di zona waktu <strong>Present</strong>, tetapi memandang peristiwa dengan kacamata yang berlawanan: <strong>Simple Present</strong> memotret hal yang <em>permanen, berulang teratur, atau selalu benar secara ilmiah</em>, sedangkan <strong>Present Continuous</strong> memotret hal yang <em>sedang bergerak/berlangsung saat ini dan bersifat sementara</em>.</p>`,
        formulas: [
          {
            label: "Tense #1 · Simple Present (Fakta Ilmiah, Kebiasaan, Jadwal Tetap)",
            formula: "Aktif: S + V1 (tambah -s/-es jika He/She/It/Singular Noun)  |  Negatif: S + do/does + not + V1  |  Pasif: S + am/is/are + V3",
            note: "Aturan Ejaan -s/-es: Akhiran -s, -sh, -ch, -x, -z, -o ditambah -es (passes, reaches, goes); Konsonan + y menjadi -ies (carries, relies); Vokal + y cukup -s (plays, conveys). Penekanan afirmatif: 'do/does + V1' (e.g., Whales DO breathe air)."
          },
          {
            label: "Tense #2 · Present Continuous (Sedang Terjadi Kini & Tren Sementara)",
            formula: "Aktif: S + am/is/are + V-ing  |  Negatif: S + am/is/are + not + V-ing  |  Pasif: S + am/is/are + being + V3",
            note: "Sinyal khas: currently, at present, right now, these days, nowadays. Ingat ejaan -ing: akhiran -ie berubah menjadi -ying (die -> dying, lie -> lying, tie -> tying)!"
          }
        ],
        xrayExamples: [
          {
            wrong: "Water is freezing at zero degrees Celsius under standard atmospheric pressure.",
            right: "Water freezes at zero degrees Celsius under standard atmospheric pressure.",
            breakdown: "[Uncountable Subject: Water] + [Simple Present Scientific Fact: freezes] + [Conditions: at zero degrees Celsius...]",
            note: "Hukum fisika atau sifat alamiah zat bukan kejadian sementara, sehingga wajib memakai Simple Present ('freezes'), bukan Present Continuous."
          }
        ]
      },
      {
        heading: "4.2 Tense #3: Present Perfect — Sang Jembatan Masa Lalu ke Masa Kini",
        prose: `<p><strong>Present Perfect (<code>have/has + V3</code>)</strong> adalah salah satu tense yang <strong>paling sering diujikan di TOEFL</strong> karena bahasa Indonesia tidak memiliki padanan kata bantu yang membedakan <em>"sudah (waktu tak spesifik / masih berlaku)"</em> dengan <em>"sudah (pada tahun tertentu di masa lalu)"</em>.</p>
        <p>Gunakan <strong>Present Perfect</strong> tepat pada <strong>4 situasi berikut</strong>:</p>
        <ol>
          <li><strong>Keadaan/aksi yang dimulai di masa lalu dan MASIH BERLANJUT hingga detik ini:</strong> Ditandai oleh <code>since + titik awal</code>, <code>for + durasi</code>, <code>up to now</code>, <code>so far</code>, <code>to date</code>, <code>hitherto</code>.<br>
          <em>Contoh:</em> <code>Seismologists <strong>have recorded</strong> tremors along the fault <strong>since 1932</strong>.</code></li>
          <li><strong>Perubahan atau perkembangan bertahap dalam rentang waktu yang menyentuh masa kini:</strong> Ditandai oleh <code>in recent years</code>, <code>over the past two decades</code>, <code>during the last few centuries</code>, <code>within the past month</code>.<br>
          <em>Contoh:</em> <code>Solar cell efficiency <strong>has improved</strong> dramatically <strong>over the past decade</strong>.</code></li>
          <li><strong>Peristiwa masa lalu dengan waktu yang TIDAK DISEBUTKAN (Indefinite Past) karena yang dipentingkan adalah hasil/dampaknya sekarang:</strong> Ditandai oleh <code>already</code>, <code>just</code>, <code>yet</code> (negatif/tanya), <code>recently</code>, <code>lately</code>.<br>
          <em>Contoh:</em> <code>Researchers <strong>have identified</strong> a gene linked to drought resistance.</code> (Kapan persisnya tidak disebut; hasilnya kini kita tahu gen tersebut).</li>
          <li><strong>Pengalaman atau akumulasi berapa kali hingga saat ini + Pola Superlative:</strong> Ditandai oleh <code>ever</code>, <code>never</code>, <code>once / twice / several times</code>, serta konstruksi <code>This/It is the first (second / best / only) + Noun + that + S + <strong>have/has + V3</strong></code>!</li>
        </ol>`,
        formulas: [
          {
            label: "Rumus Emas Klausa 'SINCE' di TOEFL",
            formula: "S + have / has + V3  +  SINCE  +  [ Titik Waktu  ATAU  S + V2 (Simple Past!) ]",
            note: "Contoh: 'Global literacy rates HAVE RISEN steadily SINCE UNESCO LAUNCHED (V2) the initiative in 1965.' — Titik mulainya di masa lalu (launched = V2), rentang dampaknya sampai sekarang (have risen)!"
          }
        ],
        trapAlert: "PERBATASAN HIDUP-MATI TOEFL (Present Perfect vs Simple Past): Perhatikan kontras minimal kata depan waktu ini!\n• 'IN 1995' / 'DURING the 1990s' / 'ten years AGO' / 'LAST century' -> Waktu sudah berakhir/terputus -> WAJIB SIMPLE PAST (V2 / was-were V3)!\n• 'SINCE 1995' / 'OVER the past ten years' / 'IN recent years' / 'FOR the last century' -> Menyentuh titik sekarang -> WAJIB PRESENT PERFECT (have/has V3)!"
      },
      {
        heading: "4.3 Tense #4: Present Perfect Continuous & Kontrasnya dengan Present Perfect",
        prose: `<p><strong>Present Perfect Continuous (<code>have/has + been + V-ing</code>)</strong> juga menghubungkan masa lalu ke masa kini memakai <code>since</code> dan <code>for</code>. Lalu apa bedanya dengan Present Perfect biasa?</p>`,
        table: {
          caption: "Perbandingan Tajam: Present Perfect vs Present Perfect Continuous",
          headers: ["Dimensi", "Present Perfect (have/has + V3)", "Present Perfect Continuous (have/has + been + V-ing)"],
          rows: [
            ["Fokus Utama", "HASIL AKHIR (completion), pencapaian, atau BERAPA KALI sesuatu telah terjadi", "PROSES & DURASI aktivitas yang terus-menerus berjalan tanpa henti"],
            ["Pertanyaan yang Dijawab", "How many? How much? Has it been achieved?", "How long has the activity been going on?"],
            ["Kompatibilitas Stative Verbs", "BOLEH (Dr. Kim has known her colleague for 20 years)", "HARAM (TIDAK BOLEH 'has been knowing' / 'have been belonging'!)"],
            ["Contoh Kontras", "The telescope HAS CAPTURED three thousand images so far. (ada angka hasil = 3.000 foto)", "The telescope HAS BEEN CAPTURING infrared data since midnight. (fokus aktivitas terus berjalan)"]
          ]
        }
      }
    ],
    drills: [
      {
        q: "Over the past four decades, advances in satellite altimetry _____ oceanographers to measure sea-surface height within a few centimeters.",
        options: [
          "enabled",
          "have enabled",
          "are enabling",
          "had enabled"
        ],
        answer: 1,
        explanation: "Penanda waktu 'Over the past four decades' (selama empat dekade terakhir hingga detik ini) adalah sinyal klasik Present Perfect! Subjek utamanya adalah 'advances' (jamak, abaikan 'in satellite altimetry'), sehingga jawabannya 'have enabled'."
      },
      {
        q: "Since commercial aviation _____ in the early twentieth century, engineers have continually refined wing aerodynamics to reduce drag.",
        options: [
          "has begun",
          "begins",
          "began",
          "had begun"
        ],
        answer: 2,
        explanation: "Perhatikan pola klausa 'SINCE': klausa utama ('engineers have continually refined') sudah memakai Present Perfect, sedangkan anak kalimat tepat setelah 'Since' menyatakan titik awal kejadian di masa lampau ('in the early twentieth century'), sehingga WAJIB memakai Simple Past (V2 = 'began')."
      },
      {
        q: "Cari bagian yang SALAH: 'Archaeologists <u>have uncovered</u> (A) the intact burial chamber of a Mayan ruler <u>during</u> (B) an excavation in northern Guatemala <u>three years ago</u> (C), <u>yielding</u> (D) priceless jade artifacts.'",
        options: [
          "(A) have uncovered — seharusnya 'uncovered' (Simple Past) karena ada penanda lampau spesifik 'three years ago'",
          "(B) during",
          "(C) three years ago",
          "(D) yielding"
        ],
        answer: 0,
        explanation: "Kata 'three years ago' tidak digarisbawahi, berarti kalimat ini terjadi pada titik lampau yang spesifik dan sudah selesai. Present Perfect ('have uncovered') HARAM bertemu 'ago', sehingga (A) salah dan harus diubah menjadi Simple Past 'uncovered'."
      },
      {
        q: "At standard room temperature, mercury _____ the only metallic element that exists in a liquid state.",
        options: [
          "is being",
          "has been",
          "is",
          "was"
        ],
        answer: 2,
        explanation: "Kalimat ini menyatakan fakta sains/kimia abadi yang berlaku setiap saat (ditambah klausa 'that exists' juga dalam Simple Present). Maka verb utamanya wajib Simple Present tunggal: 'is'."
      }
    ],
    flashcards: [
      { front: "Mengapa kalimat 'Einstein has published the theory of general relativity in 1915' salah mutlak?", back: "Karena ada waktu lampau spesifik ('in 1915') dan subjeknya tokoh sejarah yang sudah wafat—Present Perfect tidak boleh dipakai; wajib Simple Past ('published')." },
      { front: "Tense apa yang dipakai setelah 'Since' jika diikuti klausa (Subject + Verb)?", back: "Simple Past (S + V2)! Contoh: 'Since the treaty WAS signed, emissions HAVE DROPPED.'" },
      { front: "Bolehkah menulis 'The museum has been owning this painting since 1950'?", back: "TIDAK BOLEH! 'own' adalah Stative Verb sehingga haram memakai Continuous; wajib Present Perfect biasa: 'has owned'." }
    ]
  },

  // =========================================================================
  // BAB 5: KELUARGA PAST TENSES (TENSES 5–8)
  // =========================================================================
  {
    id: "bab-5",
    number: "Bab 5",
    phaseId: "fase-2",
    phaseLabel: "Fase II · Mesin Waktu 16 Tenses",
    title: "Keluarga Past Tenses (Tenses 5–8) & Kronologi Bertingkat Masa Lampau",
    subtitle: "Menyusun urutan peristiwa sejarah secara presisi: Simple Past untuk titik lampau, Past Continuous untuk aksi yang terpotong, serta Past Perfect & Past Perfect Continuous untuk kejadian yang mendahului masa lalu.",
    estMinutes: 50,
    prereqText: "Bab 4 (Keluarga Present Tenses)",
    unlocksText: "Bab 6 (Keluarga Future, Past Future & Harmony of Tenses)",
    goldenRules: [
      "Jika hanya ada SATU peristiwa di masa lampau (misal 'in 1879'), gunakan Simple Past (V2)—JANGAN langsung memakai Past Perfect (had + V3) tanpa adanya titik waktu/kejadian lampau kedua sebagai pembanding!",
      "Rumus Emas Past Perfect di TOEFL: begitu Anda melihat 'By + [Tahun Lampau]' (misal 'By 1910, ...') atau 'By the time + S + V2', klausa utamanya WAJIB memakai Past Perfect (had + V3 / had been + V3)!",
      "Pada aksi terinterupsi di masa lalu: aksi berdurasi yang sedang berjalan memakai Past Continuous (was/were V-ing), sedangkan aksi singkat yang memotongnya memakai Simple Past (V2).",
      "Untuk keadaan lampau yang sekarang sudah tidak ada lagi, 'used to + V1' bisa untuk aksi maupun keadaan ('There used to be a lake here'), sedangkan 'would + V1' HANYA untuk aksi berulang (TIDAK BOLEH 'There would be a lake here')."
    ],
    sections: [
      {
        heading: "5.1 Tense #5 & #6: Simple Past vs Past Continuous",
        prose: `<p>Sebagian besar bacaan sejarah, antropologi, dan biografi di TOEFL bergerak di zona masa lampau. Kuncinya adalah membedakan <strong>kejadian utuh/titik (Simple Past)</strong> dari <strong>kejadian latar yang sedang berlangsung saat titik lain terjadi (Past Continuous)</strong>.</p>`,
        formulas: [
          {
            label: "Tense #5 · Simple Past (Titik / Periode Lampau yang Sudah Selesai)",
            formula: "Aktif: S + V2  |  Negatif: S + did + not + V1 (Kembali ke V1!)  |  Penekanan: S + did + V1  |  Pasif: S + was/were + V3",
            note: "Sinyal khas: in [tahun lampau], during the Middle Ages, throughout the 1800s, centuries ago, formerly, once (= dahulu kala)."
          },
          {
            label: "Tense #6 · Past Continuous (Sedang Berlangsung di Titik Lampau / Terinterupsi)",
            formula: "Aktif: S + was/were + V-ing  |  Pasif: S + was/were + being + V3",
            note: "Tiga pola hubungan waktu: (1) Interupsi: 'WHEN + S + V2, S + was/were V-ing'; (2) Interupsi dgn While: 'WHILE + S + was/were V-ing, S + V2'; (3) Dua aksi paralel serentak: 'WHILE + S1 + was V-ing, S2 + was V-ing'."
          }
        ],
        xrayExamples: [
          {
            wrong: "While Henri Becquerel investigated phosphorescent uranium salts in 1896, he was accidentally discovering spontaneous radioactivity.",
            right: "While Henri Becquerel was investigating phosphorescent uranium salts in 1896, he accidentally discovered spontaneous radioactivity.",
            breakdown: "[Background Process (While): was investigating] + [Sudden Interrupting Event: accidentally discovered (V2)]",
            note: "Proses meneliti garam uranium adalah aktivitas latar berdurasi (Past Continuous), sedangkan momen tak sengaja menemukan radioaktivitas adalah kejadian titik yang memotong proses tersebut (Simple Past)."
          }
        ]
      },
      {
        heading: "5.2 Tense #7 & #8: Past Perfect & Past Perfect Continuous ('The Past of the Past')",
        prose: `<p>Bayangkan garis waktu masa lalu memiliki dua lantai: <strong>Lantai-1 (Masa Lalu / <code>V2</code>)</strong>, misalnya tahun 1920, dan <strong>Lantai-2 (Lebih Lampau dari 1920 / <code>had + V3</code>)</strong>, misalnya tahun 1905. Kita memakai <strong>Past Perfect</strong> untuk memberi tahu pembaca: <em>"Ketika peristiwa tahun 1920 itu terjadi, peristiwa tahun 1905 ini SUDAH TUNTAS lebih dulu!"</em></p>`,
        formulas: [
          {
            label: "Pola #1 Past Perfect Paling Sering Keluar di TOEFL: 'BY + Tahun/Waktu Lampau'",
            formula: "By + [Tahun/Titik Lampau, misal: By 1890 / By the end of the seventeenth century] ,  S + HAD + V3 (Pasif: HAD BEEN + V3)",
            note: "Kata 'By 1890' berarti 'paling lambat sebelum memasuki tahun 1890, hal itu sudah selesai terjadi'. Jangan tertukar dengan 'In 1890' (Simple Past)!"
          },
          {
            label: "Pola #2 Past Perfect: 'BY THE TIME / BEFORE / WHEN + Simple Past'",
            formula: "By the time + S + V2 ,  S + HAD + V3   |   After + S + HAD + V3 ,  S + V2",
            note: "Catatan ETS: Pada kata hubung 'before' dan 'after', karena urutan waktunya sudah eksplisit dari arti konjungsinya, bahasa Inggris modern kadang mengizinkan Simple Past (V2), tetapi jika di opsi tersedia 'had + V3' untuk kejadian pertama (dan tidak ada cacat lain), 'had + V3' tetap sangat kuat. Namun pada 'BY 1890' dan 'BY THE TIME + V2', Past Perfect adalah WAJIB MUTLAK!"
          },
          {
            label: "Pola #3 Inversi Waktu Lampau Beruntun (No Sooner / Hardly / Scarcely)",
            formula: "No sooner + HAD + S + V3 + THAN + S + V2   |   Hardly / Scarcely + HAD + S + V3 + WHEN + S + V2",
            note: "Perhatikan pasangan jodohnya! 'No sooner' WAJIB berpasangan dengan 'THAN' (bukan when!), sedangkan 'Hardly / Scarcely / Barely' WAJIB berpasangan dengan 'WHEN'!"
          },
          {
            label: "Tense #8 · Past Perfect Continuous (Durasi Sebelum Titik Lampau)",
            formula: "S + HAD + BEEN + V-ing  +  for [durasi]  +  before / when + S + V2",
            note: "Contoh: 'The expedition HAD BEEN TREKKING across the ice shelf for forty days when rations ran out.'"
          }
        ],
        table: {
          caption: "Kontras Tajam Tiga Penanda Tahun Lampau di TOEFL ('In 1900' vs 'Since 1900' vs 'By 1900')",
          headers: ["Preposisi Waktu", "Makna Logis di Garis Waktu", "Tense yang WAJIB Dipakai", "Contoh Kalimat Standar TOEFL"],
          rows: [
            ["IN 1900", "Terjadi tepat pada tahun 1900 (titik lampau selesai)", "Simple Past (V2 / was-were V3)", "In 1900, Max Planck proposed the quantum hypothesis."],
            ["SINCE 1900", "Mulai tahun 1900 terus berlanjut hingga SEKARANG", "Present Perfect (have/has V3)", "Since 1900, average global temperatures have risen noticeably."],
            ["BY 1900", "Sudah selesai SEBELUM mencapai batas tahun 1900", "Past Perfect (had V3 / had been V3)", "By 1900, railroads had linked every major industrial city in North America."]
          ]
        }
      }
    ],
    drills: [
      {
        q: "By the time the printing press arrived in Western Europe in the mid-fifteenth century, artisans in East Asia _____ movable type for several hundred years.",
        options: [
          "used",
          "have been using",
          "had been using",
          "were using"
        ],
        answer: 2,
        explanation: "Ada dua petunjuk kunci: (1) 'By the time + S + V2 (arrived)' menetapkan batas acuan di masa lampau (abad ke-15), dan (2) 'for several hundred years' menunjukkan durasi yang sudah berlangsung lama sebelum abad ke-15 tersebut. Kombinasi ini mewajibkan Past Perfect Continuous: 'had been using'!"
      },
      {
        q: "By 1920, women's suffrage movements across the United States _____ the ratification of the Nineteenth Amendment.",
        options: [
          "secured",
          "have secured",
          "had secured",
          "would secure"
        ],
        answer: 2,
        explanation: "Frasa pembuka 'By 1920' (= menjelang/sebelum batas tahun 1920 di masa lalu) adalah sinyal wajib untuk Past Perfect ('had secured'). Jika soalnya berbunyi 'In 1920', barulah jawabannya 'secured'."
      },
      {
        q: "No sooner _____ the signal from the lunar lander than the control room erupted in applause.",
        options: [
          "the antennas received",
          "did the antennas received",
          "had the antennas received",
          "have the antennas received"
        ],
        answer: 2,
        explanation: "Ungkapan negatif waktu 'No sooner ... than + S + V2' di awal kalimat mewajibkan INVERSI dalam bentuk Past Perfect: [No sooner + HAD + Subject + V3 + than + Subject + V2] -> 'No sooner had the antennas received...'."
      },
      {
        q: "Cari bagian yang SALAH: 'When Mount Vesuvius <u>erupted</u> (A) violently in A.D. 79, most residents of Pompeii <u>have been going</u> (B) about their daily routines and <u>had</u> (C) little warning of the impending <u>catastrophe</u> (D).'",
        options: [
          "(A) erupted",
          "(B) have been going — seharusnya 'were going' (Past Continuous) karena konteksnya 100% di tahun 79 Masehi",
          "(C) had",
          "(D) catastrophe"
        ],
        answer: 1,
        explanation: "Peristiwa sepenuhnya terjadi di tahun 79 Masehi ('When Mount Vesuvius erupted...'). Memakai kelompok Present ('have been going') menabrak kerangka waktu lampau. Untuk aksi yang sedang berjalan saat letusan terjadi, gunakan Past Continuous: 'were going'."
      }
    ],
    flashcards: [
      { front: "Apa perbedaan tense wajib antara 'In 1880', 'Since 1880', dan 'By 1880'?", back: "In 1880 -> Simple Past (V2); Since 1880 -> Present Perfect (have/has V3); By 1880 -> Past Perfect (had V3)." },
      { front: "Apa pasangan kata hubung wajib untuk 'No sooner' vs 'Hardly / Scarcely'?", back: "'No sooner ... THAN' vs 'Hardly / Scarcely ... WHEN' (dan jika ditaruh di awal kalimat, keduanya memicu inversi 'had + S + V3')." }
    ]
  },

  // =========================================================================
  // BAB 6: KELUARGA FUTURE (9–12), PAST FUTURE (13–16) & HARMONY OF TENSES
  // =========================================================================
  {
    id: "bab-6",
    number: "Bab 6",
    phaseId: "fase-2",
    phaseLabel: "Fase II · Mesin Waktu 16 Tenses",
    title: "Keluarga Future (9–12), Past Future (13–16) & Hukum Harmony of Tenses",
    subtitle: "Menuntaskan ke-16 tenses: hukum pelarangan 'will' di dalam klausa waktu, kontras Future Perfect vs Past Perfect, fungsi Past Future pada narasi sejarah, dan aturan keselarasan waktu lintas klausa.",
    estMinutes: 55,
    prereqText: "Bab 4 & Bab 5 (Present & Past Tenses)",
    unlocksText: "Bab 7 (18 Aturan Subject-Verb Agreement)",
    goldenRules: [
      "HUKUM BESI ADVERB TIME CLAUSE: DILARANG menggunakan 'will / would' di dalam anak kalimat waktu/syarat yang diawali when, while, before, after, as soon as, until, once, by the time, if, unless! Ganti 'will' menjadi Simple Present!",
      "PENGECUALIAN LEVEL MAHIR: Larangan 'will' HANYA berlaku pada Adverb Clause (keterangan waktu). Jika 'when' atau 'if/whether' membentuk Noun Clause (objek dari kata kerja 'know, wonder, ask, predict'), maka 'will' BOLEH dan WAJIB dipakai untuk masa depan!",
      "By + [Waktu Masa Depan, misal 'By 2040'] atau 'By the time + S + V1(s/es)' mewajibkan klausa utama memakai Future Perfect (will have + V3) atau Future Perfect Continuous (will have been + V-ing).",
      "HUKUM HARMONY OF TENSES: Jika kata kerja induk berbentuk Past (said, believed, discovered, feared, knew), maka kata kerja di anak kalimatnya tidak boleh berbentuk Present/Future (will/can/is/has), melainkan harus mundur ke Past/Past Future (would/could/was/had)—KECUALI menyatakan kebenaran ilmiah abadi!"
    ],
    sections: [
      {
        heading: "6.1 Keluarga Future Tenses (Tenses #9, #10, #11, #12) & Jebakan Klausa Waktu",
        prose: `<p>Keempat <strong>Future Tenses</strong> memproyeksikan keempat aspek (Simple, Continuous, Perfect, Perfect Continuous) ke masa depan dengan bantuan modal <code>will</code> (atau <code>be going to</code> pada Simple Future).</p>`,
        formulas: [
          {
            label: "Tense #9 · Simple Future  &  Tense #10 · Future Continuous",
            formula: "#9: S + will + V1 (Pasif: will + be + V3)   |   #10: S + will + be + V-ing",
            note: "'be going to + V1' dipakai untuk rencana yang sudah diniatkan atau prediksi dari tanda-tanda fisik saat ini. Di teks akademik TOEFL, 'will + V1' jauh lebih dominan."
          },
          {
            label: "Tense #11 · Future Perfect  &  Tense #12 · Future Perfect Continuous",
            formula: "#11: S + will + HAVE + V3 (Pasif: will + have + been + V3)   |   #12: S + will + HAVE + BEEN + V-ing",
            note: "Sinyal Emas: 'By + [waktu depan: By 2050 / By next semester]' atau 'By the time + S + V1(s/es)'. Ingat: setelah modal 'will', kata bantunya SELALU 'have' murni—TIDAK PERNAH 'will has' meskipun subjeknya tunggal!"
          }
        ],
        table: {
          caption: "Hukum Larangan 'Will' di Klausa Waktu vs Pengecualian Noun Clause (Sering Menjebak Skor 600+!)",
          headers: ["Jenis Klausa", "Posisi & Fungsi dalam Kalimat", "Aturan Pemakaian 'Will'", "Contoh Kalimat Benar vs Salah"],
          rows: [
            ["Adverb Clause of Time / Condition", "Menjelaskan KAPAN atau DENGAN SYARAT APA klausa utama terjadi (diawali when, before, after, as soon as, once, until, by the time, if, unless)", "DILARANG KERAS memakai 'will'! Wajib diganti Simple Present (V1/s) atau Present Perfect!", "SALAH: Once the ice sheet will melt, sea levels will rise.\nBENAR: Once the ice sheet MELTS, sea levels will rise."],
            ["Noun Clause (Objek Kata Kerja Mental/Tanya)", "Menjawab pertanyaan 'APA yang diketahui/ditanyakan?' setelah verb seperti know, predict, determine, wonder, ask", "BOLEH & WAJIB memakai 'will' jika maknanya masa depan!", "BENAR: Seismologists cannot predict WHEN the fault WILL RUPTURE next. ('when...' di sini adalah objek dari 'predict', bukan klausa keterangan waktu!)"]
          ]
        }
      },
      {
        heading: "6.2 Keluarga Past Future Tenses (Tenses #13, #14, #15, #16)",
        prose: `<p>Banyak pelajar bingung: <em>"Untuk apa ada Past Future? Bagaimana mungkin masa lalu sekaligus masa depan?"</em> Padahal di teks sejarah dan ilmiah TOEFL, keluarga <strong>Past Future</strong> muncul terus-menerus dalam <strong>dua fungsi krusial</strong>:</p>
        <ol>
          <li><strong>Future in the Past (Masa Depan dari Perspektif Titik Sejarah):</strong> Bayangkan kita bercerita tentang tahun 1961 ketika Presiden Kennedy berjanji bahwa manusia <em>akan</em> mendarat di Bulan pada tahun 1969. Tahun 1969 adalah <em>masa depan</em> bagi tahun 1961, tetapi dilihat dari titik kita membaca hari ini, semuanya berada di narasi lampau! Maka <code>will</code> dimundurkan menjadi <strong><code>would + V1</code></strong> (Tense #13).</li>
          <li><strong>Dunia Hipotesis / Pengandaian Tak Nyata (Conditionals Type 2 & Type 3):</strong>
            <ul>
              <li><strong>Tense #13 (<code>would + V1</code>) & Tense #14 (<code>would + be + V-ing</code>):</strong> Menyatakan akibat pengandaian yang bertentangan dengan fakta <em>hari ini</em> (Conditional Tipe 2).</li>
              <li><strong>Tense #15 (<code>would + have + V3</code>) & Tense #16 (<code>would + have + been + V-ing</code>):</strong> Menyatakan akibat pengandaian yang batal terjadi di <em>masa lampau</em> (Conditional Tipe 3).</li>
            </ul>
          </li>
        </ol>`,
        xrayExamples: [
          {
            wrong: "Early twentieth-century astronomers doubted that rockets will ever escape Earth's gravitational pull.",
            right: "Early twentieth-century astronomers doubted that rockets would ever escape Earth's gravitational pull.",
            breakdown: "[Main Clause (Past): astronomers doubted (V2)] + [Noun Clause (Past Future): that rockets would ever escape]",
            note: "Karena kata kerja utama 'doubted' terjadi di awal abad ke-20 (Past), pandangan mereka ke masa depan wajib menggunakan Past Future ('would escape'), bukan 'will escape'."
          }
        ]
      },
      {
        heading: "6.3 Hukum Emas Harmony (Sequence) of Tenses & 3 Pengecualian Sahnya",
        prose: `<p>Dalam kalimat majemuk TOEFL, tenses antar-klausa tidak boleh melompat sembarangan dari <em>Past</em> ke <em>Present</em>. Gunakan pedoman <strong>Sequence of Tenses</strong> berikut untuk memeriksa soal <em>Written Expression</em>:</p>`,
        table: {
          caption: "Aturan Keselarasan Waktu Antar-Klausa (Sequence of Tenses)",
          headers: ["Tense di Klausa Utama", "Tense yang Diizinkan di Anak Kalimat", "Contoh Benar di TOEFL"],
          rows: [
            ["Zona PRESENT / FUTURE\n(V1, is V-ing, has V3, will V1)", "Bebas sesuai logika waktu nyata! Bisa Present, Past (jika menyebut fakta lampau), maupun Future.", "Historians AGREE (Present) that the printing press ACCELERATED (Past) literacy."],
            ["Zona PAST (V2, was V-ing, had V3)", "WAJIB berada di Zona PAST juga:\n• Bersamaan -> Simple Past / Past Cont.\n• Lebih dulu -> Past Perfect (had V3)\n• Setelahnya -> Past Future (would V1)", "Darwin OBSERVED (V2) that finches on different islands POSSESSED (V2) distinct beaks and WOULD ADAPT (Past Future) to local seeds."],
            ["PENGECUALIAN 1: Kebenaran Ilmiah / Geografis Abadi", "Meskipun klausa utama Past (proved, demonstrated, realized), fakta alam abadi BOLEH tetap Simple Present!", "Copernicus DEMONSTRATED (V2) that the Earth ORBITS (Present) the Sun."],
            ["PENGECUALIAN 2: Perbandingan Lintas Zaman (than... today/now)", "Klausa perbandingan boleh memakai Present jika ada kontras eksplisit seperti 'today / now'.", "Atmospheric carbon levels WERE (V2) much higher during the Eocene than they ARE (Present) today."],
            ["PENGECUALIAN 3: Adjective Clause Fakta Kini", "Adjective clause yang menjelaskan status objek saat ini.", "In 1922, Carter entered the tomb that NOW ATTRACTS (Present) thousands of visitors."]
          ]
        }
      }
    ],
    drills: [
      {
        q: "By the time the James Webb Space Telescope completes its extended mission, it _____ infrared spectra from thousands of primordial galaxies.",
        options: [
          "collects",
          "has collected",
          "will have collected",
          "had collected"
        ],
        answer: 2,
        explanation: "Perhatikan klausa waktu 'By the time ... completes (Simple Present!)'—karena memakai Simple Present setelah 'By the time', acuannya adalah batas waktu di MASA DEPAN. Maka klausa utama wajib memakai Future Perfect: 'will have collected'."
      },
      {
        q: "Once the desalination plant _____ operational next quarter, it will supply forty percent of the island's potable water.",
        options: [
          "will become",
          "becomes",
          "became",
          "would become"
        ],
        answer: 1,
        explanation: "'Once' (= segera setelah) membuka Adverb Clause of Time untuk masa depan ('next quarter', klausa utama 'will supply'). Berdasarkan Hukum Besi Klausa Waktu, 'will' DILARANG masuk ke klausa 'Once' dan wajib diganti Simple Present: 'becomes'!"
      },
      {
        q: "Cari bagian yang SALAH: 'When builders <u>excavated</u> (A) the foundation in 1974, they <u>had</u> (B) no idea that the terracotta figures <u>will attract</u> (C) millions of tourists from <u>around</u> (D) the globe.'",
        options: [
          "(A) excavated",
          "(B) had",
          "(C) will attract — seharusnya 'would attract' (Simple Past Future) mengikuti kerangka lampau 1974",
          "(D) around"
        ],
        answer: 2,
        explanation: "Seluruh kerangka narasi berada di tahun 1974 ('excavated', 'they had no idea'). Masa depan dilihat dari tahun 1974 wajib mengalami backshift ke Past Future ('would attract'), bukan 'will attract'."
      },
      {
        q: "Meteorologists still cannot determine with certainty when the next El Niño cycle _____ or how intense its effects will be.",
        options: [
          "begins",
          "will begin",
          "began",
          "had begun"
        ],
        answer: 1,
        explanation: "Hati-hati jangan terjebak! Di sini 'when the next El Niño cycle...' BUKANlah Adverb Clause of Time, melainkan NOUN CLAUSE yang menjadi objek langsung dari kata kerja 'determine' (dan sejajar dengan 'or how intense its effects WILL BE'!). Karena merupakan Noun Clause masa depan, wajib memakai 'will begin'."
      }
    ],
    flashcards: [
      { front: "Kapan klausa yang diawali kata 'when' HARAM memakai 'will', dan kapan BOLEH memakai 'will'?", back: "HARAM memakai 'will' jika berfungsi sebagai Adverb Clause of Time ('When the lecture starts, ...'). BOLEH memakai 'will' jika berfungsi sebagai Noun Clause objek kata kerja ('Nobody knows when the lecture will start')." },
      { front: "Bandingkan pasangan tense klausa utama untuk: (1) 'By the time + S + V2' vs (2) 'By the time + S + V1(s/es)'!", back: "(1) By the time + S + V2 -> Past Perfect (S + had + V3).\n(2) By the time + S + V1(s/es) -> Future Perfect (S + will + have + V3)." },
      { front: "Apa pengecualian utama dari Hukum Harmony of Tenses ketika kata kerja induk berbentuk Past (misal: 'Galileo proved that...')?", back: "Jika anak kalimat menyatakan kebenaran ilmiah, hukum alam, atau fakta geografis abadi, anak kalimat boleh tetap menggunakan Simple Present." }
    ]
  }
);
