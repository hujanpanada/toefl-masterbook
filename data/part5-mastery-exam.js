// FASE V Bagian 2 (Bab 13, Bab 14) & FASE VI (Bab 15 + Simulasi Diagnostik Penuh ETS)
window.TOEFL_CHAPTERS = window.TOEFL_CHAPTERS || [];

window.TOEFL_CHAPTERS.push(
  // =========================================================================
  // BAB 13: PARALLEL STRUCTURE, PAIRED CONJUNCTIONS & SISTEM COMPARISON
  // =========================================================================
  {
    id: "bab-13",
    number: "Bab 13",
    phaseId: "fase-5",
    phaseLabel: "Fase V · Hipotesis, Simetri & Inversi",
    title: "Parallel Structure, Paired Conjunctions & Sistem Comparison Lengkap",
    subtitle: "Hukum keseimbangan timbangan bahasa Inggris: menyetarakan deret gramatikal, merakit konjungsi berpasangan tanpa salah jodoh, Double Comparatives, dan jebakan Illogical Comparison ('that of / those of').",
    estMinutes: 50,
    prereqText: "Bab 1 (Word Forms), Bab 9 (Verbals) & Bab 10 (Clauses)",
    unlocksText: "Bab 14 (Inversion & 12 Jebakan Written Expression)",
    goldenRules: [
      "HUKUM TIMBANGAN PARALLELISM: Kata atau frasa yang dihubungkan oleh 'and, but, or, as well as, rather than' atau deret 'A, B, and C' WAJIB memiliki bentuk gramatikal yang 100% identik (Noun + Noun, Adj + Adj, V-ing + V-ing, to V1 + [to] V1, Clause + Clause)!",
      "HUKUM PAIRED CONJUNCTIONS: Pasangan baku tidak boleh diganti sedikit pun: 'both X and Y' (HARAM 'both X as well as Y'!), 'either X or Y', 'neither X nor Y', 'not only X but also Y' (HARAM 'not only X and also Y'!), 'whether X or Y'. Dan kelas kata X wajib persis sama dengan Y!",
      "HUKUM DOUBLE COMPARATIVE: 'Semakin ..., semakin ...' WAJIB memakai pola [THE + Comparative (+ S + V) , THE + Comparative (+ S + V)]!",
      "HUKUM ILLOGICAL COMPARISON (Bandingkan Apel dengan Apel!): Jangan membandingkan 'iklim Kanada' dengan 'Meksiko'—gunakan kata ganti penunjuk 'that of' (untuk kata benda tunggal/uncountable) atau 'those of' (untuk kata benda jamak)!"
    ],
    sections: [
      {
        heading: "13.1 Parallel Structure & Paired (Correlative) Conjunctions",
        prose: `<p>Soal <strong>Parallelism</strong> adalah soal paling memuaskan di TOEFL karena Anda tidak perlu menebak konteks: begitu Anda melihat tanda koma berderet <code>A, B, and _____</code> atau pasangan kata seperti <code>not only ... but also ...</code>, langsung periksa <strong>keseragaman bentuk morfologi dan kelas katanya</strong>!</p>`,
        table: {
          caption: "Aturan Emas Parallelism & 6 Pasangan Correlative Conjunctions",
          headers: ["Pola Struktur", "Rumus Simetri Wajib", "Contoh SALAH (Jebakan ETS)", "Contoh BENAR Standar TOEFL"],
          rows: [
            ["Deret Seri (A, B, and/or C)", "[Kelas X], [Kelas X], and [Kelas X]\n(Jangan campur Noun murni dengan V-ing atau Adj dengan Noun!)", "Bees communicate direction, distance, and how rich a food source is.", "Bees communicate the direction, distance, and richness of a food source. (Noun, Noun, and Noun)"],
            ["BOTH ... AND ...", "both + [X] + and + [X]", "SALAH: both in marine habitats as well as in freshwater lakes.", "BENAR: both in marine habitats AND in freshwater lakes. (Prep Phrase + Prep Phrase)"],
            ["NOT ONLY ... BUT ALSO ...", "not only + [X] + but also + [X]\n(Variasi sah ETS: 'not only [X] but [X] as well' / 'not only [X]; S also [V]')", "SALAH: He not only studied botany (Verb) but also zoology (Noun).", "BENAR: He studied not only botany (Noun) but also zoology (Noun)."],
            ["EITHER ... OR ...  &  NEITHER ... NOR ...", "• either + [X] + or + [X]\n• neither + [X] + nor + [X]", "SALAH: neither affected by heat or by acidity.", "BENAR: affected neither by heat NOR by acidity."],
            ["NOT ... BUT ...  &  RATHER THAN", "• not + [X], but + [X] (bukan X, melainkan Y)\n• [X] rather than [X]", "SALAH: Whales are classified not as fish, and as mammals.", "BENAR: Whales are classified not as fish, BUT as mammals."]
          ]
        }
      },
      {
        heading: "13.2 Sistem Lengkap Comparison: Positive, Comparative, Superlative & Double Comparative",
        prose: `<p>Perbandingan di TOEFL memiliki aturan presisi yang jauh lebih ketat daripada percakapan sehari-hari. Perhatikan enam konstruksi kunci berikut:</p>`,
        formulas: [
          {
            label: "1. Positive & Equative Degree (Setara & Kelipatan Angka)",
            formula: "• (not) as / so + Adj / Adv + as   |   • the same + NOUN + as (vs similar TO / alike [di akhir])\n• [twice / three times / ten times] + AS + much/many/Adj/Adv + AS!",
            note: "JEBAKAN KELIPATAN: Dalam bahasa Inggris standar TOEFL, DILARANG menulis 'twice more than' atau 'three times bigger than'! WAJIB: 'three times AS large AS' atau 'twice AS much energy AS'!"
          },
          {
            label: "2. Comparative (2 Entitas) vs Superlative (3+ Entitas)",
            formula: "• Comparative: [-er / more / less] + THAN   (Bahkan jika hanya ada 2 benda dgn 'of the two': 'OF THE TWO stars, Sirius B is THE DENSER' — pakai THE + Comparative!)\n• Superlative: THE + [-est / most / least] + [IN + tempat/kelompok tunggal] / [OF + benda jamak / periode tahun]",
            note: "JANGAN buat Double Comparative redundan seperti 'more faster' atau 'most unique'. Perhatikan juga irregulars: good/well -> better -> best; bad/badly -> worse -> worst; far -> farther/further -> farthest/furthest; little -> less -> least."
          },
          {
            label: "3. Double Comparative ('Semakin ..., Semakin ...' — Favorit Soal Structure!)",
            formula: "THE + Comparative + (Subject + Verb) ,  THE + Comparative + (Subject + Verb)",
            note: "Contoh: 'THE DEEPER ocean water lies, THE COLDER and MORE SALINE it becomes.' — Jangan pilih opsi yang kehilangan 'the' kedua atau menggunakan 'more + -er'!"
          }
        ]
      },
      {
        heading: "13.3 Illogical Comparisons: Aturan Besi 'that of', 'those of' & 'any other'",
        prose: `<p>Perhatikan kalimat bahasa Indonesia yang terdengar wajar ini: <em>"Bulu burung hantu lebih halus daripada elang."</em> Dalam grammar TOEFL, terjemahan harfiah <em>"The plumage of owls is softer than hawks"</em> adalah <strong>CACAT LOGIKA</strong> karena membandingkan <strong>bulu</strong> (benda) dengan <strong>elang</strong> (burung utuh)!</p>
        <p>Untuk memperbaiki perbandingan agar 100% setara tanpa mengulang kata benda yang sama, gunakan tiga perangkat wajib ini:</p>
        <ol>
          <li><strong><code>that of</code> (menggantikan kata benda TUNGGAL atau UNCOUNTABLE):</strong><br>
          <code>The plumage (tunggal) of owls is softer than <strong>that of</strong> hawks.</code> (<code>that</code> = <em>the plumage</em>).</li>
          <li><strong><code>those of</code> (menggantikan kata benda JAMAK):</strong><br>
          <code>The wings (jamak) of albatrosses are longer than <strong>those of</strong> gulls.</code> (<code>those</code> = <em>the wings</em>).</li>
          <li><strong><code>any other + Singular Noun</code> (ketika subjek termasuk anggota kelompok yang dibandingkan):</strong><br>
          Salah: <code>Jupiter is larger than <strong>any planet</strong> in our solar system.</code> (Berarti Jupiter lebih besar dari dirinya sendiri!)<br>
          Benar: <code>Jupiter is larger than <strong>any other planet</strong> in our solar system.</code></li>
        </ol>`
      }
    ],
    drills: [
      {
        q: "_____ the concentration of dissolved salts in seawater, the lower the temperature at which the water freezes.",
        options: [
          "Higher than",
          "The higher",
          "As high as",
          "It is higher"
        ],
        answer: 1,
        explanation: "Klausa kedua setelah koma dibuka oleh 'the lower the temperature...' — ini adalah tanda mutlak struktur Double Comparative [The + Comparative..., the + Comparative...]. Maka bagian pertama wajib dibuka oleh 'The higher'."
      },
      {
        q: "The jaw muscles of the saltwater crocodile generate a bite force more than three times _____ a mature African lion.",
        options: [
          "stronger than",
          "as strong as that of",
          "as strong as",
          "more strong than that of"
        ],
        answer: 1,
        explanation: "Dua aturan digabung dalam satu soal! (1) Kelipatan 'three times' wajib diikuti pola 'as + Adj + as' (bukan 'stronger than'!). (2) Subjek kalimat adalah 'a bite force' (kekuatan gigitan, TUNGGAL)—tidak boleh dibandingkan langsung dengan 'a mature African lion' (singanya!), melainkan dengan kekuatan gigitan singa: 'that of a mature African lion'!"
      },
      {
        q: "Cari bagian yang SALAH: 'Early daguerreotype photography required subjects not only <u>to sit</u> (A) completely motionless for several minutes <u>and also</u> (B) to endure <u>intense</u> (C) studio <u>lighting</u> (D).'",
        options: [
          "(A) to sit",
          "(B) and also — seharusnya 'but also' karena berpasangan dengan 'not only'",
          "(C) intense",
          "(D) lighting"
        ],
        answer: 1,
        explanation: "Pasangan baku 'not only' adalah 'but also' (paralel sempurna: 'not only to sit ... but also to endure ...'). Mengganti 'but also' menjadi 'and also' selalu salah di TOEFL."
      },
      {
        q: "Cari bagian yang SALAH: 'The chemical properties of synthetic diamonds produced under high pressure are virtually identical to <u>natural diamonds</u> (A) <u>mined</u> (B) from deep <u>volcanic</u> (C) pipes <u>in</u> (D) southern Africa.'",
        options: [
          "(A) natural diamonds — seharusnya 'those of natural diamonds' karena subjeknya jamak ('The chemical properties')",
          "(B) mined",
          "(C) volcanic",
          "(D) in"
        ],
        answer: 0,
        explanation: "Subjek yang dibandingkan adalah 'The chemical properties' (jamak!). Membandingkan 'sifat kimia berlian sintetis' langsung dengan 'natural diamonds' (berlian alaminya) adalah Illogical Comparison. Wajib disisipkan 'those of' (= the chemical properties of): 'identical to those of natural diamonds'."
      }
    ],
    flashcards: [
      { front: "Mengapa kalimat 'A cheetah can run twice faster than a horse' salah di TOEFL, dan bagaimana perbaikannya?", back: "Kelipatan ('twice / three times') tidak boleh diikuti bentuk komparatif '-er than'; wajib memakai 'as + Adj/Adv + as' -> 'twice AS FAST AS a horse'." },
      { front: "Kapan memakai 'that of' vs 'those of' dalam kalimat perbandingan?", back: "'that of' menggantikan kata benda tunggal atau uncountable yang dibandingkan; 'those of' menggantikan kata benda jamak yang dibandingkan." },
      { front: "Kapan bentuk komparatif (-er / more) justru WAJIB memakai artikel 'THE'?", back: "(1) Pada Double Comparative ('The higher..., the colder...') dan (2) Ketika membandingkan eksplisit DUA benda dengan frasa 'of the two' ('Of the two isotopes, carbon-12 is THE MORE STABLE')." }
    ]
  },

  // =========================================================================
  // BAB 14: 5 PEMICU INVERSION & 12 JEBAKAN MEMATIKAN WRITTEN EXPRESSION
  // =========================================================================
  {
    id: "bab-14",
    number: "Bab 14",
    phaseId: "fase-5",
    phaseLabel: "Fase V · Hipotesis, Simetri & Inversi",
    title: "5 Pemicu Inversion (Pembalikan S–V) & 12 Jebakan Mematikan Written Expression",
    subtitle: "Puncak penguasaan struktur TOEFL: kapan urutan kalimat berbalik menjadi [Auxiliary + Subject + Verb], daftar tuntas 12 jebakan kosakata/preposisi Written Expression, dan algoritma 10 detik memindai garis bawah.",
    estMinutes: 60,
    prereqText: "Seluruh Bab 1–13",
    unlocksText: "Bab 15 (Listening, Reading & Ujian Simulasi Diagnostik Penuh)",
    widgetId: "error-radar",
    goldenRules: [
      "HUKUM INVERSI NEGATIF & 'ONLY': Begitu sebuah kalimat dibuka oleh ekspresi negatif/hampir negatif (Never, Rarely, Seldom, Hardly, Scarcely, Barely, Nowhere, Little, Not only, At no time, Under no circumstances) atau 'Only + keterangan waktu/cara/tempat' (Only in 1995, Only by, Only when, Only after, Only if), klausa utamanya WAJIB dibalik seperti kalimat tanya: [Auxiliary + Subject + Verb]!",
      "WASPADA POSISI INVERSI PADA 'NOT UNTIL' & 'ONLY WHEN/AFTER/IF': Jika setelah pemicu terdapat ANAK KALIMAT dulu ('Not until the telescope was invented...'), JANGAN balik anak kalimat pertamanya! Yang dibalik adalah KLAUSA UTAMA di belakangnya ('...DID astronomers DISCOVER Saturn's rings')!",
      "HUKUM INVERSI TEMPAT: Jika kalimat dibuka oleh Prepositional Phrase LOKASI yang diperlukan untuk melengkapi kata kerja intransitif (tanpa koma!), Verb utama langsung mendahului Subject TANPA bantuan do/does/did ('On the seafloor LIE vast manganese nodules')!",
      "Pada Written Expression, selalu curigai kata pendek yang digarisbawahi: like vs alike, make vs do, most vs almost, no vs not vs none, so vs such, enough, serta preposisi idiomatik!"
    ],
    sections: [
      {
        heading: "14.1 Lima Pemicu Resmi Inversion di TOEFL (Soal Penentu Skor 600–677!)",
        prose: `<p>Dalam kalimat pernyataan biasa, urutannya selalu <code>Subject + Verb</code>. Namun dalam <strong>5 kondisi struktural khusus</strong>, bahasa Inggris membalik urutannya menjadi <strong>Inversion</strong>. Pembuat soal TOEFL sangat gemar menaruh soal Inversion di nomor 11–15 (soal-soal tersulit <em>Structure</em>)!</p>`,
        table: {
          caption: "5 Pemicu Resmi Inversion & Rumus Eksaknya di TOEFL",
          headers: ["Pemicu Inversion", "Kata Kunci Pembuka", "Rumus Urutan Kata Wajib", "Contoh Standar TOEFL & Titik Rawan"],
          rows: [
            ["1. Negative & Semi-Negative Words di Awal Kalimat", "Never, Rarely, Seldom, Hardly, Scarcely, Barely, Nowhere, Little (= tidak sedikit pun, utk verb know/realize/suspect), Nor, Not once, Not only..., At no time, In no way, Under no circumstances, On no account", "Pemicu + AUXILIARY (do/does/did/is/are/was/were/have/has/had/can/will) + SUBJECT + MAIN VERB", "• Seldom DO desert plants DEVELOP broad leaves.\n• Little DID Mendel REALIZE how genetics would evolve.\n• Not only DOES ozone ABSORB UV rays, but it also warms the stratosphere."],
            ["2. 'Only + Waktu/Preposisi/Klausa' & 'Not until...'", "Only in [tahun], Only recently, Only by [V-ing], Only through, Only with · Only when/after/if + [S1+V1] · Not until + [Noun / S1+V1]", "• Jika diikuti frasa: langsung inversi!\n• Jika diikuti KLAUSA [S1+V1]: biarkan S1+V1 normal, lalu INVERSIKAN KLAUSA UTAMA [Aux + S2 + V2]!", "• Only by analyzing ice cores CAN scientists RECONSTRUCT past atmospheres.\n• Not until 1953 WAS the double-helix structure IDENTIFIED.\n• Not until Curie isolated radium [normal!] DID physicists ACCEPT [inversi!] atomic transmutation."],
            ["3. Ekspresi Lokasi / Tempat di Awal Kalimat (Tanpa Koma!)", "In the center of..., Beyond the orbit of..., At the bottom of..., Around the vent..., Here / There", "Prep Phrase Tempat + VERB INTRANSITIF LANGSUNG (lie, stand, sit, hang, flow, exist, live, come, be) + SUBJECT!\n(TANPA do/does/did!)", "• Beyond Neptune's orbit LIES the Kuiper Belt. (BUKAN 'does the Kuiper Belt lie'!)\nCatatan: Jika hanya keterangan tempat tambahan + koma + verb transitif, TIDAK inversi: 'In Rome, Augustus built temples.'"],
            ["4. 'So + Adj/Adv ... that' & 'Such + be ... that' di Awal", "So [intense/rapidly/...], Such [was/is...]; serta persetujuan eliptik 'So / Neither / Nor + Aux + S'", "So + Adj/Adv + AUX/BE + SUBJECT + (V) + that + S + V", "• So thin IS Mars's atmosphere that liquid water boils rapidly.\n• Whales breathe air, and SO DO dolphins / NEITHER DO sharks (negatif)."],
            ["5. Inverted Conditionals & Inversi Opsional 'THAN / AS'", "• Should / Were / Had (tanpa If)\n• ... Comparative + THAN / AS + [Aux/Verb + Subject]", "• Should/Were/Had + S + ...\n• ... than + DO/DOES/DID/IS/ARE + Subject", "• Tropical rainforests recycle nutrients far more rapidly than DO temperate woodlands. (100% SAH di TOEFL!)"]
          ]
        }
      },
      {
        heading: "14.2 Ensiklopedia 12 Jebakan Klasik Written Expression (Soal No. 16–40)",
        prose: `<p>Simpan dan kuasai tabel rujukan komprehensif ini. Ke-12 kelompok kata di bawah ini adalah "peluru langganan" ETS yang diulang dari tahun ke tahun pada bagian garis bawah <em>Written Expression</em>:</p>`,
        table: {
          caption: "12 Jebakan Kosakata, Idiom, Preposisi & Redundansi Paling Mematikan di TOEFL",
          headers: ["No. & Nama Jebakan", "Aturan Pemisah Presisi", "Contoh SALAH -> BENAR"],
          rows: [
            ["1. LIKE vs ALIKE vs UNLIKE", "• LIKE / UNLIKE = Preposisi (+ WAJIB diikuti Noun!)\n• ALIKE = Predicative Adjective (di AKHIR klausa setelah Linking Verb, TANPA Noun di belakangnya!)", "SALAH: Alike other reptiles, turtles are ectothermic.\nBENAR: LIKE other reptiles, ... / Turtles and lizards are ALIKE."],
            ["2. MAKE vs DO", "• MAKE (= menciptakan/menghasilkan): a decision, a mistake, progress, an effort, a discovery, a contribution, a prediction, a comparison, a profit, a law, use of\n• DO (= mengerjakan aktivitas/tugas): research, work, a job, experiments (juga conduct/perform), damage, harm, business, one's best, a favor", "SALAH: Graduate students made extensive research.\nBENAR: Graduate students DID (atau conducted) extensive research, and MADE an important discovery."],
            ["3. MOST vs ALMOST", "• MOST = Quantifier/Adj (+ Noun langsung: 'Most birds', atau 'Most of the birds'); Adverb superlative ('most abundant')\n• ALMOST = Adverb (= hampir! WAJIB diikuti 'all / every / no / Adj': 'Almost all birds', 'Almost every star' — HARAM 'Almost birds' atau 'Almost of'!)", "SALAH: Almost mammals give birth to live young.\nBENAR: MOST mammals... ATAU ALMOST ALL mammals..."],
            ["4. NO vs NOT vs NONE", "• NO = Determiner (+ langsung Noun: 'no oxygen', 'no longer')\n• NOT = Adverb (menegasikan Verb/Adj/Article: 'is not', 'not a single star', 'not to go')\n• NONE = Pronoun (berdiri sendiri atau 'none of the + Noun'; HARAM 'none oxygen'!)", "SALAH: There is not evidence / none evidence.\nBENAR: There is NO evidence / NOT any evidence / NONE of the evidence."],
            ["5. ENOUGH vs TOO", "• ADJECTIVE / ADVERB + ENOUGH (+ to V1): 'warm enough to melt' (Enough di BELAKANG Adj/Adv!)\n• ENOUGH + NOUN: 'enough heat' (Enough di DEPAN Noun!)", "SALAH: The core was enough hot to fuse hydrogen.\nBENAR: The core was HOT ENOUGH to fuse hydrogen."],
            ["6. 'A-' Predicative Adjectives (HARAM di Depan Noun!)", "Kata sifat berawalan 'a-': ALIVE, ASLEEP, AWAKE, AFRAID, ALONE, ALIKE, AWARE, AFLOAT -> HANYA boleh setelah Linking Verb (atau di belakang Noun dgn keterangan)! Untuk di depan Noun, ganti dengan: LIVE/LIVING, SLEEPING, FRIGHTENED, LONE!", "SALAH: Scientists captured three alive specimens / an alone wolf.\nBENAR: Scientists captured three LIVE specimens (atau specimens alive) / a LONE wolf."],
            ["7. PERCENT vs PERCENTAGE & NUMBER", "• [Angka] + PERCENT (tanpa -s!): 'fifty percent of...'\n• A high/small/large + PERCENTAGE of (TANPA angka langsung!)\n• [Angka spesifik: two] + hundred / thousand / million / billion (TANPA -s! Baru pakai -s jika tanpa angka: 'millions of stars'!)", "SALAH: Three millions years ago, twenty percents of...\nBENAR: Three MILLION years ago, twenty PERCENT of... (atau a small PERCENTAGE of...)."],
            ["8. CONFUSING WORD PAIRS (Diksi)", "• AFFECT (Verb = memengaruhi) vs EFFECT (Noun = dampak; Verb langka = mewujudkan perubahan: 'effect a reform')\n• BESIDE (= di sebelah fisik) vs BESIDES (= selain / di samping itu)\n• ADVICE (Noun uncountable) vs ADVISE (Verb)\n• BREATH (Noun) vs BREATHE (Verb)", "SALAH: Solar flares have a strong affect on satellites.\nBENAR: Solar flares AFFECT satellites / have a strong EFFECT on satellites."],
            ["9. REDUNDANCY (Pemborosan Makna — Selalu Salah!)", "Hapus kata mubazir: repeat again, return back, revert back, advance forward, proceed forward, join together, merge together, compete together, new innovation, sufficient enough, main essentials, past history, simultaneously at the same time", "SALAH: Migratory terns return back to the same cliffs.\nBENAR: Migratory terns RETURN to the same cliffs."],
            ["10. AGE, SERIES & HYPHEN EXPRESSIONS", "• 'at the age of twenty' ATAU 'twenty years old' / 'twenty years of age' (HARAM: 'at the age of twenty years old'!)\n• 'a series of + Plural Noun + Singular Verb'", "SALAH: Mozart composed symphonies at the age of eight years old.\nBENAR: ...at the age of eight."],
            ["11. PREPOSISI IDIOMATIK WAJIB #1 (Sebab, Kemiripan, Keterkaitan)", "• RESULT IN (= mengakibatkan [akibat]) vs RESULT FROM (= diakibatkan oleh [sebab]!)\n• CONSIST OF (= terdiri atas) vs CONSIST IN (= terletak intinya pada)\n• DIFFERENT FROM (bukan different than/with di TOEFL!) · SIMILAR TO · IDENTICAL TO · SUPERIOR / INFERIOR / PRIOR TO (pakai TO, bukan than!)", "SALAH: Tsunami waves result in undersea earthquakes.\nBENAR: Tsunami waves RESULT FROM undersea earthquakes (atau earthquakes RESULT IN tsunamis)."],
            ["12. PREPOSISI IDIOMATIK WAJIB #2 (Sifat & Ketergantungan)", "• CAPABLE OF (+ V-ing) vs ABLE TO (+ V1)\n• DEPEND / RELY ON (atau UPON) · INDEPENDENT OF (bukan from!)\n• NATIVE TO (= asli daerah) vs A NATIVE OF (= penduduk asli)\n• RESPONSIBLE FOR · FAMILIAR WITH · PROHIBIT / PREVENT / KEEP + Obj + FROM V-ing · FORBID + Obj + TO V1", "SALAH: Colonies became independent from Britain / capable to fly.\nBENAR: ...INDEPENDENT OF Britain / CAPABLE OF flying."]
          ]
        }
      },
      {
        heading: "14.3 Algoritma 10 Detik Membedah Soal Written Expression",
        prose: `<p>Ketika menghadapi soal nomor 16–40, jangan pernah membaca tanpa daftar periksa. Jalankan <strong>5 Pemindaian Radar</strong> ini secara berurutan pada keempat garis bawah (A), (B), (C), dan (D):</p>
        <ol>
          <li><strong>Apakah ada Verb yang digarisbawahi?</strong> -> Cek <em>Subject-Verb Agreement</em> (cari subjek asli di depan preposisi!) -> Cek <em>Tense</em> (cocokkan dengan tahun/sinyal waktu yang tidak digarisbawahi!) -> Cek <em>Aktif vs Pasif</em> & <em>Intransitif haram pasif</em>!</li>
          <li><strong>Apakah ada Pronoun yang digarisbawahi (<em>it, its, they, their, them, himself</em>)?</strong> -> Tarik garis mundur ke <em>Antecedent</em>-nya! Apakah tunggal dipakai <code>their</code>? Apakah kasusnya salah setelah preposisi?</li>
          <li><strong>Apakah ada Kata Panjang berakhiran <code>-tion, -ment, -ous, -ive, -al, -ly</code>?</strong> -> Uji <em>Word Form</em>! Apakah Adjective salah menjelaskan Adjective/Verb (butuh <code>-ly</code>)? Apakah Noun orang (<em>poet</em>) tertukar dengan bidang ilmu (<em>poetry</em>)?</li>
          <li><strong>Apakah ada Konjungsi/Deret (<em>and, but, or, not only, than, as</em>)?</strong> -> Uji <em>Parallelism</em>, <em>Paired Conjunction</em>, dan <em>Illogical Comparison (<code>that of / those of</code>)</em>!</li>
          <li><strong>Apakah ada Artikel, Quantifier, atau Kata Pendek?</strong> -> Cek <code>a</code> vs <code>an</code>, Countable vs Uncountable (<code>much/many, fewer/less, another/other/others</code>), <code>despite/although</code>, <code>like/alike</code>, <code>make/do</code>, dan <em>Preposisi Idiomatik</em>!</li>
        </ol>`
      }
    ],
    drills: [
      {
        q: "Not until the invention of X-ray crystallography in the early twentieth century _____ the precise atomic lattice of minerals.",
        options: [
          "chemists could determine",
          "could chemists determine",
          "did chemists could determine",
          "chemists determined"
        ],
        answer: 1,
        explanation: "Kalimat dibuka oleh 'Not until + [Noun Phrase: the invention of X-ray crystallography...]'. Begitu masuk ke klausa utama, WAJIB terjadi INVERSI [Auxiliary/Modal + Subject + Bare Infinitive] -> 'could chemists determine'."
      },
      {
        q: "Only when water vapor condenses around microscopic aerosol particles in the upper troposphere _____ visible clouds.",
        options: [
          "it forms",
          "does it form",
          "forms it",
          "that it forms"
        ],
        answer: 1,
        explanation: "Perhatikan letak inversinya! Setelah 'Only when' terdapat anak kalimat 'water vapor condenses...' (tetap normal, tidak diinversi). Inversi wajib terjadi pada KLAUSA UTAMA sesudahnya: [Auxiliary 'does' + Subject 'it' + V1 'form'] -> 'does it form visible clouds'."
      },
      {
        q: "Cari bagian yang SALAH: '<u>Alike</u> (A) all <u>other</u> (B) marsupials native <u>to</u> (C) Australia, the wombat <u>carries</u> (D) its underdeveloped offspring in a protective pouch.'",
        options: [
          "(A) Alike — seharusnya 'Like' karena diikuti Noun Phrase ('all other marsupials')",
          "(B) other",
          "(C) to",
          "(D) carries"
        ],
        answer: 0,
        explanation: "'Alike' hanya boleh ditaruh di akhir klausa setelah linking verb tanpa kata benda di belakangnya. Di awal kalimat sebelum kata benda ('all other marsupials'), wajib menggunakan preposisi 'Like'."
      },
      {
        q: "Cari bagian yang SALAH: '<u>Almost</u> (A) commercial glass <u>is composed</u> (B) primarily of silica sand mixed with soda ash and limestone to <u>lower</u> (C) its melting <u>point</u> (D).'",
        options: [
          "(A) Almost — seharusnya 'Most' atau 'Almost all' karena 'almost' adalah adverb yang tidak boleh langsung menjelaskan noun 'commercial glass'",
          "(B) is composed",
          "(C) lower",
          "(D) point"
        ],
        answer: 0,
        explanation: "'Almost' adalah Adverb (= hampir) sehingga DILARANG langsung menempel pada Noun ('Almost commercial glass'). Gunakan Adjective/Determiner 'Most commercial glass' atau sisipkan 'all': 'Almost all commercial glass'."
      },
      {
        q: "Cari bagian yang SALAH: 'Prolonged exposure to ultraviolet radiation can <u>do</u> (A) severe damage to cellular DNA, <u>resulting from</u> (B) premature skin aging and an <u>elevated</u> (C) risk of <u>mutation</u> (D).'",
        options: [
          "(A) do — ('do damage' sebenarnya kolokasi yang BENAR! Cek B!)",
          "(B) resulting from — seharusnya 'resulting in' (= mengakibatkan) karena penuaan kulit dan mutasi adalah AKIBAT dari kerusakan DNA, bukan penyebabnya!",
          "(C) elevated",
          "(D) mutation"
        ],
        answer: 1,
        explanation: "Hati-hati! Kolokasi 'do damage' di (A) adalah 100% BENAR. Kesalahan ada pada (B): 'result from' diikuti PENYEBAB, sedangkan 'result in' diikuti AKIBAT. Karena paparan UV mengakibatkan penuaan kulit dan risiko mutasi, wajib memakai 'resulting in'!"
      }
    ],
    flashcards: [
      { front: "Pada kalimat yang dibuka oleh 'Not until the storm subsided...', bagian mana yang mengalami inversi?", back: "KLAUSA UTAMA setelahnya! Klausa 'the storm subsided' tetap normal, lalu klausa utama dibalik: '...DID the rescue boats LEAVE the harbor.'" },
      { front: "Apakah inversi ekspresi lokasi ('On the summit stands an observatory') memakai kata bantu 'does'?", back: "TIDAK! Inversi ekspresi lokasi memindahkan kata kerja intransitif utama langsung ke depan subjek TANPA tambahan do/does/did." },
      { front: "Apa perbedaan 'result in' vs 'result from' dan 'capable of' vs 'able to'?", back: "X results IN Y (X mengakibatkan Y); Y results FROM X (Y diakibatkan oleh X). 'capable OF + V-ing' vs 'able TO + V1'." },
      { front: "Mengapa frasa 'an alive organism' salah di TOEFL dan apa perbaikannya?", back: "Kata sifat berawalan 'a-' (alive, asleep, awake, afraid, alone, alike) tidak boleh ditaruh di depan kata benda; ganti menjadi 'a live organism' atau 'a living organism'." }
    ]
  },

  // =========================================================================
  // BAB 15: LISTENING, READING, ADAPTASI TOEFL iBT & UJIAN SIMULASI
  // =========================================================================
  {
    id: "bab-15",
    number: "Bab 15",
    phaseId: "fase-6",
    phaseLabel: "Fase VI · Strategi Seksi Lain & Simulasi Penuh",
    title: "Strategi Listening, Reading Comprehension & Adaptasi Tata Bahasa TOEFL iBT",
    subtitle: "Menyatukan seluruh penguasaan grammar & tenses untuk membongkar jebakan audio Listening, menembus teks akademik panjang Reading dalam 55 menit, serta meraih skor maksimal di Speaking & Writing iBT.",
    estMinutes: 45,
    prereqText: "Seluruh Bab 0–14",
    unlocksText: "Ujian Simulasi Diagnostik Penuh (Tab Simulasi Tes di Atas!)",
    goldenRules: [
      "HUKUM UTAMA LISTENING PART A: Fokus 80% pada PEMBICARA KEDUA, cari jawaban berupa SINONIM/PARAFRASE makna, dan CORET pilihan jawaban yang memakai kata berbunyi mirip (similar-sounding words) dengan rekaman audio!",
      "GRAMMAR DI LISTENING: 'Couldn't be happier' = sangat bahagia! 'If only he had...' / 'I wish I were...' = kebalikan 100% dari fakta! 'Then the library IS open!' (penekanan nada) = awalnya ia mengira perpustakaan tutup!",
      "HUKUM UTAMA READING: Jangan membaca seluruh teks sampai habis di awal! Baca kalimat pertama tiap paragraf selama 60 detik untuk memetakan kerangka ide, lalu langsung kerjakan soal berdasarkan urutan baris karena jawaban Reading TOEFL berurutan dari atas ke bawah!",
      "Setelah menyelesaikan bab ini, langsung uji kesiapan Anda pada tab 'Simulasi Tes TOEFL' untuk mendapatkan estimasi skor konversi dan pemetaan kelemahan per bab!"
    ],
    sections: [
      {
        heading: "15.1 Listening Comprehension: 10 Pola Grammar & Makna Tersembunyi yang Paling Sering Diujikan",
        prose: `<p>Tahukah Anda mengapa kita meletakkan <strong>Listening</strong> dan <strong>Reading</strong> setelah Grammar & Tenses tuntas? Karena di bagian <em>Listening Part A (Short Dialogues, 30 soal)</em>, ETS sengaja menjebak pendengar menggunakan <strong>struktur tata bahasa bermakna terbalik</strong> yang baru saja Anda pelajari di Bab 8, 12, 13, dan 14!</p>`,
        table: {
          caption: "10 Pola Kunci Listening TOEFL ITP (Part A, B & C) yang Wajib Dikuasai",
          headers: ["Pola Soal Audio ETS", "Contoh Ucapan Pembicara Kedua", "Makna Sebenarnya (Jawaban Benar!)", "Jebakan yang Harus Dihindari"],
          rows: [
            ["1. Sinonim & Hindari Bunyi Mirip", " Audio: 'The apartment lacked spacious closets.'", "The storage space was too small.", "CORET opsi yang memuat kata 'locked', 'closed', 'spaceship', atau 'apartment clerk'!"],
            ["2. Double Negatives (= Positif Terbatas/Pasti)", "'It isn't impossible to reschedule.' / 'He didn't dislike the lecture.'", "It CAN be rescheduled. / He liked the lecture to some degree.", "Jangan terkecoh kata 'not' lalu memilih jawaban negatif!"],
            ["3. Almost Negative (Hardly, Barely, Scarcely, Rarely, Seldom)", "'There's scarcely any ink left in the cartridge.'", "The printer is almost completely out of ink.", "Ingat Bab 1 & 14: scarcely/hardly = hampir TIDAK ada!"],
            ["4. Negative + Comparative (= SUPERLATIVE POSITIF!)", "'She couldn't have been more supportive!' / 'Nothing could be clearer.'", "She was EXTREMELY supportive! / It is completely clear.", "Kalimat 'couldn't be better' artinya SANGAT BAIK, bukan buruk!"],
            ["5. Unreal Conditionals & Wish (= Fakta Kebalikan 100%!)", "'If I had known the deadline was moved, I would've submitted the grant.' / 'I wish I lived closer to campus.'", "Fakta: Ia TIDAK tahu deadline maju & TIDAK mengumpulkan grant! / Ia tinggal JAUH dari kampus!", "Ingat Bab 12: Wish + V2/had V3 selalu berarti kenyataannya adalah KEBALIKANNYA!"],
            ["6. Emphatic Surprise (Penekanan Auxiliary/Modal)", "'Then Dr. Patel DID approve the budget!' / 'So you ARE taking organic chemistry!'", "Pembicara awalnya MENGIRA Dr. Patel TIDAK menyetujuinya! / Awalnya mengira lawan bicara tidak mengambil kimia!", "Tekanan suara keras pada DID/IS/ARE/CAN/HAS berarti asumsi awalnya terbalik."],
            ["7. Passive vs Active Pelaku", "Audio: 'Sally had her thesis proofread by the department editor.'", "Sang editor yang memeriksa tesis (Causative Pasif Bab 8!), BUKAN Sally sendiri!", "Hati-hati subjek vs pelaku aksi pasif/kausatif."],
            ["8. Idiomatic & Phrasal Expressions", "'up in the air' (belum pasti), 'call it a day' (berhenti kerja hari ini), 'out of the question' (mustahil/ditolak!), 'second to none' (terbaik!), 'by and large' (secara umum)", "Pilih makna kiasan/idiomatiknya!", "JANGAN pernah memilih opsi yang mengartikan idiom secara harfiah (misal pesawat di udara untuk 'up in the air')!"],
            ["9. Suggestions & Indirect Requests", "'Why not consult the reference librarian?' / 'You might want to double-check column B.'", "Menyarankan lawan bicara menemui pustakawan / memeriksa ulang kolom B.", "Perhatikan 'Why don't you / Why not / How about / Had better'."],
            ["10. Part B (Long Conversations) & Part C (Academic Talks)", "3–4 percakapan panjang & 3 kuliah dosen @ 4–5 soal.", "Sebelum audio mulai, BACA 4 opsi jawaban untuk menebak TOPIK & pertanyaan! Jawab sambil mendengar karena urutan soal = urutan audio!", "Soal pertama hampir selalu 'What is the main topic?'; jangan tunggu audio selesai baru melirik lembar opsi!"]
          ]
        }
      },
      {
        heading: "15.2 Reading Comprehension: Bedah Struktur Kalimat Panjang & 7 Tipe Soal",
        prose: `<p>Pada <em>Reading Comprehension TOEFL ITP</em> (50 soal, 55 menit, 5 bacaan) maupun <em>TOEFL iBT</em> (20 soal, 35 menit, 2 bacaan mendalam), musuh terbesar bukanlah kosakata langka, melainkan <strong>kalimat akademik sepanjang 4 hingga 6 baris yang penuh Appositive, Reduced Clauses, dan Passive Voice</strong>—serta kehabisan waktu!</p>
        <p>Gunakan <strong>jatah ketat maksimum 11 menit per teks</strong> pada ITP (1 menit membaca kalimat pertama tiap paragraf, 10 menit menjawab 10 soal) dan kenali taktik untuk ke-7 tipe pertanyaan resminya:</p>`,
        table: {
          caption: "7 Tipe Soal Reading TOEFL & Algoritma Menemukan Jawabannya",
          headers: ["Tipe Pertanyaan", "Ciri Redaksi Soal", "Strategi Eksekusi Kilat (< 60 Detik)"],
          rows: [
            ["1. Main Idea / Title / Primary Purpose", "What does the passage mainly discuss? / Best title?", "Baca kalimat pertama dari SETIAP paragraf. Coret opsi yang terlalu sempit (hanya dibahas di 1 paragraf) atau terlalu luas/ekstrem."],
            ["2. Stated Detail (Fakta Tersurat)", "According to the passage, why / what / how...?", "Ambil 1–2 kata kunci unik dari soal (nama/tahun/istilah), SCAN lokasinya di teks, baca 1 kalimat penuh dengan teknik X-Ray Bab 2 (cari S+V aslinya!), lalu pilih parafrasenya."],
            ["3. Unstated Detail (NOT / EXCEPT)", "Which of the following is NOT mentioned... / All are true EXCEPT...", "Cocokkan 4 opsi satu per satu ke paragraf sasaran: 3 opsi disebutkan di teks, 1 opsi TIDAK ADA atau bertentangan langsung dengan teks."],
            ["4. Implied Detail / Inference", "It can be inferred from paragraph 2... / Most likely / Probably...", "JANGAN mengarang terlalu jauh! Inference TOEFL hanya melangkah 1 inci logis dari kalimat teks (misal teks menulis 'Hanya setelah 1940 metode X dipakai' -> inferensinya: 'Sebelum 1940 metode X belum dipakai'!)."],
            ["5. Vocabulary in Context", "The word 'X' in line 14 is closest in meaning to...", "JANGAN langsung pilih arti kamus paling umum! (Misal kata 'school' dalam teks ikan = 'kelompok/kawanan ikan', bukan sekolah!). Gunakan petunjuk tanda koma/appositive, kontras ('unlike/however'), atau contoh ('such as') di kalimat sekitarnya."],
            ["6. Pronoun Reference", "The word 'they / it / those / which' in line 19 refers to...", "Baca 1 kalimat MUNDUR ke belakang. Uji kesesuaian jumlah (tunggal 'it/that' vs jamak 'they/those' — Bab 1!) dan uji substitusi logis ke posisi kata ganti tersebut."],
            ["7. Organization, Preceding/Following Paragraph & Tone", "The paragraph preceding/following most likely discusses... / Author's purpose?", "Untuk 'preceding paragraph' (paragraf sebelumnya), baca KALIMAT PERTAMA teks! Untuk 'following paragraph' (berikutnya), baca KALIMAT TERAKHIR teks! Tone akademik ETS hampir selalu objektif/informatif (jarang sekali sinis/marah)."]
          ]
        }
      },
      {
        heading: "15.3 Panduan Khusus Peserta TOEFL iBT: Mengubah Grammar Menjadi Skor 26–30 di Speaking & Writing",
        prose: `<p>Jika target Anda adalah <strong>TOEFL iBT</strong>, tidak ada seksi pilihan ganda Structure. Sebagai gantinya, mesin penilai AI ETS (<em>SpeechRater & e-rater</em>) bersama penilai manusia menilai langsung <strong>keragaman dan keakuratan struktur kalimat yang Anda ucapkan dan ketik</strong>! Untuk menembus skor 26–30 pada Speaking dan Writing iBT, terapkan <strong>4 Struktur Pendongkrak Skor</strong> dari buku ini dalam jawaban Anda:</p>
        <ol>
          <li><strong>Variasikan Simple, Compound, dan Complex Sentences (Bab 10):</strong> Jangan menulis 8 kalimat pendek <code>S + V</code> berturut-turut. Padukan klausa kontras (<em>While the reading passage contends that..., the lecturer refutes this point by demonstrating that...</em>).</li>
          <li><strong>Sisipkan 1–2 Reduced Clause atau Appositive (Bab 2 & Bab 11):</strong> Contoh di <em>Integrated Writing</em>: <code>Proposed as an eco-friendly alternative, tidal turbines nevertheless pose hazards to marine fauna.</code></li>
          <li><strong>Gunakan Mandative Subjunctive, Inversion, atau Conditional di Academic Discussion Task (Bab 12 & 14):</strong> Contoh: <code>Not only does urban green space mitigate heat islands, but it also improves public mental health</code> atau <code>It is imperative that municipalities invest in public transit.</code></li>
          <li><strong>Jaga Konsistensi Tenses & Artikel 100% Bersih (Bab 1 & Bab 3–7):</strong> Di e-rater ETS, kesalahan kecil yang berulang pada <em>Singular Countable Noun tanpa artikel</em> dan <em>Subject-Verb Agreement</em> menurunkan skor bahasa lebih tajam daripada salah memakai kata canggih!</li>
        </ol>`
      }
    ],
    drills: [
      {
        q: "[Strategi Listening Part A] Dalam audio terdengar:\nMan: 'Did Professor Alvarez postpone Friday's thermodynamics exam?'\nWoman: 'Hardly! In fact, she added an extra chapter to the review sheet.'\nApa maksud pembicara wanita?",
        options: [
          "Profesor Alvarez hampir menunda ujian tersebut",
          "Ujian tersebut sama sekali TIDAK ditunda, bahkan materinya ditambah",
          "Ujian tersebut sangat sulit sehingga harus diundur",
          "Lembar review belum dibagikan oleh Profesor Alvarez"
        ],
        answer: 1,
        explanation: "Seruan 'Hardly!' adalah ekspresi Almost Negative yang berarti 'Sama sekali tidak! / Jauh dari itu!'. Ujian tetap dilaksanakan pada hari Jumat dan cakupan materinya bahkan ditambah satu bab."
      },
      {
        q: "[Strategi Listening Part A] Dalam audio terdengar:\nWoman: 'How did your presentation at the symposium go?'\nMan: 'Honestly, the audience couldn't have been more receptive.'\nApa makna ucapan pria tersebut?",
        options: [
          "Penonton tidak dapat menerima argumen presentasinya",
          "Penonton seharusnya lebih terbuka terhadap topiknya",
          "Penonton menyambut presentasinya dengan SANGAT antusias dan positif",
          "Ruang simposium tidak cukup menampung seluruh penonton"
        ],
        answer: 2,
        explanation: "Pola 'Negative + Comparative' ('couldn't have been more receptive' = tidak mungkin bisa lebih terbuka lagi) bermakna SUPERLATIVE POSITIF: penonton luar biasa reseptif/antusias!"
      },
      {
        q: "[Strategi Reading Comprehension] Ketika menghadapi soal 'The paragraph FOLLOWING the passage most likely discusses...', bagian teks mana yang harus Anda periksa pertama kali?",
        options: [
          "Kalimat pertama pada paragraf pertama",
          "Kalimat terakhir pada paragraf terakhir (untuk melihat jembatan transisi topik baru)",
          "Seluruh kata yang dicetak miring di paragraf tengah",
          "Daftar angka tahun di seluruh bacaan"
        ],
        answer: 1,
        explanation: "'Paragraph PRECEDING' (sebelum teks) dijembatani oleh kalimat pertama paragraf pertama, sedangkan 'Paragraph FOLLOWING' (setelah teks berakhir) dijembatani oleh kalimat terakhir pada paragraf terakhir!"
      }
    ],
    flashcards: [
      { front: "Apa makna sebenarnya dari pola Listening 'The exam couldn't have been easier'?", back: "Ujiannya SANGAT MUDAH! (Negative + Comparative = Superlative positif)." },
      { front: "Apa makna faktual dari ucapan Listening 'If I hadn't missed the shuttle, I would have attended the keynote'?", back: "Faktanya kebalikan 100%: pembicara KETINGGALAN shuttle dan TIDAK menghadiri keynote!" },
      { front: "Berapa alokasi waktu ideal per teks pada Reading TOEFL ITP (5 teks, 50 soal, 55 menit)?", back: "Maksimum 11 menit per teks (±1 menit memetakan kalimat pertama tiap paragraf + ±10 menit menjawab 10 soal secara berurutan)." }
    ]
  }
);

