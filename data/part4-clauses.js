// FASE IV (Bab 10, Bab 11) & FASE V Bagian 1 (Bab 12): KLAUSA, REDUCED CLAUSES, CONDITIONALS & SUBJUNCTIVE
window.TOEFL_CHAPTERS = window.TOEFL_CHAPTERS || [];

window.TOEFL_CHAPTERS.push(
  // =========================================================================
  // BAB 10: MATEMATIKA KONEKTOR & TIGA KLAUSA SUBORDINAT
  // =========================================================================
  {
    id: "bab-10",
    number: "Bab 10",
    phaseId: "fase-4",
    phaseLabel: "Fase IV · Arsitektur Kalimat Majemuk",
    title: "Matematika Konektor, Coordinate Clauses & Tiga Klausa Subordinat (Noun, Adjective, Adverb)",
    subtitle: "Rumus pasti menghitung konektor vs kata kerja: merakit Noun Clause tanpa jebakan urutan tanya, membedakan who/whom/whose/in which pada Adjective Clause, dan memisahkan Conjunction vs Preposition pada Adverb Clause.",
    estMinutes: 60,
    prereqText: "Bab 2 (Subject & Finite Verb) & Bab 9 (Verbals)",
    unlocksText: "Bab 11 (Reduced Adjective & Adverb Clauses)",
    widgetId: "clause-calculator",
    goldenRules: [
      "RUMUS MATEMATIKA KLAUSA TOEFL: [Jumlah Finite Verb = Jumlah Konektor + 1]. Jika sebuah kalimat memiliki 2 Finite Verb, ia WAJIB memiliki tepat 1 Konektor; jika 3 Finite Verb, tepat 2 Konektor!",
      "HUKUM NOUN CLAUSE: Di dalam Noun Clause (anak kalimat di tengah/akhir kalimat yang diawali what/how/why/where/when/whether), urutan katanya WAJIB Statement Order [Connector + Subject + Verb]—DILARANG memakai urutan tanya [Connector + do/does/did/is + Subject + Verb]!",
      "HUKUM ADJECTIVE CLAUSE: 'that' DILARANG dipakai setelah tanda koma (non-restrictive) dan DILARANG dipakai tepat setelah preposisi (gunakan 'in which / to whom', BUKAN 'in that' untuk merujuk benda!). Selain itu, 'where' setara dengan 'in/at/on which' + S + V lengkap!",
      "HUKUM ADVERB CLAUSE vs PREPOSISI: 'because / although / while (+ Subject + Verb)' adalah Conjunction, sedangkan 'because of / due to / despite / in spite of / during (+ Noun / V-ing)' adalah Preposition!"
    ],
    sections: [
      {
        heading: "10.1 Matematika Konektor & Perbedaan FANBOYS vs Conjunctive Adverbs",
        prose: `<p>Setiap kali Anda mengerjakan soal <em>Structure</em> nomor 1–15, hitunglah jumlah <strong>Finite Verb</strong> terlebih dahulu. Setiap tambahan satu Finite Verb menuntut kehadiran <strong>tepat satu Clause Connector</strong>! Namun hati-hati: tidak semua kata yang bermakna "namun" atau "oleh karena itu" merupakan konektor klausa yang sah jika hanya didahului tanda koma!</p>`,
        table: {
          caption: "Perbedaan Kritis Tanda Baca & Status: FANBOYS vs Conjunctive Adverbs vs Subordinators",
          headers: ["Kelompok Penghubung", "Anggota Lengkap", "Pola Tanda Baca yang SAH di TOEFL", "Jebakan Comma Splice (SALAH!)"],
          rows: [
            ["Coordinate Conjunctions (FANBOYS)", "for (= karena), and, nor (memicu inversi!), but, or, yet (= namun), so", "S1 + V1 , [and / but / yet / so] + S2 + V2\n(TIDAK BOLEH ditaruh di awal kalimat dengan dua klausa!)", "SALAH: And S1 + V1, S2 + V2."],
            ["Conjunctive Adverbs (Transisi — BUKAN Konektor Koma!)", "however, therefore, moreover, furthermore, nevertheless, nonetheless, consequently, otherwise, thus, hence, instead", "WAJIB TITIK KOMA (;) atau TITIK (.):\nS1 + V1 ; however , S2 + V2", "JEBAKAN FAVORIT ETS:\nSALAH: The core cooled, however, the mantle remained hot. (Koma saja TIDAK CUKUP untuk 'however/therefore'!)"],
            ["Subordinating Conjunctions", "because, since, although, even though, while, whereas, if, unless, when, before, after, until, once, so that", "• [Connector + S1 + V1] , S2 + V2\n• S2 + V2 + [Connector + S1 + V1]\n(JANGAN pasang dua konektor ganda: SALAH 'Although..., but...' atau 'Because..., so...'!)", "SALAH: Although whales live in water, but they breathe air. (Hapus salah satu!)"]
          ]
        }
      },
      {
        heading: "10.2 Klausa #1: Noun Clause (Anak Kalimat yang Menjadi Kata Benda)",
        prose: `<p><strong>Noun Clause</strong> adalah klausa lengkap yang mengambil posisi sebuah <strong>Noun</strong>: ia bisa menjadi <em>Subject kalimat</em>, <em>Object dari kata kerja</em>, atau <em>Object dari preposisi</em>. Tiga aturan emas Noun Clause di TOEFL:</p>
        <ol>
          <li><strong>Urutan Kata WAJIB Pernyataan (<code>Connector + S + V</code>), BUKAN Kalimat Tanya!</strong><br>
          Salah: <code>Astronomers study how <strong>do stars form</strong>.</code> -> Benar: <code>Astronomers study how <strong>stars form</strong>.</code></li>
          <li><strong>Konektor Sekaligus Subjek (<code>who, what, which, whoever, whatever</code>):</strong> Kata-kata ini bisa langsung diikuti Finite Verb jika di dalam Noun Clause belum ada subjek lain! Contoh: <code><u>What caused the sudden extinction</u> puzzled paleontologists.</code> (Di sini <code>What</code> = subjek dari <code>caused</code>, dan seluruh klausa <code>What caused...</code> = subjek tunggal dari <code>puzzled</code> -> 2 Verb, 1 Konektor!).</li>
          <li><strong><code>Whether</code> vs <code>If</code> (= "apakah"):</strong> Gunakan <strong><code>whether</code></strong> (BUKAN <code>if</code>!) pada 3 posisi ini: (a) Di awal kalimat sebagai Subject (<em><strong>Whether</strong> Mars harbored life remains unknown</em>), (b) Tepat setelah Preposisi (<em>depends on <strong>whether</strong>...</em>), dan (c) Diikuti langsung oleh <code>or not</code> (<em><strong>whether or not</strong>...</em>). Selain itu, jangan rancukan konjungsi fakta <strong><code>that</code></strong> (= bahwa, informasi sudah pasti) dengan <strong><code>what</code></strong> (= apa yang, di dalamnya kehilangan objek/subjek)!</li>
        </ol>`,
        formulas: [
          {
            label: "Cara Kilat Membedakan 'THAT' vs 'WHAT' pada Noun Clause!",
            formula: "• THAT + [Kalimat LENGKAP S + V + (O)]   vs   • WHAT + [Kalimat TIDAK LENGKAP: kehilangan S atau kehilangan O!]",
            note: "Contoh 1: 'Mendel proved THAT pea plants inherit traits.' ('pea plants inherit traits' sudah 100% lengkap -> pakai THAT!).\nContoh 2: 'Mendel documented WHAT he observed.' ('he observed' kehilangan objek 'apa yang ia amati' -> pakai WHAT!)."
          }
        ]
      },
      {
        heading: "10.3 Klausa #2: Adjective (Relative) Clause — Penjelas Kata Benda secara Presisi",
        prose: `<p><strong>Adjective Clause</strong> selalu menempel <strong>tepat di belakang kata benda</strong> yang dijelaskannya. Kesalahan peserta TOEFL biasanya terjadi karena hanya melihat kata bendanya ("orang atau benda?"), tanpa memeriksa <strong>jabatan apa yang kosong di dalam Adjective Clause tersebut</strong>!</p>`,
        table: {
          caption: "Matriks Pemilihan Relative Pronoun & Relative Adverb pada Adjective Clause",
          headers: ["Konektor", "Merujuk Pada", "Struktur WAJIB Tepat Setelahnya", "Contoh & Jebakan Mematikan ETS"],
          rows: [
            ["WHO", "Orang (People)", "+ FINITE VERB langsung!\n(Karena 'who' menjadi Subject klausa)", "Botanists WHO STUDY alpine flora... (SALAH: 'who they study'!)"],
            ["WHOM", "Orang (People)", "+ SUBJECT + VERB (tanpa objek)\n(Juga wajib setelah preposisi: to/for/with/of WHOM)", "The linguist WHOM the academy honored...\nColleagues WITH WHOM she collaborated... (BUKAN 'with who'!)"],
            ["WHOSE", "Orang MAUPUN Benda/Hewan!", "+ NOUN (kata benda yang dimiliki) + (S) + V", "A galaxy WHOSE CORE emits X-rays... ('whose' SAH untuk benda mati di TOEFL!)"],
            ["WHICH", "Benda / Hewan / Konsep", "+ Verb (jika S) ATAU + S + V (jika O)\n(Wajib dipakai setelah koma `, which` & setelah preposisi `in which`!)", "Quartz, WHICH resists weathering, is common.\nThe process BY WHICH cells divide..."],
            ["THAT", "Orang / Benda / Hewan", "+ Verb ATAU + S + V\n(HANYA untuk klausa tanpa koma!)", "HARAM menulis `, that` (setelah koma) dan HARAM menulis `in/of/from that` sebagai relative pronoun!"],
            ["WHERE\n(= in/at/on which)", "Tempat / Ruang / Kondisi", "+ SUBJECT + VERB LENGKAP!\n(Jika langsung diikuti Verb -> WAJIB pakai WHICH/THAT, bukan where!)", "BENAR: The reef WHERE corals THRIVE... (= in which corals thrive)\nBENAR: The reef WHICH PROTECTS the coast... (diikuti Verb 'protects' -> JANGAN pakai where!)"],
            ["WHEN\n(= in/on/during which)", "Waktu / Era / Tahun", "+ SUBJECT + VERB LENGKAP!", "An era WHEN glaciers COVERED Europe (= during which glaciers covered Europe)."],
            ["Quantifier + of whom / which", "Bagian dari Noun sebelumnya", "many/most/some/two/neither/all + OF WHOM (orang) / OF WHICH (benda)", "Saturn has dozens of moons, THE LARGEST OF WHICH is Titan. (JANGAN pilih 'the largest of them' setelah koma tanpa 'and'!)"]
          ]
        }
      },
      {
        heading: "10.4 Klausa #3: Adverb Clause & Perang Besar Conjunction vs Preposition",
        prose: `<p><strong>Adverb Clause</strong> menjelaskan hubungan sebab, kontras, waktu, syarat, tujuan, atau hasil. Di TOEFL, jebakan nomor satu pada bagian ini adalah <strong>menukar Subordinating Conjunction (yang wajib diikuti <code>Subject + Finite Verb</code>) dengan Preposition (yang hanya boleh diikuti <code>Noun Phrase / V-ing</code>)</strong>!</p>`,
        table: {
          caption: "Tabel Perang Kembar TOEFL: Conjunction (+ Subject + Verb) vs Preposition (+ Noun / V-ing)",
          headers: ["Hubungan Makna", "CONJUNCTION (+ WAJIB Subject + Finite Verb!)", "PREPOSITION (+ HANYA Noun Phrase / Gerund V-ing, TANPA Finite Verb!)", "Catatan Khusus TOEFL"],
          rows: [
            ["Sebab / Alasan", "because, since, as, inasmuch as, now that", "because of, due to, owing to, on account of, thanks to, as a result of", "Catatan: 'in that' (= dalam hal bahwa) adalah Conjunction (+ S + V): 'Dolphins differ from fish IN THAT they breathe air.'"],
            ["Kontras / Pertentangan", "although, even though, though, while, whereas", "despite, in spite of\n(INGAT: 'despite' TANPA 'of'! 'in spite' WAJIB 'of'!)", "Pola unik: 'Adj/Adv + AS/THOUGH + S + V' (= Although): 'Cold AS the tundra IS, lichens survive.'"],
            ["Waktu", "while, when, whenever, as, before, after, until, since", "during, throughout, prior to, before, after, until, since", "'WHILE' tidak pernah diikuti Noun murni tanpa V-ing/preposisi; 'DURING' TIDAK PERNAH diikuti S + V!"],
            ["Tujuan & Hasil", "• Tujuan: so that / in order that + S + Modal (can/could/may/would) + V1\n• Hasil:\n  1. SO + Adj/Adv + THAT + S + V\n  2. SUCH + (a/an) + Adj + Noun + THAT + S + V\n  3. SO + many/few/much/little + Noun + THAT + S + V", "• Tujuan: in order to + V1 / so as to + V1\n• Hasil: too + Adj + to V1  |  Adj + enough + to V1", "JEBAKAN SO vs SUCH:\n• 'so dense a cloud that...' (unik tapi SAH: so + Adj + a/an + Singular Noun!)\n• 'such a dense cloud that...' / 'such dense clouds that...' (BUKAN 'so dense clouds'!)"]
          ]
        }
      }
    ],
    drills: [
      {
        q: "Neuroscientists are still investigating _____ memories during rapid-eye-movement sleep.",
        options: [
          "how does the brain consolidate",
          "how the brain consolidates",
          "the brain consolidates how",
          "that how the brain consolidates"
        ],
        answer: 1,
        explanation: "Bagian setelah 'investigating' adalah Noun Clause (objek kata kerja). Di dalam Noun Clause, urutan kata WAJIB Statement Order [Connector + Subject + Finite Verb] -> 'how the brain consolidates'. Opsi A salah karena memakai urutan tanya ('how does...'), dan D memiliki konektor ganda ('that how')."
      },
      {
        q: "The Atacama Desert contains hyper-arid basins _____ rainfall has never been recorded in modern meteorological history.",
        options: [
          "which",
          "that",
          "in which",
          "of which"
        ],
        answer: 2,
        explanation: "Periksa kelengkapan klausa setelah titik-titik: 'rainfall (S) has never been recorded (V pasif utuh)'. Klausa tersebut SUDAH lengkap S+V-nya dan bermakna 'DI cekungan tersebut curah hujan belum pernah tercatat'. Maka kita butuh 'where' atau padanan preposisinya: 'in which' (BUKAN sekadar 'which' atau 'that')!"
      },
      {
        q: "Jupiter possesses ninety-five officially recognized moons, _____ were discovered by Galileo Galilei in 1610.",
        options: [
          "four of them",
          "of which four of them",
          "four of which",
          "which four"
        ],
        answer: 2,
        explanation: "Di kalimat ini sudah ada Finite Verb pertama ('possesses') dan muncul Finite Verb kedua ('were discovered') yang dipisahkan HANYA oleh tanda koma (tanpa 'and'). Memilih 'four of them' (A) menyebabkan Comma Splice (2 Verb, 0 Konektor!). Kita wajib memakai Relative Pronoun penghubung kuantitas: 'four of which'."
      },
      {
        q: "Cari bagian yang SALAH: '<u>Despite</u> (A) glaciers <u>appear</u> (B) completely motionless to the naked eye, <u>they</u> (C) slowly deform and flow downhill under <u>their</u> (D) own immense weight.'",
        options: [
          "(A) Despite — seharusnya 'Although / Even though' karena diikuti klausa lengkap (Subject 'glaciers' + Verb 'appear')",
          "(B) appear",
          "(C) they",
          "(D) their"
        ],
        answer: 0,
        explanation: "'Despite' adalah PREPOSISI sehingga haram diikuti Subject + Finite Verb ('glaciers appear'). Untuk menghubungkan klausa lengkap bermakna kontras, wajib menggunakan Subordinating Conjunction: 'Although' atau 'Even though'."
      },
      {
        q: "Meteorite impacts generate _____ temperatures and pressures that surrounding quartz grains transform into coesite.",
        options: [
          "so extreme",
          "such extreme",
          "too extreme",
          "enough extreme"
        ],
        answer: 1,
        explanation: "Perhatikan kata setelah titik-titik: 'temperatures and pressures' adalah Plural Nouns yang diikuti klausa hasil 'that ...'. Rumus bakunya untuk Adjective + Plural/Uncountable Noun + that adalah 'SUCH + Adj + Noun + that' -> 'such extreme temperatures and pressures that...'. ('so extreme' salah karena diikuti kata benda jamak!)."
      }
    ],
    flashcards: [
      { front: "Berapa jumlah Finite Verb jika sebuah kalimat memiliki 3 Clause Connectors?", back: "4 Finite Verbs! Rumus: Jumlah Finite Verb = Jumlah Konektor + 1." },
      { front: "Bagaimana cara memilih antara 'that' vs 'what' di awal Noun Clause?", back: "'that' diikuti klausa yang sudah 100% lengkap (S + V + O), sedangkan 'what' dipakai jika klausa di dalamnya kehilangan Subject atau Object ('what' merangkap mengisi jabatan yg kosong tsb)." },
      { front: "Kapan harus memilih 'which' dan kapan memilih 'where / in which' setelah kata benda tempat (misal 'the city ___')?", back: "Jika setelahnya langsung Verb atau kehilangan objek ('the city WHICH hosted...'), pilih WHICH/THAT. Jika setelahnya S + V utuh bermakna 'di tempat itu' ('the city WHERE / IN WHICH the treaty was signed'), pilih WHERE / IN WHICH." },
      { front: "Mengapa kalimat 'The experiment failed, however, the data proved useful' SALAH di TOEFL?", back: "Karena 'however' (conjunctive adverb) bukan konektor klausa; menghubungkan dua klausa hanya dengan koma menimbulkan Comma Splice (harus memakai titik koma '; however,' atau diganti ', but')." }
    ]
  },

  // =========================================================================
  // BAB 11: REDUCED CLAUSES (PEMANGKASAN ADJECTIVE & ADVERB CLAUSES)
  // =========================================================================
  {
    id: "bab-11",
    number: "Bab 11",
    phaseId: "fase-4",
    phaseLabel: "Fase IV · Arsitektur Kalimat Majemuk",
    title: "Reduced Clauses: Teknik Memangkas Adjective Clause & Adverb Clause",
    subtitle: "Rahasia utama kalimat akademik padat di TOEFL: kapan dan bagaimana Relative Clause serta Adverb Clause dipadatkan menjadi frasa V-ing, V3, Adjective, atau Prepositional Phrase.",
    estMinutes: 45,
    prereqText: "Bab 9 (Participles) & Bab 10 (Adjective & Adverb Clauses)",
    unlocksText: "Bab 12 (Conditionals, Inverted Conditionals & Subjunctive)",
    goldenRules: [
      "SYARAT MUTLAK REDUCED ADJECTIVE CLAUSE: Hanya Adjective Clause yang konektornya (who / which / that) berfungsi sebagai SUBJECT yang boleh dipangkas! Jika diikuti Subject lain ('the book that I read'), DILARANG dipangkas menjadi participle!",
      "MEKANISME PEMANGKASAN ADJECTIVE CLAUSE: (1) Jika ada 'be' -> hapus [who/which/that + be], sisakan V-ing / V3 / Adj / Prep Phrase / Appositive! (2) Jika TANPA 'be' (verb aktif biasa seperti 'orbits/orbited') -> hapus [who/which/that] dan ubah verb aktif tsb menjadi V-ing ('orbiting')!",
      "SYARAT MUTLAK REDUCED ADVERB CLAUSE: Subjek anak kalimat dan Subjek klausa utama WAJIB SAMA! Pertahankan konektornya (while, when, although, though, if, unless, once, until, before, after), hapus [Subject + be], atau ubah verb aktif menjadi V-ing!",
      "KHUSUS KONEKTOR SEBAB ('because / since / as'): Saat dipangkas, kata 'because/since/as' WAJIB IKUT DIHAPUS, menyisakan Participial Phrase murni di awal kalimat ('Lacking gill slits, whales must surface...' = Because they lack...)!"
    ],
    sections: [
      {
        heading: "11.1 Mekanisme Lengkap Reduced Adjective Clause (5 Wujud Hasil Pemangkasan)",
        prose: `<p>Sekarang Anda akan melihat mengapa kita harus mempelajari Bab 2 (Appositive), Bab 9 (Participle), dan Bab 10 (Adjective Clause) secara berurutan sebelum tiba di bab ini: <strong>ternyata Appositive dan Participial Modifier di belakang kata benda hanyalah Adjective Clause yang dipangkas (Reduced Adjective Clause)!</strong></p>
        <p>Ikuti dua langkah mekanis ini tanpa pernah meleset:</p>`,
        table: {
          caption: "5 Transformasi Reduced Adjective Clause di TOEFL",
          headers: ["Wujud Asal (Full Adjective Clause)", "Operasi Pemangkasan", "Wujud Akhir (Reduced Form di Soal TOEFL)", "Catatan Penting"],
          rows: [
            ["1. Pasif (who/which/that + BE + V3)\nThe code [that was deciphered in 1799] unlocked hieroglyphs.", "Hapus 'that' + hapus 'was'", "The code [deciphered in 1799] unlocked hieroglyphs.", "Paling sering muncul di TOEFL! Tersisa V3 + keterangan."],
            ["2. Continuous Aktif (who/which/that + BE + V-ing)\nMagma [that is rising toward the crust] cools slowly.", "Hapus 'that' + hapus 'is'", "Magma [rising toward the crust] cools slowly.", "Tersisa V-ing aktif."],
            ["3. Verb Aktif TANPA 'be' (who/which/that + V1/V2)\nOrganisms [that inhabit hydrothermal vents] tolerate heat.", "Hapus 'that' + ubah verb aktif 'inhabit' -> 'inhabiting'!", "Organisms [inhabiting hydrothermal vents] tolerate heat.", "Berlaku baik untuk Simple Present maupun Simple Past aktif!"],
            ["4. Adjective Phrase (who/which/that + BE + Adj + ...)\nElements [that are abundant in Earth's crust] include silicon.", "Hapus 'that' + hapus 'are'", "Elements [abundant in Earth's crust] include silicon.", "Adjective berpenjelas boleh berada SETELAH Noun!"],
            ["5. Appositive Noun Phrase (who/which + BE + Noun)\nradon, [which is a colorless radioactive gas], seeps from granite.", "Hapus 'which' + hapus 'is'", "Radon, [a colorless radioactive gas], seeps from granite.", "Inilah asal-usul Appositive yang kita pelajari di Bab 2!"]
          ]
        },
        trapAlert: "KAPAN ADJECTIVE CLAUSE HARAM DIPANGKAS? Jika setelah who/whom/which/that terdapat SUBJECT LAIN (artinya konektor berposisi sebagai Object, misal: 'The comet [that Halley predicted] returned'). Di sini kita hanya boleh menghapus 'that' menjadi 'The comet Halley predicted returned', TIDAK BOLEH diubah menjadi 'predicting' atau 'predicted' sendirian!"
      },
      {
        heading: "11.2 Mekanisme Lengkap Reduced Adverb Clause (Konektor + V-ing / V3 / Adj / Prep)",
        prose: `<p>Jangan kaget ketika di soal TOEFL Anda menemukan kata <code>Although</code>, <code>While</code>, <code>When</code>, <code>Once</code>, <code>If</code>, atau <code>Unless</code> yang <strong>TIDAK diikuti Subject</strong>, melainkan langsung diikuti <code>V-ing</code>, <code>V3</code>, <code>Adjective</code>, atau <code>Prepositional Phrase</code>! Itu <strong>bukanlah kesalahan</strong>, melainkan <strong>Reduced Adverb Clause</strong> yang 100% sah asalkan subjek logisnya sama dengan subjek klausa utama!</p>`,
        table: {
          caption: "Peta Konektor & Pola Sah Reduced Adverb Clause di TOEFL",
          headers: ["Kelompok Konektor", "Pola Aktif (+ V-ing)", "Pola Pasif / Sifat (+ V3 / Adj / Prep Phrase)", "Pengecualian & Jebakan Dangling!"],
          rows: [
            ["Waktu\n(when, while, before, after, since [= sejak], once, until)", "• While migrating south, monarch butterflies navigate by sunlight.\n• Before entering the atmosphere, meteoroids travel silently.", "• Once exposed to air, sodium oxidizes rapidly. (= Once it is exposed...)\n• Until recently discovered, the trench remained unmapped.", "'Before' dan 'After' diikuti V-ing bisa dipandang sbg preposisi+gerund maupun reduced clause; keduanya wajib subjek sama!"],
            ["Kontras\n(although, even though, though, while, whereas)", "• Though lacking true roots, mosses anchor themselves via rhizoids.", "• Although comparatively small, Mercury has a large iron core.\n• Even though severely damaged, the satellite transmitted telemetry.", "Perhatikan: 'Although + Adjective/V3' SANGAT SERING dianggap salah oleh pemula, padahal 100% BENAR di TOEFL! ('Despite + Adj/V3' justru SALAH!)"],
            ["Syarat\n(if, unless, whether...or)", "— (Jarang V-ing, kecuali 'if working properly')", "• If heated above 100°C, liquid water vaporizes.\n• Unless properly insulated, superconducting magnets lose efficiency.", "Sangat lazim pada teks sains/instruksi prosedur di TOEFL."],
            ["Sebab / Alasan\n(because, since [= karena], as)", "HAPUS KONEKTORNYA!\n• Lacking an ozone layer, Mars receives intense UV radiation.\n• Having depleted its hydrogen fuel, a star expands.", "HAPUS KONEKTORNYA!\n• Surrounded by steep mountains, the basin receives little rain.\n• Convinced of his hypothesis, Wegener published his book.", "JEBAKAN BESAR: JANGAN tulis 'Because surrounded by...' atau 'Because lacking...'! Kata 'because' wajib dihapus saat subjeknya dibuang!"]
          ]
        }
      }
    ],
    drills: [
      {
        q: "Although _____ of years ago, many Roman concrete harbor structures remain remarkably intact despite constant battering by seawater.",
        options: [
          "constructing thousands",
          "they constructed thousands",
          "constructed thousands",
          "were constructed thousands"
        ],
        answer: 2,
        explanation: "Ini adalah Reduced Adverb Clause of Contrast! Subjek klausa utama adalah 'many Roman concrete harbor structures' (benda mati yang DIBANGUN = pasif). Dari klausa penuh 'Although [they were] constructed thousands of years ago', kita hapus [they were], menyisakan 'Although constructed thousands of years ago'. Opsi B salah karena aktif ('mereka membangun'), D salah karena ada verb 'were' tanpa subjek!"
      },
      {
        q: "Anyone _____ access to the rare manuscript collection must obtain written authorization from the chief archivist.",
        options: [
          "seeks",
          "is seeking",
          "seeking",
          "sought"
        ],
        answer: 2,
        explanation: "Finite Verb utama kalimat sudah ada yaitu 'must obtain'. Maka kata setelah 'Anyone' adalah Reduced Adjective Clause dari 'Anyone [who seeks / who is seeking] access...'. Karena aktif dan memiliki objek langsung ('access'), pemangkasannya wajib menggunakan V-ing: 'Anyone seeking access...'."
      },
      {
        q: "Once _____ into the bloodstream, adrenaline accelerates heart rate and redirects oxygen toward skeletal muscles.",
        options: [
          "releasing",
          "it releases",
          "released",
          "is released"
        ],
        answer: 2,
        explanation: "Subjek klausa utama setelah koma adalah 'adrenaline'. Adrenalin tidak melepaskan sesuatu di sini (tidak ada objek langsung setelah titik-titik), melainkan DILEPASKAN ke dalam aliran darah ('Once [it is] released into the bloodstream'). Maka gunakan Reduced Adverb Clause pasif: 'Once released'."
      },
      {
        q: "Cari bagian yang SALAH: '<u>Because</u> (A) <u>composed</u> (B) almost entirely of lighter gases such as hydrogen and helium, Saturn <u>possesses</u> (C) a mean density lower than <u>that of</u> (D) liquid water.'",
        options: [
          "(A) Because — konektor 'because' tidak boleh diikuti langsung oleh V3 ('composed') tanpa Subject + be; hapus 'Because'!",
          "(B) composed",
          "(C) possesses",
          "(D) that of"
        ],
        answer: 0,
        explanation: "Berbeda dengan 'Although composed...' atau 'Once composed...' yang sah, konjungsi sebab 'Because' DILARANG mempertahankan kata 'Because' saat dipangkas tanpa Subject + Finite Verb! Seharusnya cukup Participial Phrase: 'Composed almost entirely of...' (atau klausa penuh 'Because it is composed...')."
      }
    ],
    flashcards: [
      { front: "Mengapa 'Although exhausted, the runner finished' BENAR, sedangkan 'Despite exhausted, the runner finished' SALAH?", back: "'Although exhausted' adalah Reduced Adverb Clause yang sah dari 'Although [he was] exhausted'. Sebaliknya, 'Despite' adalah Preposisi yang WAJIB diikuti Noun/Gerund ('Despite exhaustion / Despite being exhausted'), tidak pernah Adjective/V3 langsung!" },
      { front: "Bagaimana cara memangkas Adjective Clause aktif yang tidak memiliki 'to be', misalnya 'trees that lose their leaves'?", back: "Hapus relative pronoun ('that') dan ubah kata kerja aktifnya menjadi V-ing -> 'trees losing their leaves'." },
      { front: "Apa yang terjadi pada kata hubung 'because' ketika Adverb Clause of Cause dipangkas?", back: "Kata 'because' WAJIB ikut dihapus, menyisakan Participial Phrase murni (V-ing / V3 / Having V3) di depan koma." }
    ]
  },

  // =========================================================================
  // BAB 12: CONDITIONALS, INVERTED CONDITIONALS, WISH & MANDATIVE SUBJUNCTIVE
  // =========================================================================
  {
    id: "bab-12",
    number: "Bab 12",
    phaseId: "fase-5",
    phaseLabel: "Fase V · Hipotesis, Simetri & Inversi",
    title: "Conditionals (Tipe 0–3 & Mixed), Inverted Conditionals, Wish & Mandative Subjunctive",
    subtitle: "Menguasai dunia pengandaian nyata vs tak nyata, pembalikan Conditional tanpa kata 'If' (Should / Were / Had), aturan mundur satu waktu pada 'Wish', serta hukum V1 murni / 'be' pada Mandative Subjunctive.",
    estMinutes: 55,
    prereqText: "Bab 3–6 (16 Tenses) & Bab 10 (Adverb & Noun Clauses)",
    unlocksText: "Bab 13 (Parallel Structure & Comparisons) & Bab 14 (Inversion)",
    widgetId: "conditional-transformer",
    goldenRules: [
      "HUKUM MUNDUR SATU WAKTU (BACKSHIFTING): Untuk menyatakan hal yang TIDAK NYATA (bertentangan dengan fakta) pada Conditional & Wish, bahasa Inggris memundurkan tense satu langkah ke belakang! Tidak nyata HARI INI -> pakai Simple Past (WERE untuk semua subjek!); Tidak nyata DI MASA LALU -> pakai Past Perfect (HAD + V3)!",
      "3 INVERTED CONDITIONALS TANPA 'IF' (Favorit Soal No. 11–15!): 'Should + S + V1' (Tipe 1), 'Were + S + (to V1 / Adj / Noun)' (Tipe 2), dan 'Had + S + V3' (Tipe 3)!",
      "HUKUM MANDATIVE SUBJUNCTIVE (American English ETS): Setelah kata kerja/sifat desakan, tuntutan, saran, atau kepentingan vital + 'THAT' + Subject, kata kerjanya WAJIB BARE INFINITIVE (V1 murni tanpa -s/-ed, atau 'BE', dan negatifnya 'NOT + V1/be' tanpa do/does/did)!"
    ],
    sections: [
      {
        heading: "12.1 Sistem Lengkap 5 Pola Conditional & Bentuk Inversinya (Tanpa 'If')",
        prose: `<p>Di TOEFL, soal Conditional menguji <strong>ketepatan pasangan kata kerja</strong> antara <em>If-Clause (Syarat)</em> dan <em>Result Clause (Akibat)</em>, serta kemampuan Anda mengenali <strong>Inverted Conditional</strong> ketika kata <code>if</code> dihapus dan kata bantunya (<code>Should / Were / Had</code>) maju ke awal kalimat!</p>`,
        table: {
          caption: "Tabel Master 5 Tipe Conditional & Pasangan Inversi Tanpa 'If'",
          headers: ["Tipe & Makna Faktual", "Rumus Klausa Syarat (If-Clause)", "Rumus Klausa Akibat (Main Clause)", "Bentuk INVERSI (Tanpa 'If' — Sangat Sering di TOEFL!)"],
          rows: [
            ["Type 0 (Hukum Alam / Fakta Pasti)", "If + S + V1(s/es)", "S + V1(s/es)", "—"],
            ["Type 1 (Mungkin Terjadi Kini / Depan)", "If + S + V1(s/es)\n(HARAM pakai 'will'!)", "S + will / can / may + V1\n(atau Imperative)", "SHOULD + S + V1 murni , S + will/may + V1\n(Should temperatures drop, frost will form.)"],
            ["Type 2 (Tidak Nyata SAAT INI / Khayalan Kini)", "If + S + V2  (Khusus 'be': WAJIB 'WERE' untuk I/he/she/it/singular di TOEFL!)", "S + would / could / might + V1", "• WERE + S + [Adj / Noun / Prep] , S + would V1\n  (Were Mars larger, it would retain more gas.)\n• WERE + S + TO + V1 , S + would V1\n  (Were the glacier to collapse, sea levels would surge.)"],
            ["Type 3 (Tidak Nyata DI MASA LALU / Penyesalan)", "If + S + HAD + V3\n(HARAM pakai 'would have' di sisi If!)", "S + would / could / might + HAVE + V3", "HAD + S + (not) + V3 , S + would have + V3\n(Had the crew noticed the leak, they would have aborted.)\n*Ingat: 'Had S NOT V3', BUKAN 'Hadn't'!"],
            ["Mixed Conditional (Sebab Masa Lalu -> Fakta Kini)", "If + S + HAD + V3 (dulu)", "S + would / could + V1 (sekarang! — ditandai 'now / today')", "HAD + S + V3 , S + would + V1 + today\n(Had Pangaea not split, Earth's climate would be different today.)"]
          ]
        },
        formulas: [
          {
            label: "Kata Hubung Syarat Pengganti 'If' yang Wajib Anda Kenali",
            formula: "• UNLESS (= if ... not)  |  • PROVIDED (THAT) / PROVIDING (THAT) / AS LONG AS / SO LONG AS (= hanya jika)  |  • IN CASE (= kalau-kalau)  |  • OTHERWISE (= jika tidak; diikuti would/will: 'Plants need light; otherwise, they would perish.')  |  • WITHOUT / BUT FOR + Noun (= seandainya tanpa)",
            note: "Hati-hati dengan 'UNLESS': karena 'unless' sudah mengandung makna negatif ('kecuali jika'), jangan tambahkan 'not' ganda yang membingungkan, dan sama seperti 'if', klausa 'unless' HARAM memakai 'will'!"
          }
        ]
      },
      {
        heading: "12.2 Konstruksi 'Wish' & 'As If / As Though' (Fakta Terbalik — Penting di Structure & Listening!)",
        prose: `<p>Kata kerja <strong><code>wish</code></strong> berbeda total dari <code>hope</code>! <code>Hope</code> dipakai untuk hal yang masih mungkin terjadi (diikuti <em>Present/Future</em>), sedangkan <strong><code>wish</code> SELALU menyatakan hal yang bertentangan dengan kenyataan (unreal)</strong>, sehingga kata kerjanya <strong>wajib mundur satu langkah waktu</strong>:</p>
        <ul>
          <li><strong>Harapan terhadap keadaan SEKARANG:</strong> <code>S1 + wish(es) + (that) + S2 + <strong>V2 / WERE / could V1</strong></code> (<em>I wish the observatory <strong>were</strong> open today</em> -> Faktanya: hari ini tutup!).</li>
          <li><strong>Penyesalan terhadap MASA LALU:</strong> <code>S1 + wish(es)/wished + (that) + S2 + <strong>HAD + V3 / could have V3</strong></code> (<em>They wished they <strong>had recorded</strong> the flare</em> -> Faktanya: dulu mereka tidak merekamnya!).</li>
          <li><strong>Harapan perubahan perilaku/situasi MASA DEPAN:</strong> <code>S1 + wish(es) + (that) + S2 + <strong>would + V1</strong></code> (<em>HARAM memakai 'will' setelah wish!</em>).</li>
          <li><strong><code>As if / As though</code> (= seolah-olah, padahal faktanya tidak):</strong> Mengikuti aturan mundur waktu yang sama! Bersamaan dengan verb utama -> <code>V2 / were</code> (<em>He speaks as though he <strong>knew</strong> everything</em>); mendahului verb utama -> <code>had + V3</code> (<em>The crater looked as if a meteor <strong>had struck</strong> it</em>).</li>
        </ul>`
      },
      {
        heading: "12.3 Mandative Subjunctive: Hukum Mutlak 'V1 Murni / Be' Tanpa Kompromi",
        prose: `<p>Ini adalah salah satu <strong>aturan favorit sepanjang masa pembuat soal TOEFL ETS</strong> karena sangat khas <em>American Academic English</em> dan terlihat "aneh" bagi mata yang belum terlatih! Perhatikan kalimat yang 100% BENAR ini:</p>
        <p><code>The medical board recommended that every patient <strong>be</strong> (BUKAN is/was/should be!) tested and that the clinic <strong>not</strong> <strong>reopen</strong> (BUKAN does not reopen!) until Friday.</code></p>
        <p>Mengapa memakai <code>be</code> dan <code>not reopen</code>? Karena dipicu oleh kata penanda <strong>Mandative Subjunctive</strong> (desakan, tuntutan, saran resmi, atau kepentingan mutlak) yang diikuti oleh <strong><code>that</code></strong>!</p>`,
        table: {
          caption: "Daftar Lengkap Kata Pemicu Mandative Subjunctive & Rumus Mutlaknya",
          headers: ["Jenis Pemicu", "Daftar Kata Wajib Hafal di TOEFL", "Rumus Mutlak Klausa 'THAT'", "Contoh Kontras Jebakan TOEFL"],
          rows: [
            ["1. Subjunctive Verbs (Kata Kerja Desakan/Saran)", "advise, ask, command, decree, demand, insist, move (= mengusulkan di sidang), order, prefer, propose, recommend, request, require, stipulate, suggest, urge", "Pemicu (tense apa pun: Present / Past!) + THAT (wajib ada!) + Subject + (NOT) + V1 MURNI / BE (Pasif: BE + V3)!", "BENAR: The treaty stipulated that no nation ESTABLISH (bukan established / establishes!) military bases in Antarctica."],
            ["2. Subjunctive Adjectives (dalam 'It is ... that')", "advisable, crucial, desirable, essential, imperative, important, mandatory, necessary, obligatory, urgent, vital, recommended, suggested", "It + is/was + [Adjective] + THAT + Subject + (NOT) + V1 MURNI / BE!", "BENAR: It was vital that the vaccine BE KEPT (bukan was kept / to be kept!) below minus seventy degrees."],
            ["3. Subjunctive Nouns", "demand, insistence, proposal, recommendation, request, requirement, suggestion + THAT...", "[Noun] + THAT + Subject + (NOT) + V1 MURNI / BE!", "BENAR: Scientists supported the proposal that funding NOT BE REDUCED (bukan was not reduced!)."]
          ]
        },
        trapAlert: "AWAS DUA JEBAKAN SUBJUNCTIVE: (1) Jangan menyisipkan 'should' di TOEFL ITP/iBT! British English mengizinkan 'should be', tetapi ETS (American English) menuntut BARE INFINITIVE murni ('be', 'resign', 'not exceed')! (2) Kata 'insist' dan 'suggest' punya makna non-desakan! Jika 'insist' berarti 'bersikeras menyatakan fakta yang sudah terjadi' ('Witnesses insisted that the comet WAS green') atau 'suggest' berarti 'mengindikasikan bukti ilmiah' ('Fossils suggest that birds EVOLVED from theropods'), itu BUKAN Subjunctive sehingga memakai tense normal!"
      }
    ],
    drills: [
      {
        q: "_____ Earth's axial tilt of 23.5 degrees to vanish entirely, seasonal variations across temperate latitudes would cease to exist.",
        options: [
          "If",
          "Should",
          "Were",
          "Had"
        ],
        answer: 2,
        explanation: "Lihat petunjuk strukturalnya: (1) klausa utama memakai 'would cease' (Conditional Type 2 — pengandaian tak nyata saat ini, karena faktanya kemiringan sumbu Bumi ada!), dan (2) setelah subjek terdapat To-Infinitive 'to vanish'. Ini adalah rumus baku Inverted Conditional Type 2: [WERE + Subject + TO + V1, Subject + would + V1]!"
      },
      {
        q: "Had seventeenth-century navigators possessed accurate marine chronometers, countless shipwrecks caused by longitude errors _____.",
        options: [
          "would be avoided",
          "could have been avoided",
          "will have been avoided",
          "had been avoided"
        ],
        answer: 1,
        explanation: "Kalimat dibuka oleh Inverted Conditional Type 3: 'Had + Subject + V3 (possessed)' (= If navigators had possessed...). Maka klausa utama wajib menggunakan Past Future Perfect, dan karena subjeknya 'countless shipwrecks' (dihindari = pasif), rumusnya [could/would + have + been + V3] -> 'could have been avoided'."
      },
      {
        q: "International aviation safety protocols require that every commercial aircraft _____ equipped with dual flight-data recorders.",
        options: [
          "is",
          "was",
          "be",
          "to be"
        ],
        answer: 2,
        explanation: "Kata kerja 'require' diikuti 'that + Subject (every commercial aircraft)' memicu Mandative Subjunctive! Apa pun subjeknya, kata kerja di dalam klausa 'that' wajib berbentuk Bare Infinitive murni: 'be' ('be equipped')."
      },
      {
        q: "Cari bagian yang SALAH: 'Isotopic ratios in ancient zircon crystals <u>suggest</u> (A) that liquid oceans <u>exist</u> (B) on Earth's surface <u>more than</u> (C) four billion years <u>ago</u> (D).'",
        options: [
          "(A) suggest",
          "(B) exist — seharusnya 'existed' karena di sini 'suggest' berarti 'mengindikasikan bukti ilmiah' (bukan menyarankan tindakan!), ditambah ada 'four billion years ago'",
          "(C) more than",
          "(D) ago"
        ],
        answer: 1,
        explanation: "Inilah jebakan pemisah skor 650+! Kata 'suggest' di kalimat ini TIDAK menyuruh samudra melakukan sesuatu, melainkan berarti 'menunjukkan bukti bahwa samudra purba DULU pernah ada (four billion years ago)'. Karena menyatakan indikasi fakta masa lampau (bukan Mandative Subjunctive!), wajib memakai Simple Past: 'existed'!"
      }
    ],
    flashcards: [
      { front: "Tuliskan 3 pola pembuka Inverted Conditional (tanpa 'If') untuk Tipe 1, Tipe 2, dan Tipe 3!", back: "Tipe 1: Should + S + V1...\nTipe 2: Were + S + (to V1 / Adj / Noun)...\nTipe 3: Had + S + (not) + V3..." },
      { front: "Bagaimana bentuk negatif dari Mandative Subjunctive (misal setelah 'The judge ordered that the witness...')?", back: "Langsung 'NOT + Bare Infinitive (V1 murni / be)' TANPA do/does/did/should! Contoh: '...that the witness NOT LEAVE the courtroom.'" },
      { front: "Kapan kata kerja 'suggest' atau 'insist' TIDAK memicu Mandative Subjunctive?", back: "Ketika 'suggest' berarti 'mengindikasikan bukti/fakta' ('Data suggest that...') atau 'insist' berarti 'bersikeras bahwa suatu fakta benar' ('He insisted that he was innocent'), bukan menuntut/menyarankan tindakan yang harus dilakukan." }
    ]
  }
);
