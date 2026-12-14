// =========================================================================
// 5 INTERACTIVE GRAMMAR & TENSES SIMULATORS / VISUALIZERS
// =========================================================================
window.TOEFL_WIDGETS = {
  // 1. BAB 2: Interactive Sentence X-Ray Stripper
  xraySentences: [
    {
      label: "Kalimat 1: Subjek Tersembunyi di Balik 3 Frasa Preposisi",
      tokens: [
        { type: "prep", text: "In the nutrient-rich waters" },
        { type: "prep", text: "off the western coast" },
        { type: "prep", text: "of South America," },
        { type: "subj", text: "seasonal upwelling" },
        { type: "part", text: "driven by trade winds" },
        { type: "verb", text: "sustains" },
        { type: "plain", text: "vast schools of anchovies." }
      ],
      coreExplanation: "Setelah 3 Prepositional Phrase dan 1 Participial Modifier disingkirkan, inti kalimatnya hanya 3 kata: [seasonal upwelling (Subject Tunggal)] + [sustains (Finite Verb Tunggal)]!"
    },
    {
      label: "Kalimat 2: Jebakan Appositive + Reduced Clause Berlapis",
      tokens: [
        { type: "subj", text: "The Antikythera mechanism," },
        { type: "app", text: "an intricate bronze device" },
        { type: "part", text: "recovered from an ancient shipwreck" },
        { type: "prep", text: "near Crete," },
        { type: "verb", text: "predicted" },
        { type: "plain", text: "lunar and solar eclipses" },
        { type: "prep", text: "with astonishing precision." }
      ],
      coreExplanation: "Jangan terkecoh kata 'recovered' (itu V3 pasif di dalam appositive!). Inti kalimatnya adalah: [The Antikythera mechanism (Subject)] + [predicted (Finite Verb V2)]."
    },
    {
      label: "Kalimat 3: Appositive Pembuka di Depan Koma",
      tokens: [
        { type: "app", text: "A landmark achievement" },
        { type: "prep", text: "in comparative linguistics," },
        { type: "subj", text: "the Rosetta Stone" },
        { type: "part", text: "inscribed in three distinct scripts" },
        { type: "verb", text: "enabled" },
        { type: "plain", text: "Jean-François Champollion to decipher Egyptian hieroglyphs." }
      ],
      coreExplanation: "Frasa sebelum koma pembuka adalah Appositive ('A landmark achievement...'), sehingga tepat setelah koma wajib hadir Subject utama ('the Rosetta Stone') diikuti Finite Verb ('enabled')."
    },
    {
      label: "Kalimat 4: Jarak 14 Kata antara Subject dan Verb (S-V Agreement Trap)",
      tokens: [
        { type: "subj", text: "The primary purpose" },
        { type: "prep", text: "of the architectural modifications" },
        { type: "part", text: "introduced into Gothic cathedrals" },
        { type: "prep", text: "during the twelfth century" },
        { type: "verb", text: "was" },
        { type: "plain", text: "to admit more natural light." }
      ],
      coreExplanation: "Kata jamak 'modifications' dan 'cathedrals' hanyalah pengganggu! Subject aslinya tunggal ('The primary purpose'), sehingga Finite Verb-nya wajib 'was' (bukan 'were')."
    }
  ],

  renderXrayStripper(container) {
    let idx = 0;
    let stripPrep = false;
    let stripApp = false;
    let stripPart = false;

    const draw = () => {
      const item = this.xraySentences[idx];
      const tokensHtml = item.tokens.map(t => {
        if (t.type === "plain") return `<span>${t.text}</span>`;
        const stripped =
          (t.type === "prep" && stripPrep) ||
          (t.type === "app" && stripApp) ||
          (t.type === "part" && stripPart);
        return `<span class="tok-${t.type} ${stripped ? "is-stripped" : ""}">${t.text}</span>`;
      }).join(" ");

      container.innerHTML = `
        <div class="sim-box">
          <div class="sim-header">
            <h3 class="sim-title">Simulator X-Ray Pembedah Kalimat Panjang TOEFL</h3>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              ${this.xraySentences.map((s, i) => `
                <button type="button" class="btn ${i === idx ? "btn-primary" : ""}" data-xidx="${i}">Contoh ${i + 1}</button>
              `).join("")}
            </div>
          </div>
          <p style="font-size:0.86rem;margin:0 0 0.65rem;color:var(--ink-secondary);">
            Klik tombol penyaring di bawah untuk melucuti "aksesoris" pengganggu dan melihat kerangka telanjang <strong>Subject + Finite Verb</strong>:
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.6rem;">
            <button type="button" class="btn ${stripPrep ? "btn-primary" : ""}" data-toggle="prep">
              ${stripPrep ? "✓ " : ""}Coret Prepositional Phrases
            </button>
            <button type="button" class="btn ${stripApp ? "btn-primary" : ""}" data-toggle="app">
              ${stripApp ? "✓ " : ""}Coret Appositives
            </button>
            <button type="button" class="btn ${stripPart ? "btn-primary" : ""}" data-toggle="part">
              ${stripPart ? "✓ " : ""}Coret Participial Modifiers
            </button>
            <button type="button" class="btn" data-toggle="all">Coret Semua Pengganggu!</button>
          </div>
          <div class="xray-live-sentence" lang="en">${tokensHtml}</div>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;font-size:0.78rem;margin-bottom:0.65rem;">
            <span><span class="tok-subj">Biru</span> = True Subject</span>
            <span><span class="tok-verb">Hijau</span> = Finite Verb Utama</span>
            <span><span class="tok-prep">Garis Putus</span> = Prep. Phrase</span>
            <span><span class="tok-app">Kuning</span> = Appositive</span>
            <span><span class="tok-part">Ungu</span> = Participle</span>
          </div>
          <div class="formula-note" style="background:var(--bg-subtle);padding:0.7rem 0.9rem;border-radius:6px;border-inline-start:3px solid var(--ok);">
            <strong>Diagnosis Struktur:</strong> ${item.coreExplanation}
          </div>
        </div>
      `;

      container.querySelectorAll("[data-xidx]").forEach(b => {
        b.addEventListener("click", () => { idx = Number(b.dataset.xidx); draw(); });
      });
      container.querySelectorAll("[data-toggle]").forEach(b => {
        b.addEventListener("click", () => {
          const mode = b.dataset.toggle;
          if (mode === "prep") stripPrep = !stripPrep;
          else if (mode === "app") stripApp = !stripApp;
          else if (mode === "part") stripPart = !stripPart;
          else if (mode === "all") {
            const target = !(stripPrep && stripApp && stripPart);
            stripPrep = stripApp = stripPart = target;
          }
          draw();
        });
      });
    };
    draw();
  },

  // 2. BAB 3-6 & TAB KHUSUS: Interactive 16-Tenses Matrix, SVG Timeline & Contrast Comparator
  tenseContrasts: [
    {
      title: "Present Perfect (have/has V3) vs Simple Past (V2)",
      leftName: "Present Perfect (Terhubung ke Kini)",
      leftEx: "Oceanographers HAVE MAPPED 25% of the seabed so far / since 1995.",
      leftRule: "Waktu lampau TAK spesifik, atau dimulai di masa lalu dan MASIH relevan/berlanjut hingga detik ini (since, for, in recent years, over the past decade, so far).",
      rightName: "Simple Past (Putus di Masa Lampau)",
      rightEx: "Marie Tharp MAPPED the Mid-Atlantic Ridge in 1957 / during the 1950s.",
      rightRule: "Waktu lampau SPESIFIK yang sudah berakhir (in 1957, ago, yesterday, during the Cold War, atau subjek tokoh sejarah yang telah wafat)."
    },
    {
      title: "Past Perfect (had V3) vs Simple Past (V2)",
      leftName: "Past Perfect (Lantai-2: Lebih Dulu dari V2)",
      leftEx: "By 1912 / By the time rescue arrived, the Titanic HAD SUNK.",
      leftRule: "Wajib ada DUA titik lampau! Menandai aksi A yang SUDAH TUNTAS sebelum batas lampau B ('By + tahun lampau', 'By the time + S + V2').",
      rightName: "Simple Past (Lantai-1: Titik Lampau Tunggal)",
      rightEx: "In 1912, the Titanic SANK in the North Atlantic.",
      rightRule: "Cukup satu peristiwa pada tahun lampau tertentu ('In 1912'). Jangan pakai 'had V3' jika tidak ada peristiwa lampau kedua sebagai patokan!"
    },
    {
      title: "Future Perfect (will have V3) vs Simple Future (will V1)",
      leftName: "Future Perfect (Tuntas Sebelum Tenggat Depan)",
      leftEx: "By 2040 / By the time the mission ends, the probe WILL HAVE ORBITED Mars 5,000 times.",
      leftRule: "Dipicu oleh 'By + [waktu masa depan]' atau 'By the time + S + V1(s/es)'. Fokus: aksi sudah selesai sebelum batas tersebut tiba.",
      rightName: "Simple Future (Terjadi di Masa Depan)",
      rightEx: "In 2040, the agency WILL LAUNCH a new lunar observatory.",
      rightRule: "Dipicu oleh 'In 2040, next year, soon'. Ingat: DILARANG menaruh 'will' di dalam klausa waktu 'when/once/before/after/if'!"
    },
    {
      title: "Present Perfect (have V3) vs Present Perfect Continuous (have been V-ing)",
      leftName: "Present Perfect (Hasil, Kuantitas, atau Stative)",
      leftEx: "The team HAS PUBLISHED six papers / HAS KNOWN the cause since May.",
      leftRule: "Menekankan hasil tuntas, jumlah berapa kali, atau kata kerja STATIVE (know, own, consist, be).",
      rightName: "Present Perfect Continuous (Durasi Proses Aktif)",
      rightEx: "The team HAS BEEN EXCAVATING the site continuously for eight months.",
      rightRule: "Menekankan durasi aktivitas fisik/dinamis yang terus berjalan tanpa putus hingga sekarang."
    }
  ],

  buildTimelineSVG(pos) {
    // Coordinates on a 560x96 SVG timeline: Past Far (70), Past Ref (185), NOW (310), Future Ref (455)
    let graphic = "";
    switch (pos) {
      case "everywhere":
        graphic = `
          <line x1="55" y1="45" x2="505" y2="45" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 5" style="color:var(--accent)"/>
          <circle cx="130" cy="45" r="5" fill="currentColor" style="color:var(--accent)"/>
          <circle cx="220" cy="45" r="5" fill="currentColor" style="color:var(--accent)"/>
          <circle cx="310" cy="45" r="6" fill="currentColor" style="color:var(--ok)"/>
          <circle cx="400" cy="45" r="5" fill="currentColor" style="color:var(--accent)"/>
          <text x="310" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Berlaku Umum / Berulang Lintas Waktu</text>`;
        break;
      case "now-span":
        graphic = `
          <rect x="255" y="33" width="110" height="24" rx="12" fill="currentColor" opacity="0.22" style="color:var(--ok)"/>
          <path d="M 260 45 Q 285 30, 310 45 T 360 45" fill="none" stroke="currentColor" stroke-width="3" style="color:var(--ok)"/>
          <text x="310" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Sedang Berlangsung Tepat di Titik NOW</text>`;
        break;
      case "past-to-now":
      case "past-to-now-active":
        graphic = `
          <rect x="175" y="35" width="135" height="20" rx="4" fill="currentColor" opacity="0.2" style="color:var(--accent)"/>
          <line x1="175" y1="45" x2="306" y2="45" stroke="currentColor" stroke-width="3.5" style="color:var(--accent)"/>
          <circle cx="175" cy="45" r="5" fill="currentColor" style="color:var(--accent)"/>
          <circle cx="310" cy="45" r="7" fill="currentColor" style="color:var(--ok)"/>
          <text x="242" y="23" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">${pos === "past-to-now" ? "Mulai / Terjadi Lampau -> Berdampak di NOW" : "Durasi Tanpa Putus hingga NOW"}</text>`;
        break;
      case "past-point":
        graphic = `
          <circle cx="185" cy="45" r="8" fill="currentColor" style="color:var(--accent)"/>
          <line x1="245" y1="26" x2="245" y2="64" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3" style="color:var(--err)"/>
          <text x="185" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Titik Lampau Spesifik (Putus dari NOW!)</text>`;
        break;
      case "past-span":
        graphic = `
          <rect x="135" y="34" width="100" height="22" rx="10" fill="currentColor" opacity="0.22" style="color:var(--accent)"/>
          <path d="M 140 45 Q 162 32, 185 45 T 230 45" fill="none" stroke="currentColor" stroke-width="3" style="color:var(--accent)"/>
          <circle cx="195" cy="45" r="5" fill="currentColor" style="color:var(--err)"/>
          <text x="185" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Sedang Berjalan Saat Interupsi Lampau (V2)</text>`;
        break;
      case "before-past":
      case "span-before-past":
        graphic = `
          <rect x="85" y="36" width="96" height="18" rx="4" fill="currentColor" opacity="0.2" style="color:var(--accent)"/>
          <line x1="90" y1="45" x2="178" y2="45" stroke="currentColor" stroke-width="3.5" style="color:var(--accent)"/>
          <circle cx="95" cy="45" r="6" fill="currentColor" style="color:var(--ok)"/>
          <circle cx="185" cy="45" r="6" fill="currentColor" style="color:var(--warn)"/>
          <text x="140" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Tuntas (#1: had V3) SEBELUM Titik Lampau (#2: V2)</text>`;
        break;
      case "future-point":
      case "future-span":
        graphic = `
          <line x1="310" y1="45" x2="435" y2="45" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" style="color:var(--accent)"/>
          <circle cx="440" cy="45" r="8" fill="currentColor" style="color:var(--accent)"/>
          <text x="415" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">${pos === "future-point" ? "Titik / Prediksi Masa Depan" : "Sedang Berlangsung di Titik Depan"}</text>`;
        break;
      case "before-future":
      case "span-before-future":
        graphic = `
          <rect x="335" y="36" width="115" height="18" rx="4" fill="currentColor" opacity="0.22" style="color:var(--ok)"/>
          <line x1="335" y1="45" x2="448" y2="45" stroke="currentColor" stroke-width="3.5" style="color:var(--ok)"/>
          <circle cx="455" cy="45" r="6" fill="currentColor" style="color:var(--warn)"/>
          <text x="400" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Sudah Tuntas SEBELUM Tenggat Depan (By 2035)</text>`;
        break;
      default:
        graphic = `
          <circle cx="165" cy="45" r="6" fill="currentColor" style="color:var(--warn)"/>
          <path d="M 165 45 Q 215 18, 265 36" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="5 3" style="color:var(--accent)"/>
          <circle cx="265" cy="36" r="6" fill="currentColor" style="color:var(--accent)"/>
          <text x="235" y="18" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Proyeksi Masa Depan / Hipotesis dari Titik Lampau</text>`;
    }

    return `
      <svg viewBox="0 0 560 92" width="100%" height="92" role="img" aria-label="Diagram garis waktu tense">
        <line x1="30" y1="45" x2="530" y2="45" stroke="currentColor" stroke-opacity="0.28" stroke-width="2"/>
        <polygon points="530,45 520,40 520,50" fill="currentColor" fill-opacity="0.4"/>
        <line x1="185" y1="37" x2="185" y2="53" stroke="currentColor" stroke-opacity="0.45" stroke-width="2"/>
        <line x1="310" y1="32" x2="310" y2="58" stroke="currentColor" stroke-width="2.5"/>
        <line x1="455" y1="37" x2="455" y2="53" stroke="currentColor" stroke-opacity="0.45" stroke-width="2"/>
        ${graphic}
        <text x="85" y="78" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.7">Lebih Lampau</text>
        <text x="185" y="78" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.85">Titik Lampau</text>
        <text x="310" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">NOW (Kini)</text>
        <text x="455" y="78" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.85">Batas Depan</text>
      </svg>
    `;
  },

  renderTensesSimulator(container) {
    const tenses = window.TOEFL_META.tensesData;
    let activeId = "present-perfect";
    let contrastIdx = 0;

    const times = ["Present", "Past", "Future", "Past Future"];
    const aspects = ["Simple", "Continuous", "Perfect", "Perfect Continuous"];

    const draw = () => {
      const current = tenses.find(t => t.id === activeId) || tenses[0];
      const contrast = this.tenseContrasts[contrastIdx];

      let matrixHtml = `<div class="matrix-head">Waktu \\ Aspek</div>` +
        aspects.map(a => `<div class="matrix-head">${a}</div>`).join("");

      times.forEach(tm => {
        matrixHtml += `<div class="matrix-row-label">${tm}</div>`;
        aspects.forEach(asp => {
          const item = tenses.find(x => x.time === tm && x.aspect === asp);
          matrixHtml += `
            <button type="button" class="tense-cell-btn ${item.id === activeId ? "is-active" : ""}" data-tid="${item.id}">
              <span class="cell-num">Tense #${item.num}</span>
              <span class="cell-name">${item.name}</span>
            </button>
          `;
        });
      });

      container.innerHTML = `
        <div class="sim-box">
          <div class="sim-header">
            <h3 class="sim-title">Laboratorium Matriks 16 Tenses (4 Waktu × 4 Aspek) & Garis Waktu</h3>
            <span class="phase-badge">Klik salah satu dari 16 sel di bawah</span>
          </div>

          <div class="tenses-grid">${matrixHtml}</div>

          <div class="tense-detail-panel">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:0.5rem;">
              <h4 style="margin:0;font-size:1.15rem;color:var(--accent);">Tense #${current.num}: ${current.name}</h4>
              <span style="font-size:0.8rem;font-weight:700;color:var(--ink-muted);">Waktu: ${current.time} | Aspek: ${current.aspect}</span>
            </div>

            <div class="timeline-svg-wrap">
              ${this.buildTimelineSVG(current.timelinePos)}
            </div>

            <p style="margin:0 0 0.85rem;font-size:0.92rem;"><strong>Logika Inti:</strong> ${current.coreLogic}</p>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:0.75rem;margin-bottom:0.85rem;">
              <div class="formula-card" style="margin:0;">
                <div class="formula-label">Rumus AKTIF</div>
                <div class="formula-code">${current.activeFormula}</div>
                <p class="formula-note" lang="en"><em>"${current.exampleActive}"</em></p>
              </div>
              <div class="formula-card" style="margin:0;border-inline-start-color:var(--ok);">
                <div class="formula-label">Rumus PASIF</div>
                <div class="formula-code">${current.passiveFormula}</div>
                <p class="formula-note" lang="en"><em>"${current.examplePassive}"</em></p>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:0.75rem;margin-bottom:0.85rem;">
              <div>
                <strong style="font-size:0.82rem;color:var(--ok);">Penanda Waktu Khas (Time Signals):</strong>
                <div class="chip-row">
                  ${current.signals.map(s => `<span class="chip">${s}</span>`).join("")}
                </div>
              </div>
              <div>
                <strong style="font-size:0.82rem;color:var(--err);">HARAM Dipasangkan Dengan:</strong>
                <div class="chip-row">
                  ${current.forbiddenWith.map(s => `<span class="chip" style="border-color:var(--err-border);background:var(--err-bg);color:var(--err);">${s}</span>`).join("")}
                </div>
              </div>
            </div>

            <div class="trap-alert" style="margin-top:0.5rem;">
              <span class="trap-title">Strategi & Jebakan TOEFL ETS:</span>${current.toeflTip}
            </div>
          </div>

          <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid var(--border-strong);">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
              <strong style="font-size:0.95rem;">Pembanding Kontras Tenses Paling Sering Menjebak:</strong>
              <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
                ${this.tenseContrasts.map((c, i) => `
                  <button type="button" class="btn ${i === contrastIdx ? "btn-primary" : ""}" data-cidx="${i}">Pasangan ${i + 1}</button>
                `).join("")}
              </div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.75rem;">
              <div style="background:var(--ok-bg);border:1px solid var(--ok-border);border-radius:6px;padding:0.85rem;">
                <strong style="color:var(--ok);display:block;margin-bottom:0.3rem;">${contrast.leftName}</strong>
                <code style="display:block;margin-bottom:0.45rem;" lang="en">${contrast.leftEx}</code>
                <span style="font-size:0.84rem;">${contrast.leftRule}</span>
              </div>
              <div style="background:var(--bg-subtle);border:1px solid var(--border-strong);border-radius:6px;padding:0.85rem;">
                <strong style="color:var(--accent);display:block;margin-bottom:0.3rem;">${contrast.rightName}</strong>
                <code style="display:block;margin-bottom:0.45rem;" lang="en">${contrast.rightEx}</code>
                <span style="font-size:0.84rem;">${contrast.rightRule}</span>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-tid]").forEach(btn => {
        btn.addEventListener("click", () => { activeId = btn.dataset.tid; draw(); });
      });
      container.querySelectorAll("[data-cidx]").forEach(btn => {
        btn.addEventListener("click", () => { contrastIdx = Number(btn.dataset.cidx); draw(); });
      });
    };

    draw();
  },

  // 3. BAB 10: Interactive Clause & Connector Math Calculator
  clauseSamples: [
    {
      title: "Valid: 3 Finite Verbs = 2 Connectors + 1",
      sentence: "Although [C1] glaciers appear [V1] static, they flow [V2] downhill when [C2] gravity overcomes [V3] basal friction.",
      verbs: ["appear", "flow", "overcomes"],
      connectors: ["Although", "when"],
      verdict: "VALID (3 Finite Verbs & 2 Subordinating Connectors -> 3 = 2 + 1). Urutan klausa sempurna!"
    },
    {
      title: "Cacat TOEFL #1: Comma Splice ('however' bukan konektor!)",
      sentence: "Solar flares release [V1] intense radiation, however, Earth's magnetosphere deflects [V2] most charged particles.",
      verbs: ["release", "deflects"],
      connectors: [],
      verdict: "CACAT (2 Finite Verbs tetapi 0 Clause Connector!). Kata 'however' adalah Conjunctive Adverb, BUKAN konektor koma. Perbaikan: ganti ', however,' menjadi '; however,' atau ', but'."
    },
    {
      title: "Cacat TOEFL #2: Double Connector ('Although ... but')",
      sentence: "Although [C1] bamboo resembles [V1] a tree, but [C2] botanists classify [V2] it as a giant grass.",
      verbs: ["resembles", "classify"],
      connectors: ["Although", "but"],
      verdict: "CACAT (2 Finite Verbs tetapi ada 2 Connectors -> kelebihan 1 konektor!). Hapus 'but' atau hapus 'Although'."
    },
    {
      title: "Valid Level Tinggi: Noun Clause + Adjective Clause",
      sentence: "What [C1+Subj] puzzled [V1] astronomers was [V2] how [C2] pulsars that [C3+Subj] rotate [V3] rapidly emit [V4] regular beams.",
      verbs: ["puzzled", "was", "rotate", "emit"],
      connectors: ["What", "how", "that"],
      verdict: "VALID (4 Finite Verbs & 3 Connectors -> 4 = 3 + 1)! Perhatikan urutan Noun Clause 'how pulsars ... emit' tetap Statement Order (bukan 'how do pulsars emit')."
    }
  ],

  renderClauseCalculator(container) {
    let idx = 0;
    const draw = () => {
      const s = this.clauseSamples[idx];
      const isOk = s.verbs.length === s.connectors.length + 1;
      container.innerHTML = `
        <div class="sim-box">
          <div class="sim-header">
            <h3 class="sim-title">Kalkulator Matematika Klausa: Finite Verbs = Connectors + 1</h3>
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
              ${this.clauseSamples.map((it, i) => `
                <button type="button" class="btn ${i === idx ? "btn-primary" : ""}" data-cnum="${i}">Kasus ${i + 1}</button>
              `).join("")}
            </div>
          </div>
          <div style="font-size:0.88rem;font-weight:700;margin-bottom:0.4rem;">${s.title}</div>
          <div class="xray-live-sentence" lang="en" style="margin-top:0;">${s.sentence}</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:0.65rem;margin-bottom:0.75rem;">
            <div class="formula-card" style="margin:0;">
              <div class="formula-label">Jumlah Finite Verb</div>
              <div style="font-size:1.35rem;font-weight:800;color:var(--ok);">${s.verbs.length} Verb</div>
              <div class="formula-note">${s.verbs.join(", ")}</div>
            </div>
            <div class="formula-card" style="margin:0;">
              <div class="formula-label">Jumlah Connector</div>
              <div style="font-size:1.35rem;font-weight:800;color:var(--accent);">${s.connectors.length} Konektor</div>
              <div class="formula-note">${s.connectors.length ? s.connectors.join(", ") : "(Tidak ada konektor klausa)"}</div>
            </div>
            <div class="formula-card" style="margin:0;border-inline-start-color:${isOk ? "var(--ok)" : "var(--err)"};">
              <div class="formula-label">Uji Rumus [V = C + 1]</div>
              <div style="font-size:1.2rem;font-weight:800;color:${isOk ? "var(--ok)" : "var(--err)"};">
                ${s.verbs.length} ${isOk ? "=" : "≠"} ${s.connectors.length} + 1
              </div>
              <div class="formula-note">${isOk ? "Seimbang!" : "Tabrakan Klausa!"}</div>
            </div>
          </div>
          <div style="padding:0.75rem 0.95rem;border-radius:6px;background:${isOk ? "var(--ok-bg)" : "var(--err-bg)"};border:1px solid ${isOk ? "var(--ok-border)" : "var(--err-border)"};font-size:0.87rem;">
            <strong>Putusan ETS:</strong> ${s.verdict}
          </div>
        </div>
      `;
      container.querySelectorAll("[data-cnum]").forEach(b => {
        b.addEventListener("click", () => { idx = Number(b.dataset.cnum); draw(); });
      });
    };
    draw();
  },

  // 4. BAB 12: Conditional, Inversion & Subjunctive Live Transformer
  conditionalModes: [
    {
      label: "Type 1 (Real Future)",
      std: "If ocean temperatures RISE further, coral bleaching WILL ACCELERATE.",
      inv: "SHOULD ocean temperatures RISE further, coral bleaching WILL ACCELERATE.",
      fact: "Masih mungkin terjadi di masa depan. Ingat: HARAM menaruh 'will' setelah 'If / Should'!"
    },
    {
      label: "Type 2 (Unreal Present)",
      std: "If Mars WERE more massive, its gravity WOULD RETAIN a thick atmosphere.",
      inv: "WERE Mars more massive (atau: WERE Mars TO POSSESS greater mass), its gravity WOULD RETAIN a thick atmosphere.",
      fact: "Bertentangan dengan fakta SAAT INI (Faktanya: Mars kecil & atmosfernya tipis). Wajib pakai 'WERE' untuk semua subjek!"
    },
    {
      label: "Type 3 (Unreal Past)",
      std: "If the engineers HAD TESTED the O-rings in freezing air, the failure WOULD NOT HAVE OCCURRED.",
      inv: "HAD the engineers TESTED the O-rings in freezing air, the failure WOULD NOT HAVE OCCURRED.",
      fact: "Bertentangan dengan fakta MASA LALU (Faktanya: dulu tidak diuji pada suhu beku, dan kegagalan terjadi)."
    },
    {
      label: "Wish (Present vs Past)",
      std: "Present Wish: Astronomers wish the sky WERE darker tonight.\nPast Wish: Astronomers wished they HAD OBSERVED the 1987 supernova earlier.",
      inv: "Fakta Present Wish: Malam ini langit TIDAK gelap.\nFakta Past Wish: Dulu mereka TIDAK mengamatinya lebih awal.",
      fact: "Wish selalu mundur 1 langkah waktu dari kenyataan dan tidak pernah diikuti 'will' untuk fakta!"
    },
    {
      label: "Mandative Subjunctive",
      std: "The safety board demanded that every reactor BE INSPECTED and that the plant NOT OPERATE at full load.",
      inv: "It is imperative that every operator FOLLOW (bukan follows!) the protocol strictly.",
      fact: "Setelah verb/adjective desakan + THAT + Subject -> WAJIB Bare Infinitive murni ('be', 'not operate', 'follow') tanpa -s, -ed, atau 'should'!"
    }
  ],

  renderConditionalTransformer(container) {
    let idx = 1;
    const draw = () => {
      const m = this.conditionalModes[idx];
      container.innerHTML = `
        <div class="sim-box">
          <div class="sim-header">
            <h3 class="sim-title">Transformer Interaktif: Conditionals, Inversi Tanpa 'If', Wish & Subjunctive</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.9rem;">
            ${this.conditionalModes.map((item, i) => `
              <button type="button" class="btn ${i === idx ? "btn-primary" : ""}" data-cmode="${i}">${item.label}</button>
            `).join("")}
          </div>
          <div class="formula-stack" style="margin:0 0 0.75rem;">
            <div class="formula-card">
              <div class="formula-label">Bentuk Standar</div>
              <div class="formula-code" lang="en">${m.std}</div>
            </div>
            <div class="formula-card" style="border-inline-start-color:var(--ok);">
              <div class="formula-label">Bentuk Inversi Tanpa 'If' / Padanan Struktur TOEFL</div>
              <div class="formula-code" lang="en">${m.inv}</div>
            </div>
          </div>
          <div class="formula-note" style="background:var(--warn-bg);border:1px solid var(--warn-border);padding:0.7rem 0.9rem;border-radius:6px;">
            <strong>Makna Faktual & Catatan ETS:</strong> ${m.fact}
          </div>
        </div>
      `;
      container.querySelectorAll("[data-cmode]").forEach(b => {
        b.addEventListener("click", () => { idx = Number(b.dataset.cmode); draw(); });
      });
    };
    draw();
  },

  // 5. BAB 14: Written Expression 10-Second Error Radar
  radarItems: [
    {
      prompt: "Klik salah satu dari 4 segmen bergaris bawah (A–D) untuk menjalankan Radar Diagnosis 10 Detik:",
      beforeA: "",
      A: "Alike",
      midAB: " terrestrial plants, marine kelp ",
      B: "relies on",
      midBC: " chlorophyll to convert sunlight into ",
      C: "chemical",
      midCD: " energy ",
      D: "efficiently",
      afterD: ".",
      wrongKey: "A",
      notes: {
        A: "SALAH (ERROR DITEMUKAN!): Di belakangnya ada kata benda 'terrestrial plants'. 'Alike' tidak boleh diikuti Noun; wajib diganti preposisi 'Like'!",
        B: "BENAR: Subjek 'marine kelp' adalah uncountable/tunggal -> verb tunggal 'relies' + preposisi idiomatik 'on' sudah 100% tepat.",
        C: "BENAR: Adjective 'chemical' menjelaskan kata benda 'energy'.",
        D: "BENAR: Adverb 'efficiently' menjelaskan kata kerja aksi 'convert'."
      }
    },
    {
      prompt: "Kasus 2 — Uji Ketelitian Preposisi, Pronoun & Verb:",
      beforeA: "When a horned lizard ",
      A: "feels",
      midAB: " threatened by a predator, ",
      B: "they",
      midBC: " can flatten its body and ",
      C: "eject",
      midCD: " a stream of blood ",
      D: "from",
      afterD: " the corners of its eyes.",
      wrongKey: "B",
      notes: {
        A: "BENAR: Subjek tunggal 'a horned lizard' dalam fakta ilmiah memakai Simple Present 'feels' (+ V3 adjective 'threatened').",
        B: "SALAH (ERROR DITEMUKAN!): Antecedent-nya adalah 'a horned lizard' (TUNGGAL, perhatikan petunjuk 'its body' dan 'its eyes' yang tidak digarisbawahi!). Wajib 'it', bukan 'they'!",
        C: "BENAR: Setelah modal 'can' dan dihubungkan 'and' dengan 'flatten', wajib V1 murni 'eject'.",
        D: "BENAR: Preposisi arah asal 'from the corners' sudah tepat."
      }
    },
    {
      prompt: "Kasus 3 — Uji Ketelitian Word Form, Quantifier & Comparison:",
      beforeA: "The atmospheric pressure at the surface of Venus is ",
      A: "ninety times",
      midAB: " ",
      B: "greater than",
      midBC: " ",
      C: "Earth",
      midCD: ", ",
      D: "crushing",
      afterD: " unshielded landers within hours.",
      wrongKey: "B",
      notes: {
        A: "BENAR: 'ninety times' (tanpa -s setelah angka pada hundred, tetapi 'times' = kali lipat selalu jamak!).",
        B: "SALAH (DAN C JUGA TERKAIT!): Dalam standar ketat ETS, setelah kelipatan 'ninety times' wajib memakai 'as great as' (bukan 'greater than'), DAN jika dibandingkan dengan Bumi harus 'as great as THAT OF Earth' (Illogical Comparison)! Di soal ETS bagian yang digarisbawahi mencakup 'greater than Earth' -> wajib 'as great as that of Earth'!",
        C: "PERHATIKAN: Membandingkan 'The atmospheric pressure' langsung dengan 'Earth' adalah Illogical Comparison (butuh 'that of Earth').",
        D: "BENAR: Participial modifier aktif 'crushing' menjelaskan dampak klausa utama dan diikuti objek 'unshielded landers'."
      }
    }
  ],

  renderErrorRadar(container) {
    let idx = 0;
    let picked = null;
    const draw = () => {
      const it = this.radarItems[idx];
      const segBtn = (key, text) => {
        let cls = "";
        if (picked === key) cls = key === it.wrongKey ? "background:var(--ok-bg);color:var(--ok);border-color:var(--ok);" : "background:var(--err-bg);color:var(--err);border-color:var(--err);";
        return `<button type="button" data-seg="${key}" style="appearance:none;border:1px solid var(--border-strong);border-bottom:3px solid var(--accent);border-radius:4px;padding:0.1rem 0.4rem;font-family:inherit;font-size:inherit;font-weight:700;cursor:pointer;background:var(--bg-surface);color:var(--ink-primary);${cls}">${text} <small>(${key})</small></button>`;
      };

      container.innerHTML = `
        <div class="sim-box">
          <div class="sim-header">
            <h3 class="sim-title">Radar Pelacak Error Written Expression (Klik Garis Bawah A/B/C/D)</h3>
            <div style="display:flex;gap:0.35rem;">
              ${this.radarItems.map((_, i) => `
                <button type="button" class="btn ${i === idx ? "btn-primary" : ""}" data-ridx="${i}">Latihan ${i + 1}</button>
              `).join("")}
            </div>
          </div>
          <p style="font-size:0.86rem;margin:0 0 0.6rem;color:var(--ink-secondary);">${it.prompt}</p>
          <div class="xray-live-sentence" lang="en">
            ${it.beforeA}${segBtn("A", it.A)}${it.midAB}${segBtn("B", it.B)}${it.midBC}${segBtn("C", it.C)}${it.midCD}${segBtn("D", it.D)}${it.afterD}
          </div>
          ${picked ? `
            <div class="drill-feedback" style="border-inline-start-color:${picked === it.wrongKey ? "var(--ok)" : "var(--warn)"};">
              <strong>Hasil Pindai (${picked}):</strong> ${it.notes[picked]}
            </div>
          ` : `<p class="formula-note">Klik salah satu kata bertanda (A), (B), (C), atau (D) di dalam kalimat di atas untuk memeriksa status gramatikalnya.</p>`}
        </div>
      `;

      container.querySelectorAll("[data-ridx]").forEach(b => {
        b.addEventListener("click", () => { idx = Number(b.dataset.ridx); picked = null; draw(); });
      });
      container.querySelectorAll("[data-seg]").forEach(b => {
        b.addEventListener("click", () => { picked = b.dataset.seg; draw(); });
      });
    };
    draw();
  }
};