// =========================================================================
// UJIAN SIMULASI DIAGNOSTIK KOMPREHENSIF TOEFL (25 SOAL STANDAR ETS:
// 12 STRUCTURE + 13 WRITTEN EXPRESSION LINTAS SELURUH 15 BAB)
// =========================================================================
window.TOEFL_DIAGNOSTIC_EXAM = [
  {
    num: 1,
    type: "Structure",
    chapterRef: "bab-2",
    chapterLabel: "Bab 2 · Anatomi Kalimat & Appositive",
    q: "A pioneer in the study of primate behavior in the wild, _____ spent more than six decades observing chimpanzees in Tanzania's Gombe Stream National Park.",
    options: [
      "was Jane Goodall",
      "Jane Goodall, who",
      "Jane Goodall",
      "for Jane Goodall"
    ],
    answer: 2,
    explanation: "Bagian sebelum koma ('A pioneer in the study of primate behavior in the wild,') adalah Appositive Noun Phrase. Setelah titik-titik sudah ada Finite Verb 'spent', sehingga kita membutuhkan Subject murni tanpa tambahan konektor atau preposisi: 'Jane Goodall'."
  },
  {
    num: 2,
    type: "Structure",
    chapterRef: "bab-4",
    chapterLabel: "Bab 4 · Present Perfect vs Simple Past",
    q: "Since the commissioning of the global positioning satellite network, geodesists _____ continental drift in real time with millimeter accuracy.",
    options: [
      "measured",
      "are measuring",
      "have been able to measure",
      "had measured"
    ],
    answer: 2,
    explanation: "Penanda waktu 'Since the commissioning of...' menghubungkan titik awal di masa lampau hingga detik ini (sekarang masih berlangsung). Tense yang wajib dipakai adalah Present Perfect: 'have been able to measure'."
  },
  {
    num: 3,
    type: "Structure",
    chapterRef: "bab-5",
    chapterLabel: "Bab 5 · Past Perfect",
    q: "By the time Alexander von Humboldt returned to Europe from South America in 1804, he _____ over sixty thousand botanical specimens.",
    options: [
      "collected",
      "has collected",
      "had collected",
      "would collect"
    ],
    answer: 2,
    explanation: "Pola emas Past Perfect: 'By the time + S + V2 (returned ... in 1804)' menuntut klausa utama menyatakan aksi yang SUDAH selesai sebelum kepulangan tahun 1804 tersebut -> 'had collected'."
  },
  {
    num: 4,
    type: "Structure",
    chapterRef: "bab-6",
    chapterLabel: "Bab 6 · Future Time Clause & Future Perfect",
    q: "Once the Polar-orbiting climate satellite _____ calibration next month, it will transmit continuous atmospheric moisture profiles.",
    options: [
      "will complete",
      "completes",
      "completed",
      "would complete"
    ],
    answer: 1,
    explanation: "Klausa waktu masa depan yang dibuka oleh 'Once' (= segera setelah) DILARANG memakai 'will' ('will complete' salah mutlak!). Wajib diganti dengan Simple Present: 'completes'."
  },
  {
    num: 5,
    type: "Structure",
    chapterRef: "bab-7",
    chapterLabel: "Bab 7 · Subject-Verb Agreement",
    q: "The high concentration of dissolved minerals in geothermal hot springs _____ thriving communities of extremophile microorganisms.",
    options: [
      "support",
      "supporting",
      "supports",
      "are supporting"
    ],
    answer: 2,
    explanation: "Buang dua Prepositional Phrase pengganggu: '[of dissolved minerals]' dan '[in geothermal hot springs]'. Subject aslinya adalah 'The high concentration' (TUNGGAL!), sehingga membutuhkan Finite Verb tunggal: 'supports'."
  },
  {
    num: 6,
    type: "Structure",
    chapterRef: "bab-9",
    chapterLabel: "Bab 9 · Participles & Anti-Dangling Modifier",
    q: "Carved directly out of volcanic tuff on Easter Island between the thirteenth and sixteenth centuries, _____ represent deified ancestors of the Rapa Nui people.",
    options: [
      "archaeologists believe the monolithic moai statues",
      "the monolithic moai statues",
      "there are monolithic moai statues that",
      "the carving of the monolithic moai statues"
    ],
    answer: 1,
    explanation: "Aturan Anti-Dangling Participle: 'APA yang dipahat (Carved) langsung dari batuan tuf vulkanik?' Bukan arkeolognya (A), bukan 'there' (C), dan bukan 'proses pemahatannya' (D), melainkan patungnya: 'the monolithic moai statues'!"
  },
  {
    num: 7,
    type: "Structure",
    chapterRef: "bab-10",
    chapterLabel: "Bab 10 · Noun & Adjective Clauses",
    q: "Bioluminescence allows deep-sea anglerfish to lure prey into dark waters _____ sunlight never penetrates.",
    options: [
      "which",
      "that",
      "into which",
      "of which"
    ],
    answer: 2,
    explanation: "Periksa klausa setelah titik-titik: 'sunlight (S) never penetrates (V)'. Makna penuhnya adalah 'sunlight never penetrates INTO those dark waters'. Maka kita memerlukan Preposition + Relative Pronoun yang tepat: 'into which' (atau 'where')."
  },
  {
    num: 8,
    type: "Structure",
    chapterRef: "bab-11",
    chapterLabel: "Bab 11 · Reduced Clauses",
    q: "Although _____ less than two percent of Earth's total land area, tropical rainforests harbor more than half of the planet's terrestrial species.",
    options: [
      "they covering",
      "covered",
      "covering",
      "are covering"
    ],
    answer: 2,
    explanation: "Reduced Adverb Clause of Contrast! Subjek klausa utama adalah 'tropical rainforests', dan setelah titik-titik ada Direct Object ('less than two percent...'). Artinya hutan hujan secara AKTIF menutupi (< 2% daratan): dari 'Although [they cover]...' dipangkas menjadi 'Although covering...'."
  },
  {
    num: 9,
    type: "Structure",
    chapterRef: "bab-12",
    chapterLabel: "Bab 12 · Inverted Conditionals & Subjunctive",
    q: "The World Health Organization urged that every member nation _____ genomic surveillance of emerging respiratory pathogens.",
    options: [
      "strengthens",
      "strengthened",
      "strengthen",
      "to strengthen"
    ],
    answer: 2,
    explanation: "Kata kerja desakan 'urged' diikuti oleh 'that + Subject (every member nation)' memicu Mandative Subjunctive! Meskipun 'urged' berbentuk Past dan 'every member nation' tunggal, verb di klausa 'that' WAJIB Bare Infinitive murni: 'strengthen'."
  },
  {
    num: 10,
    type: "Structure",
    chapterRef: "bab-12",
    chapterLabel: "Bab 12 · Inverted Conditionals",
    q: "_____ the Greenland ice sheet to melt completely, global mean sea level would rise by approximately seven meters.",
    options: [
      "If",
      "Should",
      "Had",
      "Were"
    ],
    answer: 3,
    explanation: "Klausa utama memakai 'would rise' (Conditional Tipe 2) dan setelah subjek muncul To-Infinitive ('to melt'). Satu-satunya pembuka Inverted Conditional yang cocok dengan pola [___ + S + to V1, S + would V1] adalah 'Were'!"
  },
  {
    num: 11,
    type: "Structure",
    chapterRef: "bab-13",
    chapterLabel: "Bab 13 · Double & Illogical Comparisons",
    q: "_____ a star's initial mass at the time of formation, the faster it consumes its core hydrogen fuel and the shorter its lifespan.",
    options: [
      "Greater than",
      "As great as",
      "The greater",
      "It is greater"
    ],
    answer: 2,
    explanation: "Klausa hasil memakai 'the faster it consumes ... and the shorter its lifespan'. Ini adalah konstruksi Double Comparative sehingga klausa pertama wajib dibuka oleh 'The + Comparative': 'The greater'."
  },
  {
    num: 12,
    type: "Structure",
    chapterRef: "bab-14",
    chapterLabel: "Bab 14 · Negative & Only Inversion",
    q: "Seldom _____ with such precision as in the rhythmic migration of Arctic terns from pole to pole.",
    options: [
      "long-distance navigation is demonstrated",
      "is long-distance navigation demonstrated",
      "does long-distance navigation demonstrated",
      "demonstrated is long-distance navigation"
    ],
    answer: 1,
    explanation: "Kata semi-negatif 'Seldom' di awal kalimat mewajibkan INVERSI [Auxiliary + Subject + Main Verb]. Karena navigasi jarak jauh 'didemonstrasikan/ditunjukkan' (Pasif: is + V3), bentuk inversi yang tepat adalah 'is long-distance navigation demonstrated'."
  },
  {
    num: 13,
    type: "Written Expression",
    chapterRef: "bab-1",
    chapterLabel: "Bab 1 · Uncountable & Irregular Nouns",
    q: "Pilih garis bawah yang SALAH: 'New archaeological <u>evidences</u> (A) gathered from submerged coastal caves <u>suggests</u> (B) that early mariners crossed open <u>ocean</u> (C) channels far earlier than <u>previously</u> (D) assumed.'",
    options: [
      "(A) evidences",
      "(B) suggests",
      "(C) ocean",
      "(D) previously"
    ],
    answer: 0,
    explanation: "'evidence' adalah Uncountable Noun murni (perhatikan petunjuk 'suggests' yang tidak digarisbawahi sebagai kata kerja tunggal!). Kata 'evidences' tidak pernah sah dalam grammar TOEFL; harus ditulis 'evidence'."
  },
  {
    num: 14,
    type: "Written Expression",
    chapterRef: "bab-1",
    chapterLabel: "Bab 1 · Morfologi Word Form",
    q: "Pilih garis bawah yang SALAH: ' graphene possesses <u>exceptional</u> (A) electrical conductivity, yet it remains <u>remarkably</u> (B) flexible and <u>strength</u> (C) enough to withstand extreme mechanical <u>stress</u> (D).'",
    options: [
      "(A) exceptional",
      "(B) remarkably",
      "(C) strength",
      "(D) stress"
    ],
    answer: 2,
    explanation: "Perhatikan kesejajaran setelah linking verb 'remains' dan posisi sebelum 'enough': 'remarkably flexible (Adjective) and _____ enough'. Kata 'strength' adalah Noun! Kita membutuhkan Adjective yang paralel dengan 'flexible' dan mendahului 'enough', yaitu 'strong' ('strong enough')."
  },
  {
    num: 15,
    type: "Written Expression",
    chapterRef: "bab-2",
    chapterLabel: "Bab 2 · Transitive vs Intransitive (Lay/Lie, Raise/Rise)",
    q: "Pilih garis bawah yang SALAH: 'Vast deposits of polymetallic nodules <u>lay</u> (A) undisturbed across abyssal plains <u>at depths</u> (B) of four thousand meters, <u>far</u> (C) below the sunlit surface <u>zone</u> (D).'",
    options: [
      "(A) lay",
      "(B) at depths",
      "(C) far",
      "(D) zone"
    ],
    answer: 0,
    explanation: "Kalimat ini menyatakan fakta geologi masa kini (Present) dan TIDAK memiliki objek langsung setelah kata kerja ('undisturbed' adalah adjective pelengkap keadaan, 'across...' prepositional phrase). Untuk arti 'terletak' (intransitif) dalam Simple Present dengan subjek jamak ('Vast deposits'), wajib memakai V1 'lie' (bukan 'lay' yang merupakan V1 transitif atau V2 lampau!)."
  },
  {
    num: 16,
    type: "Written Expression",
    chapterRef: "bab-3",
    chapterLabel: "Bab 3 · Irregular Verbs & Stative Verbs",
    q: "Pilih garis bawah yang SALAH: 'First <u>broadcasted</u> (A) across North America in the 1920s, live orchestral radio programs <u>helped</u> (B) cultivate <u>widespread</u> (C) public appreciation for classical <u>music</u> (D).'",
    options: [
      "(A) broadcasted",
      "(B) helped",
      "(C) widespread",
      "(D) music"
    ],
    answer: 0,
    explanation: "Kata kerja 'broadcast' berasal dari 'cast' (pola A–A–A: broadcast – broadcast – broadcast). Dalam bahasa Inggris akademik standar ETS, bentuk Past Participle-nya adalah 'broadcast', bukan 'broadcasted'."
  },
  {
    num: 17,
    type: "Written Expression",
    chapterRef: "bab-6",
    chapterLabel: "Bab 6 · Harmony of Tenses",
    q: "Pilih garis bawah yang SALAH: ' Nineteenth-century geologists initially <u>doubted</u> (A) that wind erosion alone <u>can carve</u> (B) the towering sandstone arches <u>found</u> (C) throughout the Colorado <u>Plateau</u> (D).'",
    options: [
      "(A) doubted",
      "(B) can carve",
      "(C) found",
      "(D) Plateau"
    ],
    answer: 1,
    explanation: "Hukum Sequence/Harmony of Tenses: kata kerja utama berada di kerangka masa lampau abad ke-19 ('doubted'). Maka modal di dalam anak kalimat objeknya wajib mengalami backshift dari 'can carve' menjadi 'could carve'."
  },
  {
    num: 18,
    type: "Written Expression",
    chapterRef: "bab-7",
    chapterLabel: "Bab 7 · Subject-Verb Agreement",
    q: "Pilih garis bawah yang SALAH: '<u>A number</u> (A) of medicinal compounds derived from tropical lianas <u>has shown</u> (B) promising antiviral activity <u>during</u> (C) preliminary clinical <u>trials</u> (D).'",
    options: [
      "(A) A number",
      "(B) has shown",
      "(C) during",
      "(D) trials"
    ],
    answer: 1,
    explanation: "'A number of + Plural Noun (medicinal compounds)' selalu bermakna 'banyak/sejumlah' dan WAJIB diikuti kata kerja JAMAK! Karena 'A number' tidak salah bersama 'compounds', kata kerja (B) 'has shown' harus diubah menjadi 'have shown'."
  },
  {
    num: 19,
    type: "Written Expression",
    chapterRef: "bab-8",
    chapterLabel: "Bab 8 · Passive Voice & Intransitive Verbs",
    q: "Pilih garis bawah yang SALAH: 'Mass extinctions <u>have</u> (A) periodically <u>been occurred</u> (B) throughout Earth's geological history, often <u>coinciding</u> (C) with massive volcanic eruptions or bolide <u>impacts</u> (D).'",
    options: [
      "(A) have",
      "(B) been occurred",
      "(C) coinciding",
      "(D) impacts"
    ],
    answer: 1,
    explanation: "'occur' adalah kata kerja intransitif murni yang DILARANG KERAS dipasifkan! Bersama 'have periodically...', bentuk aktif Present Perfect yang benar adalah 'have periodically occurred' (hapus 'been')."
  },
  {
    num: 20,
    type: "Written Expression",
    chapterRef: "bab-9",
    chapterLabel: "Bab 9 · Gerund vs Infinitive (Preposition 'to')",
    q: "Pilih garis bawah yang SALAH: 'Rachel Carson spent much of her career dedicated to <u>inform</u> (A) the general public about the ecological <u>consequences</u> (B) of indiscriminate synthetic pesticide <u>use</u> (C) in <u>agriculture</u> (D).'",
    options: [
      "(A) inform",
      "(B) consequences",
      "(C) use",
      "(D) agriculture"
    ],
    answer: 0,
    explanation: "Pada ekspresi 'dedicated to', kata 'to' adalah PREPOSISI (sama seperti 'committed to', 'devoted to', 'contribute to'), BUKAN to-infinitive! Maka kata kerja setelahnya wajib berbentuk Gerund: 'informing'."
  },
  {
    num: 21,
    type: "Written Expression",
    chapterRef: "bab-10",
    chapterLabel: "Bab 10 · Conjunction vs Preposition & Clauses",
    q: "Pilih garis bawah yang SALAH: '<u>In spite</u> (A) its extreme proximity to the Sun, Mercury experiences frigid nighttime temperatures <u>because</u> (B) it lacks a substantial atmosphere <u>to retain</u> (C) daytime <u>heat</u> (D).'",
    options: [
      "(A) In spite",
      "(B) because",
      "(C) to retain",
      "(D) heat"
    ],
    answer: 0,
    explanation: "Preposisi kontras hanya punya dua ejaan sah: 'Despite' (TANPA 'of') atau 'In spite OF' (WAJIB pakai 'of')! Menulis 'In spite its extreme proximity' tanpa 'of' (atau sebaliknya 'Despite of') selalu salah."
  },
  {
    num: 22,
    type: "Written Expression",
    chapterRef: "bab-13",
    chapterLabel: "Bab 13 · Parallelism & Paired Conjunctions",
    q: "Pilih garis bawah yang SALAH: 'Freeze-drying preserves biological tissues by <u>rapidly</u> (A) freezing the sample and then <u>removes</u> (B) ice crystals directly into water vapor <u>under</u> (C) reduced <u>pressure</u> (D).'",
    options: [
      "(A) rapidly",
      "(B) removes",
      "(C) under",
      "(D) pressure"
    ],
    answer: 1,
    explanation: "Hukum Parallelism setelah preposisi 'by': 'by [rapidly FREEZING (Gerund #1) the sample] and then [_____ (Gerund #2) ice crystals...]'. Kata 'removes' (Finite Verb) merusak kesejajaran dengan 'freezing' dan wajib diubah menjadi Gerund 'removing'!"
  },
  {
    num: 23,
    type: "Written Expression",
    chapterRef: "bab-13",
    chapterLabel: "Bab 13 · Illogical Comparisons",
    q: "Pilih garis bawah yang SALAH: 'The wingspan of the wandering albatross is greater than <u>any</u> (A) <u>living</u> (B) bird, <u>occasionally</u> (C) exceeding three and a half <u>meters</u> (D) from tip to tip.'",
    options: [
      "(A) any",
      "(B) living",
      "(C) occasionally",
      "(D) meters"
    ],
    answer: 0,
    explanation: "Dua cacat logika sekaligus pada 'than any living bird': (1) Subjeknya adalah 'The wingspan' (rentang sayap, tunggal!), bukan burungnya -> wajib memakai 'that of'; dan (2) wandering albatross sendiri adalah burung hidup -> wajib memakai 'any other'. Jadi (A) seharusnya 'that of any other'!"
  },
  {
    num: 24,
    type: "Written Expression",
    chapterRef: "bab-14",
    chapterLabel: "Bab 14 · Confusing Words & Redundancy",
    q: "Pilih garis bawah yang SALAH: 'Before <u>making</u> (A) a final diagnosis, the clinician requested <u>three</u> (B) <u>alives</u> (C) cultures to verify whether the fungus responded to standard antifungal <u>agents</u> (D).'",
    options: [
      "(A) making",
      "(B) three",
      "(C) alives",
      "(D) agents"
    ],
    answer: 2,
    explanation: "Dua pelanggaran berat pada 'alives': (1) Adjective bahasa Inggris tidak pernah diberi akhiran jamak -s, dan (2) kata sifat berawalan 'a-' ('alive') HARAM ditaruh di depan kata benda ('cultures'). Seharusnya 'live' atau 'living' ('three live cultures')."
  },
  {
    num: 25,
    type: "Written Expression",
    chapterRef: "bab-14",
    chapterLabel: "Bab 14 · Idiomatic Prepositions & Make/Do",
    q: "Pilih garis bawah yang SALAH: 'Prior <u>than</u> (A) the widespread adoption of radiocarbon dating in the 1950s, archaeologists <u>relied</u> (B) heavily on ceramic stratigraphy to <u>establish</u> (C) relative chronologies among ancient <u>sites</u> (D).'",
    options: [
      "(A) than",
      "(B) relied",
      "(C) establish",
      "(D) sites"
    ],
    answer: 0,
    explanation: "Kata sifat komparatif serapan Latin seperti 'prior, superior, inferior, senior, junior, anterior, posterior' TIDAK PERNAH dipasangkan dengan 'than', melainkan WAJIB dengan preposisi 'TO' -> 'Prior to the widespread adoption...'."
  }
];
