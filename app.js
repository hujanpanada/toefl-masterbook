// =========================================================================
// TOEFL MASTERBOOK APPLICATION CONTROLLER
// =========================================================================
(function () {
  const STORAGE_DONE = "toefl_mb_done_chapters_v1";
  const STORAGE_NOTES = "toefl_mb_notes_v1";
  const STORAGE_LAST_CH = "toefl_mb_last_chapter_v1";

  const chapters = window.TOEFL_CHAPTERS || [];
  const meta = window.TOEFL_META || { phases: [], tensesData: [] };
  const examQuestions = window.TOEFL_DIAGNOSTIC_EXAM || [];

  let state = {
    activeMode: "book", // book | tenses | flashcards | exam | roadmap | search
    currentChapterId: localStorage.getItem(STORAGE_LAST_CH) || "bab-0",
    doneChapters: JSON.parse(localStorage.getItem(STORAGE_DONE) || "[]"),
    notes: JSON.parse(localStorage.getItem(STORAGE_NOTES) || "{}"),
    drillAnswers: {}, // { "bab-1:0": 2 }
    flashcardPhase: "all",
    examAnswers: {},
    examSubmitted: false,
    examTimerSec: 15 * 60,
    examTimerRunning: false,
    examInterval: null,
    searchQuery: ""
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function saveDone() {
    localStorage.setItem(STORAGE_DONE, JSON.stringify(state.doneChapters));
  }

  function saveNotes() {
    localStorage.setItem(STORAGE_NOTES, JSON.stringify(state.notes));
  }

  // -----------------------------------------------------------------------
  // SIDEBAR & MOBILE DRAWER NAVIGATION
  // -----------------------------------------------------------------------
  function buildSidebarHtml() {
    const total = chapters.length;
    const doneCount = state.doneChapters.length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    let html = `
      <div class="progress-box">
        <div class="progress-header">
          <span>Progres Alur Belajar</span>
          <span>${doneCount}/${total} Bab (${pct}%)</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progres penyelesaian bab">
          <div class="progress-fill" style="inline-size:${pct}%"></div>
        </div>
      </div>
    `;

    meta.phases.forEach(ph => {
      html += `<div class="phase-group">
        <div class="phase-heading">${escapeHtml(ph.code)}: ${escapeHtml(ph.title)}</div>
        <ul class="chapter-nav-list">`;
      ph.chapters.forEach(cid => {
        const ch = chapters.find(c => c.id === cid);
        if (!ch) return;
        const isDone = state.doneChapters.includes(ch.id);
        const isCurrent = state.activeMode === "book" && state.currentChapterId === ch.id;
        html += `
          <li>
            <button type="button" class="chapter-nav-btn" data-goto-chapter="${ch.id}" ${isCurrent ? 'aria-current="page"' : ""}>
              <span class="nav-check ${isDone ? "is-done" : ""}" aria-hidden="true">${isDone ? "✓" : "○"}</span>
              <span><strong>${escapeHtml(ch.number)}:</strong> ${escapeHtml(ch.title)}</span>
            </button>
          </li>
        `;
      });
      html += `</ul></div>`;
    });

    return html;
  }

  function renderNavRails() {
    const html = buildSidebarHtml();
    const desktopRail = document.getElementById("desktop-rail");
    const mobileRail = document.getElementById("mobile-rail-content");
    if (desktopRail) desktopRail.innerHTML = html;
    if (mobileRail) mobileRail.innerHTML = html;

    document.querySelectorAll("[data-goto-chapter]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cid = btn.dataset.gotoChapter;
        const mobileDrawer = document.getElementById("mobile-nav-drawer");
        if (mobileDrawer && mobileDrawer.open) mobileDrawer.close();
        switchToChapter(cid);
      });
    });
  }

  function switchToChapter(cid, scrollToTop = true) {
    state.currentChapterId = cid;
    state.activeMode = "book";
    localStorage.setItem(STORAGE_LAST_CH, cid);
    syncModeTabs();
    renderNavRails();
    renderMainStage();
    if (scrollToTop) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncModeTabs() {
    document.querySelectorAll(".mode-tab").forEach(tab => {
      const selected = tab.dataset.mode === state.activeMode;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
    });
  }

  // -----------------------------------------------------------------------
  // RENDER CHAPTER CONTENT (MODE: BOOK)
  // -----------------------------------------------------------------------
  function renderSectionHtml(sec, sIdx, chId) {
    const tableId = `tbl-${chId}-${sIdx}`;
    let out = `<section class="content-section" id="sec-${chId}-${sIdx}">
      <h2>${escapeHtml(sec.heading)}</h2>`;

    if (sec.prose) {
      out += `<div class="prose">${sec.prose}</div>`;
    }

    if (sec.formulas && sec.formulas.length) {
      out += `<div class="formula-stack">` + sec.formulas.map(f => `
        <div class="formula-card">
          <div class="formula-label">${escapeHtml(f.label)}</div>
          <div class="formula-code">${escapeHtml(f.formula)}</div>
          ${f.note ? `<p class="formula-note">${escapeHtml(f.note)}</p>` : ""}
        </div>
      `).join("") + `</div>`;
    }

    if (sec.table) {
      out += `
        <div tabindex="0" role="region" aria-labelledby="${tableId}" class="table-wrapper">
          <table class="ref-table">
            <caption id="${tableId}">${escapeHtml(sec.table.caption)}</caption>
            <thead>
              <tr>${sec.table.headers.map(h => `<th scope="col">${escapeHtml(h)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${sec.table.rows.map(row => `
                <tr>${row.map((cell, ci) => ci === 0
                  ? `<th scope="row">${escapeHtml(cell)}</th>`
                  : `<td>${escapeHtml(cell)}</td>`
                ).join("")}</tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    if (sec.xrayExamples && sec.xrayExamples.length) {
      out += `<div class="xray-stack">` + sec.xrayExamples.map(ex => `
        <div class="xray-card">
          <div class="xray-row xray-wrong">
            <span class="xray-tag">JEBAKAN</span>
            <span lang="en">${escapeHtml(ex.wrong)}</span>
          </div>
          <div class="xray-row xray-right">
            <span class="xray-tag">BENAR</span>
            <span lang="en"><strong>${escapeHtml(ex.right)}</strong></span>
          </div>
          <div class="xray-meta">
            <div class="xray-breakdown">${escapeHtml(ex.breakdown)}</div>
            <div>${escapeHtml(ex.note)}</div>
          </div>
        </div>
      `).join("") + `</div>`;
    }

    if (sec.trapAlert) {
      out += `
        <div class="trap-alert">
          <span class="trap-title">Peringatan Jebakan Klasik ETS TOEFL</span>${escapeHtml(sec.trapAlert)}
        </div>
      `;
    }

    out += `</section>`;
    return out;
  }

  function renderChapterView(stage) {
    const chIdx = chapters.findIndex(c => c.id === state.currentChapterId);
    const ch = chapters[chIdx >= 0 ? chIdx : 0];
    if (!ch) return;

    const isDone = state.doneChapters.includes(ch.id);
    const prevCh = chIdx > 0 ? chapters[chIdx - 1] : null;
    const nextCh = chIdx < chapters.length - 1 ? chapters[chIdx + 1] : null;
    const letters = ["A", "B", "C", "D"];

    let drillsHtml = "";
    if (ch.drills && ch.drills.length) {
      drillsHtml = `
        <section class="content-section" id="drills-${ch.id}">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.9rem;">
            <h2 style="margin:0;border:0;padding:0;">Latihan Soal TOEFL ${escapeHtml(ch.number)} (${ch.drills.length} Soal)</h2>
            <button type="button" class="btn" id="reset-chapter-drills">Ulangi Latihan Bab Ini</button>
          </div>
          ${ch.drills.map((d, di) => {
            const key = `${ch.id}:${di}`;
            const picked = state.drillAnswers[key];
            const answered = picked !== undefined;
            return `
              <div class="drill-card">
                <p class="drill-q">${di + 1}. ${d.q}</p>
                <div class="drill-options">
                  ${d.options.map((opt, oi) => {
                    let cls = "";
                    if (answered) {
                      if (oi === d.answer) cls = "is-correct";
                      else if (oi === picked) cls = "is-wrong";
                    }
                    return `
                      <button type="button" class="drill-opt-btn ${cls}" data-dkey="${key}" data-oidx="${oi}" ${answered ? "disabled" : ""}>
                        <strong>(${letters[oi]})</strong>
                        <span>${escapeHtml(opt)}</span>
                      </button>
                    `;
                  }).join("")}
                </div>
                ${answered ? `
                  <div class="drill-feedback" style="border-inline-start-color:${picked === d.answer ? "var(--ok)" : "var(--err)"};">
                    <strong>${picked === d.answer ? "Jawaban Tepat!" : `Kurang Tepat — Jawaban Benar: (${letters[d.answer]})`}</strong><br>
                    ${escapeHtml(d.explanation)}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </section>
      `;
    }

    const savedNote = state.notes[ch.id] || "";

    stage.innerHTML = `
      <article class="reading-container">
        <header class="chapter-hero">
          <div class="chapter-meta-row">
            <span class="phase-badge">${escapeHtml(ch.phaseLabel.replace("·", "—"))}</span>
            <div style="display:flex;align-items:center;gap:0.5rem;">
              <span style="font-size:0.8rem;color:var(--ink-muted);">Estimasi belajar: ${ch.estMinutes} menit</span>
              <button type="button" class="btn ${isDone ? "btn-primary" : ""}" id="toggle-done-btn">
                ${isDone ? "✓ Selesai Dipelajari" : "Tandai Selesai"}
              </button>
            </div>
          </div>
          <h1 class="chapter-title">${escapeHtml(ch.number)}: ${escapeHtml(ch.title)}</h1>
          <p class="chapter-subtitle">${escapeHtml(ch.subtitle)}</p>
          <div class="flow-chain">
            <span class="flow-pill"><strong>Prasyarat Konsep:</strong> ${escapeHtml(ch.prereqText)}</span>
            <span class="flow-pill"><strong>Membuka Jalan ke:</strong> ${escapeHtml(ch.unlocksText)}</span>
          </div>
        </header>

        <section class="golden-box" aria-labelledby="golden-heading">
          <h2 id="golden-heading">Hukum Emas (Golden Rules) ${escapeHtml(ch.number)}</h2>
          <ol class="golden-list">
            ${ch.goldenRules.map(r => `<li>${escapeHtml(r)}</li>`).join("")}
          </ol>
        </section>

        <div id="chapter-widget-mount"></div>

        ${ch.sections.map((sec, sIdx) => renderSectionHtml(sec, sIdx, ch.id)).join("")}

        ${drillsHtml}

        <details class="study-disclosure" ${savedNote ? "open" : ""}>
          <summary>Catatan Belajar Pribadi untuk ${escapeHtml(ch.number)} (Tersimpan Otomatis)</summary>
          <div class="disclosure-body">
            <label for="chapter-note-input" style="display:block;font-size:0.84rem;margin-bottom:0.4rem;color:var(--ink-secondary);">
              Tulis rangkuman rumus atau kata jebakan yang ingin Anda ingat dari bab ini:
            </label>
            <textarea id="chapter-note-input" rows="4" style="inline-size:100%;padding:0.65rem;border:1px solid var(--border-strong);border-radius:6px;background:var(--bg-subtle);color:var(--ink-primary);font-family:inherit;font-size:0.9rem;" placeholder="Contoh: By + tahun lampau = Past Perfect (had V3)...">${escapeHtml(savedNote)}</textarea>
          </div>
        </details>

        <nav class="chapter-pager" aria-label="Navigasi antar bab sesuai alur belajar">
          <div>
            ${prevCh ? `<button type="button" class="btn" data-nav-ch="${prevCh.id}">Sebelumnya: ${escapeHtml(prevCh.number)}</button>` : `<span></span>`}
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${!isDone && nextCh ? `<button type="button" class="btn btn-primary" id="complete-and-next">Selesai & Lanjut ke ${escapeHtml(nextCh.number)}</button>` : ""}
            ${nextCh ? `<button type="button" class="btn" data-nav-ch="${nextCh.id}">Berikutnya: ${escapeHtml(nextCh.number)} — ${escapeHtml(nextCh.title.slice(0, 32))}...</button>` : `<button type="button" class="btn btn-primary" id="go-final-exam">Mulai Ujian Simulasi Diagnostik TOEFL</button>`}
          </div>
        </nav>
      </article>
    `;

    // Mount interactive chapter widget if present
    const widgetMount = document.getElementById("chapter-widget-mount");
    if (widgetMount && ch.widgetId && window.TOEFL_WIDGETS) {
      if (ch.widgetId === "xray-stripper") window.TOEFL_WIDGETS.renderXrayStripper(widgetMount);
      else if (ch.widgetId === "tenses-simulator") window.TOEFL_WIDGETS.renderTensesSimulator(widgetMount);
      else if (ch.widgetId === "clause-calculator") window.TOEFL_WIDGETS.renderClauseCalculator(widgetMount);
      else if (ch.widgetId === "conditional-transformer") window.TOEFL_WIDGETS.renderConditionalTransformer(widgetMount);
      else if (ch.widgetId === "error-radar") window.TOEFL_WIDGETS.renderErrorRadar(widgetMount);
    }

    // Handlers
    const doneBtn = document.getElementById("toggle-done-btn");
    if (doneBtn) {
      doneBtn.addEventListener("click", () => {
        if (state.doneChapters.includes(ch.id)) {
          state.doneChapters = state.doneChapters.filter(x => x !== ch.id);
        } else {
          state.doneChapters.push(ch.id);
        }
        saveDone();
        renderNavRails();
        renderChapterView(stage);
      });
    }

    const completeNextBtn = document.getElementById("complete-and-next");
    if (completeNextBtn && nextCh) {
      completeNextBtn.addEventListener("click", () => {
        if (!state.doneChapters.includes(ch.id)) {
          state.doneChapters.push(ch.id);
          saveDone();
        }
        switchToChapter(nextCh.id);
      });
    }

    const finalExamBtn = document.getElementById("go-final-exam");
    if (finalExamBtn) {
      finalExamBtn.addEventListener("click", () => {
        state.activeMode = "exam";
        syncModeTabs();
        renderMainStage();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    stage.querySelectorAll("[data-nav-ch]").forEach(b => {
      b.addEventListener("click", () => switchToChapter(b.dataset.navCh));
    });

    stage.querySelectorAll("[data-dkey]").forEach(b => {
      b.addEventListener("click", () => {
        state.drillAnswers[b.dataset.dkey] = Number(b.dataset.oidx);
        renderChapterView(stage);
      });
    });

    const resetDrillsBtn = document.getElementById("reset-chapter-drills");
    if (resetDrillsBtn) {
      resetDrillsBtn.addEventListener("click", () => {
        Object.keys(state.drillAnswers).forEach(k => {
          if (k.startsWith(ch.id + ":")) delete state.drillAnswers[k];
        });
        renderChapterView(stage);
      });
    }

    const noteInput = document.getElementById("chapter-note-input");
    if (noteInput) {
      noteInput.addEventListener("input", () => {
        state.notes[ch.id] = noteInput.value;
        saveNotes();
      });
    }
  }

  // -----------------------------------------------------------------------
  // MODE: LABORATORIUM 16 TENSES
  // -----------------------------------------------------------------------
  function renderTensesLabView(stage) {
    stage.innerHTML = `
      <div class="reading-container">
        <header class="chapter-hero">
          <span class="phase-badge">Pusat Komando Mesin Waktu Bahasa Inggris</span>
          <h1 class="chapter-title" style="margin-top:0.4rem;">Laboratorium Interaktif 16 Tenses (Aktif, Pasif & Sinyal Waktu)</h1>
          <p class="chapter-subtitle">
            Eksplorasi ke-16 tenses secara visual pada matriks 4 Waktu × 4 Aspek, bandingkan pasangan tense yang paling sering menjebak di TOEFL, atau lompat langsung ke pembahasan mendalam Bab 3 hingga Bab 6.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
            <button type="button" class="btn" data-jump="bab-3">Buka Bab 3 (Logika Matriks & Stative Verbs)</button>
            <button type="button" class="btn" data-jump="bab-4">Buka Bab 4 (Present 1–4)</button>
            <button type="button" class="btn" data-jump="bab-5">Buka Bab 5 (Past 5–8)</button>
            <button type="button" class="btn" data-jump="bab-6">Buka Bab 6 (Future 9–16 & Harmony)</button>
          </div>
        </header>

        <div id="full-tenses-lab-mount"></div>

        <section class="content-section">
          <h2>Tabel Ringkasan Cetak Biru 16 Tenses (Aktif vs Pasif)</h2>
          <div tabindex="0" role="region" aria-labelledby="all-16-tbl" class="table-wrapper">
            <table class="ref-table">
              <caption id="all-16-tbl">Referensi Cepat Rumus Aktif, Rumus Pasif & Sinyal Utama 16 Tenses TOEFL</caption>
              <thead>
                <tr>
                  <th scope="col"># & Nama Tense</th>
                  <th scope="col">Rumus Aktif</th>
                  <th scope="col">Rumus Pasif</th>
                  <th scope="col">Penanda Kunci TOEFL</th>
                </tr>
              </thead>
              <tbody>
                ${meta.tensesData.map(t => `
                  <tr>
                    <th scope="row">${t.num}. ${escapeHtml(t.name)}</th>
                    <td><code>${escapeHtml(t.activeFormula)}</code></td>
                    <td><code>${escapeHtml(t.passiveFormula)}</code></td>
                    <td>${escapeHtml(t.signals.slice(0, 4).join(", "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;

    const mount = document.getElementById("full-tenses-lab-mount");
    if (mount && window.TOEFL_WIDGETS) window.TOEFL_WIDGETS.renderTensesSimulator(mount);

    stage.querySelectorAll("[data-jump]").forEach(b => {
      b.addEventListener("click", () => switchToChapter(b.dataset.jump));
    });
  }

  // -----------------------------------------------------------------------
  // MODE: FLASHCARDS HAFALAN CEPAT
  // -----------------------------------------------------------------------
  function renderFlashcardsView(stage) {
    const allCards = [];
    chapters.forEach(ch => {
      (ch.flashcards || []).forEach(fc => {
        allCards.push({
          phaseId: ch.phaseId,
          chapterId: ch.id,
          chapterNum: ch.number,
          front: fc.front,
          back: fc.back
        });
      });
    });

    const filtered = state.flashcardPhase === "all"
      ? allCards
      : allCards.filter(c => c.phaseId === state.flashcardPhase);

    stage.innerHTML = `
      <div class="reading-container">
        <header class="chapter-hero">
          <span class="phase-badge">Active Recall Deck (${filtered.length} Kartu)</span>
          <h1 class="chapter-title" style="margin-top:0.4rem;">Flashcards Hafalan Cepat Aturan Grammar & Tenses</h1>
          <p class="chapter-subtitle">
            Uji ingatan aktif Anda sebelum membuka jawaban. Saring kartu berdasarkan fase alur belajar untuk mengulang konsep secara bertahap.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.75rem;">
            <button type="button" class="btn ${state.flashcardPhase === "all" ? "btn-primary" : ""}" data-fcphase="all">Semua Fase (${allCards.length})</button>
            ${meta.phases.map(p => `
              <button type="button" class="btn ${state.flashcardPhase === p.id ? "btn-primary" : ""}" data-fcphase="${p.id}">${escapeHtml(p.code)}</button>
            `).join("")}
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <button type="button" class="btn" id="fc-expand-all" aria-expanded="false">Buka Semua Jawaban</button>
            <button type="button" class="btn" id="fc-collapse-all">Tutup Semua Jawaban</button>
          </div>
        </header>

        <div class="flashcard-grid" id="fc-deck">
          ${filtered.map(card => `
            <div class="flashcard-item">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
                  <span class="phase-badge">${escapeHtml(card.chapterNum)}</span>
                  <button type="button" class="btn" style="padding:0.2rem 0.5rem;font-size:0.75rem;" data-jump-ch="${card.chapterId}">Buka Bab</button>
                </div>
                <div class="fc-front">${escapeHtml(card.front)}</div>
              </div>
              <details class="study-disclosure" style="margin:0;">
                <summary>Lihat Jawaban & Rumus</summary>
                <div class="disclosure-body fc-back">${escapeHtml(card.back)}</div>
              </details>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    stage.querySelectorAll("[data-fcphase]").forEach(b => {
      b.addEventListener("click", () => {
        state.flashcardPhase = b.dataset.fcphase;
        renderFlashcardsView(stage);
      });
    });

    stage.querySelectorAll("[data-jump-ch]").forEach(b => {
      b.addEventListener("click", () => switchToChapter(b.dataset.jumpCh));
    });

    const expBtn = document.getElementById("fc-expand-all");
    const colBtn = document.getElementById("fc-collapse-all");
    if (expBtn) {
      expBtn.addEventListener("click", () => {
        stage.querySelectorAll("#fc-deck details").forEach(d => { d.open = true; });
        expBtn.setAttribute("aria-expanded", "true");
      });
    }
    if (colBtn) {
      colBtn.addEventListener("click", () => {
        stage.querySelectorAll("#fc-deck details").forEach(d => { d.open = false; });
        if (expBtn) expBtn.setAttribute("aria-expanded", "false");
      });
    }
  }

  // -----------------------------------------------------------------------
  // MODE: SIMULASI TES TOEFL DIAGNOSTIK (25 SOAL + ESTIMASI SKOR)
  // -----------------------------------------------------------------------
  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderExamView(stage) {
    const letters = ["A", "B", "C", "D"];
    const answeredCount = Object.keys(state.examAnswers).length;
    let correctCount = 0;
    const missedByChapter = {};

    if (state.examSubmitted) {
      examQuestions.forEach((q, idx) => {
        if (state.examAnswers[idx] === q.answer) {
          correctCount++;
        } else {
          missedByChapter[q.chapterRef] = (missedByChapter[q.chapterRef] || 0) + 1;
        }
      });
    }

    // Approximate TOEFL ITP Structure scaled score (31-68) & projected total equivalent (310-677)
    const rawRatio = examQuestions.length ? correctCount / examQuestions.length : 0;
    const scaledSection = Math.round(31 + rawRatio * 37);
    const projectedTotal = Math.min(677, Math.round((scaledSection * 10)));

    stage.innerHTML = `
      <div class="reading-container">
        <header class="chapter-hero">
          <div class="chapter-meta-row">
            <span class="phase-badge">Ujian Simulasi Diagnostik ETS (25 Soal: 12 Structure + 13 Written Expression)</span>
            <div style="display:flex;align-items:center;gap:0.5rem;">
              <span id="exam-timer-readout" style="font-family:var(--font-mono);font-weight:800;font-size:1rem;padding:0.25rem 0.6rem;background:var(--bg-subtle);border:1px solid var(--border-strong);border-radius:6px;">
                ⏱ ${formatTimer(state.examTimerSec)}
              </span>
              <button type="button" class="btn" id="toggle-exam-timer">
                ${state.examTimerRunning ? "Jeda Timer" : "Mulai Timer 15 Menit"}
              </button>
            </div>
          </div>
          <h1 class="chapter-title">Simulasi Penuh Structure & Written Expression TOEFL</h1>
          <p class="chapter-subtitle">
            Kerjakan ke-25 soal di bawah ini untuk memetakan kesiapan Anda di seluruh 15 bab. Setelah dikumpulkan, sistem akan menghitung estimasi skor konversi Seksi 2 ETS dan mendiagnosis bab mana yang perlu Anda pelajari ulang.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">
            <span style="font-size:0.88rem;font-weight:700;">Terjawab: ${answeredCount} / ${examQuestions.length} Soal</span>
            <div style="display:flex;gap:0.5rem;">
              <button type="button" class="btn btn-primary" id="submit-exam-btn">${state.examSubmitted ? "Lihat Ulang Hasil" : "Kumpulkan & Analisis Skor"}</button>
              <button type="button" class="btn" id="reset-exam-btn">Reset Simulasi</button>
            </div>
          </div>
        </header>

        ${state.examSubmitted ? `
          <section class="sim-box" style="border-color:var(--ok);">
            <h2 style="margin:0 0 0.75rem;color:var(--ok);">Hasil Diagnosis & Estimasi Skor TOEFL Anda</h2>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:0.8rem;margin-bottom:1rem;">
              <div class="formula-card" style="margin:0;">
                <div class="formula-label">Skor Mentah (Raw Score)</div>
                <div style="font-size:1.55rem;font-weight:800;color:var(--ok);">${correctCount} / ${examQuestions.length} (${Math.round(rawRatio * 100)}%)</div>
              </div>
              <div class="formula-card" style="margin:0;">
                <div class="formula-label">Skor Konversi Structure (Skala 31–68)</div>
                <div style="font-size:1.55rem;font-weight:800;color:var(--accent);">${scaledSection} / 68</div>
              </div>
              <div class="formula-card" style="margin:0;">
                <div class="formula-label">Proyeksi Setara Total ITP</div>
                <div style="font-size:1.55rem;font-weight:800;">~${projectedTotal}</div>
                <div class="formula-note">Bila Listening & Reading setara</div>
              </div>
            </div>
            ${Object.keys(missedByChapter).length ? `
              <div>
                <strong style="display:block;margin-bottom:0.45rem;font-size:0.9rem;">Rekomendasi Bab Prioritas untuk Diulang Berdasarkan Kesalahan Anda:</strong>
                <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
                  ${Object.entries(missedByChapter).map(([cid, cnt]) => {
                    const chObj = chapters.find(x => x.id === cid);
                    return `<button type="button" class="btn" data-review-ch="${cid}" style="border-color:var(--err-border);background:var(--err-bg);color:var(--err);">
                      Pelajari Ulang ${chObj ? escapeHtml(chObj.number) : escapeHtml(cid)} (${cnt} salah)
                    </button>`;
                  }).join("")}
                </div>
              </div>
            ` : `<p style="margin:0;font-weight:700;color:var(--ok);">Luar biasa! Anda menjawab 100% benar tanpa celah di seluruh bab!</p>`}
          </section>
        ` : ""}

        ${examQuestions.map((q, qi) => {
          const picked = state.examAnswers[qi];
          return `
            <div class="drill-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;font-size:0.78rem;color:var(--ink-muted);">
                <span><strong>Soal #${q.num}</strong> — ${escapeHtml(q.type)}</span>
                ${state.examSubmitted ? `<button type="button" class="btn" style="padding:0.15rem 0.5rem;font-size:0.75rem;" data-review-ch="${q.chapterRef}">${escapeHtml(q.chapterLabel)}</button>` : ""}
              </div>
              <p class="drill-q">${q.q}</p>
              <div class="drill-options">
                ${q.options.map((opt, oi) => {
                  let cls = "";
                  if (state.examSubmitted) {
                    if (oi === q.answer) cls = "is-correct";
                    else if (oi === picked) cls = "is-wrong";
                  } else if (picked === oi) {
                    cls = "is-correct";
                  }
                  return `
                    <button type="button" class="drill-opt-btn ${cls}" data-eqidx="${qi}" data-eoidx="${oi}" ${state.examSubmitted ? "disabled" : ""}>
                      <strong>(${letters[oi]})</strong>
                      <span>${escapeHtml(opt)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
              ${state.examSubmitted ? `
                <div class="drill-feedback" style="border-inline-start-color:${picked === q.answer ? "var(--ok)" : "var(--err)"};">
                  <strong>${picked === q.answer ? "Benar!" : `Salah (Jawaban Anda: ${picked !== undefined ? letters[picked] : "Kosong"} | Kunci: ${letters[q.answer]})`}</strong> — <em>Rujukan: ${escapeHtml(q.chapterLabel)}</em><br>
                  ${escapeHtml(q.explanation)}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;

    stage.querySelectorAll("[data-eqidx]").forEach(b => {
      b.addEventListener("click", () => {
        state.examAnswers[Number(b.dataset.eqidx)] = Number(b.dataset.eoidx);
        renderExamView(stage);
      });
    });

    const submitBtn = document.getElementById("submit-exam-btn");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        state.examSubmitted = true;
        stopExamTimer();
        renderExamView(stage);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const resetBtn = document.getElementById("reset-exam-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.examAnswers = {};
        state.examSubmitted = false;
        stopExamTimer();
        state.examTimerSec = 15 * 60;
        renderExamView(stage);
      });
    }

    const timerBtn = document.getElementById("toggle-exam-timer");
    if (timerBtn) {
      timerBtn.addEventListener("click", () => {
        if (state.examTimerRunning) {
          stopExamTimer();
          renderExamView(stage);
        } else {
          state.examTimerRunning = true;
          state.examInterval = setInterval(() => {
            if (state.examTimerSec > 0) {
              state.examTimerSec--;
              const el = document.getElementById("exam-timer-readout");
              if (el) el.textContent = "⏱ " + formatTimer(state.examTimerSec);
            } else {
              stopExamTimer();
              state.examSubmitted = true;
              if (state.activeMode === "exam") renderExamView(stage);
            }
          }, 1000);
          renderExamView(stage);
        }
      });
    }

    stage.querySelectorAll("[data-review-ch]").forEach(b => {
      b.addEventListener("click", () => switchToChapter(b.dataset.reviewCh));
    });
  }

  function stopExamTimer() {
    state.examTimerRunning = false;
    if (state.examInterval) {
      clearInterval(state.examInterval);
      state.examInterval = null;
    }
  }

  // -----------------------------------------------------------------------
  // MODE: PETA ALUR BELAJAR (DEPENDENCY ROADMAP)
  // -----------------------------------------------------------------------
  function renderRoadmapView(stage) {
    stage.innerHTML = `
      <div class="reading-container">
        <header class="chapter-hero">
          <span class="phase-badge">Arsitektur Kurikulum Berbasis Ketergantungan Konsep</span>
          <h1 class="chapter-title" style="margin-top:0.4rem;">Peta Alur Belajar TOEFL dari Nol hingga Skor 630+</h1>
          <p class="chapter-subtitle">
            Setiap fase di bawah ini dirancang menjadi fondasi bagi fase sesudahnya. Ikuti urutannya dari Fase I hingga Fase VI agar tidak ada satu pun aturan grammar atau tenses yang terasa membingungkan.
          </p>
        </header>

        ${meta.phases.map((ph, pi) => `
          <section class="content-section">
            <h2>${escapeHtml(ph.code)} — ${escapeHtml(ph.title)}</h2>
            <p style="font-size:0.93rem;color:var(--ink-secondary);margin:0 0 1rem;">
              <strong>Alasan Urutan Belajar:</strong> ${escapeHtml(ph.rationale)}
            </p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0.75rem;">
              ${ph.chapters.map(cid => {
                const ch = chapters.find(c => c.id === cid);
                if (!ch) return "";
                const done = state.doneChapters.includes(ch.id);
                return `
                  <div class="formula-card" style="margin:0;border-inline-start-color:${done ? "var(--ok)" : "var(--accent)"};display:flex;flex-direction:column;justify-content:space-between;gap:0.6rem;">
                    <div>
                      <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;">
                        <span>${escapeHtml(ch.number)}</span>
                        <span style="color:${done ? "var(--ok)" : "var(--ink-muted)"};">${done ? "✓ Selesai" : `${ch.estMinutes} mnt`}</span>
                      </div>
                      <strong style="display:block;margin:0.25rem 0;font-size:0.93rem;">${escapeHtml(ch.title)}</strong>
                      <p class="formula-note">${escapeHtml(ch.subtitle.slice(0, 115))}...</p>
                    </div>
                    <button type="button" class="btn" data-road-ch="${ch.id}">Pelajari ${escapeHtml(ch.number)}</button>
                  </div>
                `;
              }).join("")}
            </div>
            ${pi < meta.phases.length - 1 ? `<div style="text-align:center;font-weight:800;color:var(--accent);margin-top:1rem;font-size:0.9rem;">↓ Membuka Fondasi untuk ${escapeHtml(meta.phases[pi + 1].code)} ↓</div>` : ""}
          </section>
        `).join("")}
      </div>
    `;

    stage.querySelectorAll("[data-road-ch]").forEach(b => {
      b.addEventListener("click", () => switchToChapter(b.dataset.roadCh));
    });
  }

  // -----------------------------------------------------------------------
  // MODE: INSTANT GLOBAL SEARCH
  // -----------------------------------------------------------------------
  function renderSearchView(stage) {
    const q = state.searchQuery.trim().toLowerCase();
    const hits = [];

    if (q.length >= 2) {
      chapters.forEach(ch => {
        if (ch.title.toLowerCase().includes(q) || ch.subtitle.toLowerCase().includes(q)) {
          hits.push({
            chapterId: ch.id,
            chapterNum: ch.number,
            chapterTitle: ch.title,
            sectionHeading: "Ringkasan Utama Bab",
            snippet: ch.subtitle
          });
        }
        ch.sections.forEach((sec, sIdx) => {
          const blob = [
            sec.heading,
            (sec.prose || "").replace(/<[^>]+>/g, " "),
            (sec.trapAlert || ""),
            ...(sec.formulas || []).map(f => `${f.label} ${f.formula} ${f.note}`),
            ...(sec.table ? [sec.table.caption, ...sec.table.rows.map(r => r.join(" "))] : [])
          ].join(" ");
          const pos = blob.toLowerCase().indexOf(q);
          if (pos !== -1) {
            const start = Math.max(0, pos - 55);
            const snippet = (start > 0 ? "..." : "") + blob.slice(start, pos + 150) + "...";
            hits.push({
              chapterId: ch.id,
              sectionId: `sec-${ch.id}-${sIdx}`,
              chapterNum: ch.number,
              chapterTitle: ch.title,
              sectionHeading: sec.heading,
              snippet
            });
          }
        });
      });
    }

    stage.innerHTML = `
      <div class="reading-container">
        <header class="chapter-hero">
          <span class="phase-badge">Pencarian Cepat Ensiklopedia TOEFL</span>
          <h1 class="chapter-title" style="margin-top:0.4rem;">Hasil Pencarian untuk "${escapeHtml(state.searchQuery)}" (${hits.length} ditemukan)</h1>
          <p class="chapter-subtitle">Klik salah satu hasil di bawah untuk melompat langsung ke bab dan subbab pembahasannya.</p>
        </header>
        ${hits.length ? hits.map(h => `
          <div class="drill-card">
            <div style="font-size:0.8rem;font-weight:700;color:var(--accent);margin-bottom:0.25rem;">
              ${escapeHtml(h.chapterNum)}: ${escapeHtml(h.chapterTitle)}
            </div>
            <h2 style="font-size:1.05rem;margin:0 0 0.45rem;">${escapeHtml(h.sectionHeading)}</h2>
            <p style="font-size:0.88rem;color:var(--ink-secondary);margin:0 0 0.75rem;">${escapeHtml(h.snippet)}</p>
            <button type="button" class="btn btn-primary" data-hit-ch="${h.chapterId}" data-hit-sec="${h.sectionId || ""}">Buka Materi Ini</button>
          </div>
        `).join("") : `
          <div class="content-section">
            <p style="margin:0;">Tidak ditemukan topik untuk kata kunci tersebut. Coba kata kunci seperti <code>subjunctive</code>, <code>past perfect</code>, <code>despite</code>, <code>inversi</code>, <code>that of</code>, <code>phenomena</code>, atau <code>stative</code>.</p>
          </div>
        `}
      </div>
    `;

    stage.querySelectorAll("[data-hit-ch]").forEach(b => {
      b.addEventListener("click", () => {
        const cid = b.dataset.hitCh;
        const secId = b.dataset.hitSec;
        switchToChapter(cid, !secId);
        if (secId) {
          setTimeout(() => {
            const target = document.getElementById(secId);
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 60);
        }
      });
    });
  }

  // -----------------------------------------------------------------------
  // MASTER PRINT / PDF BOOK COMPILER (ALL 16 CHAPTERS SEQUENTIALLY)
  // -----------------------------------------------------------------------
  function buildFullPrintBook() {
    const printRoot = document.getElementById("print-book-container");
    if (!printRoot || printRoot.dataset.built === "1") return;

    const letters = ["A", "B", "C", "D"];
    let html = `
      <div class="print-cover">
        <p style="font-weight:800;color:#1d4ed8;font-size:11pt;margin:0 0 8pt;">PANDUAN PERSIAPAN LENGKAP & ENSIKLOPEDIA STRUKTUR</p>
        <h1 style="font-size:26pt;line-height:1.18;margin:0 0 12pt;">TOEFL Grammar, 16 Tenses & Strategy Masterbook</h1>
        <p style="font-size:12.5pt;color:#334155;margin:0 0 20pt;">
          Disusun Secara Sistematis Mengikuti Alur Ketergantungan Konsep (Fase I – Fase VI): Dari Anatomi Kata & Kalimat Inti, Matriks Lengkap 16 Tenses, 18 Hukum Subject–Verb Agreement, Modals, Passive, Causative, Verbals, Klausa Majemuk, Reduced Clauses, Conditionals, Mandative Subjunctive, Parallelism, Comparisons, Inversion, 12 Jebakan Written Expression, hingga Strategi Listening, Reading & Ujian Simulasi ETS.
        </p>
        <hr style="border:0;border-top:1px solid #cbd5e1;margin:16pt 0;">
        <p style="font-size:10pt;color:#475569;"><strong>Cakupan Buku:</strong> 16 Bab Berurutan (Bab 0 – Bab 15) · Tabel Master 16 Tenses · 90+ Soal Latihan & Simulasi TOEFL Beserta Pembahasan Lengkap.</p>
      </div>

      <div class="print-toc">
        <h2 style="font-size:18pt;border-bottom:2px solid #1d4ed8;padding-bottom:6pt;">Daftar Isi Berdasarkan Alur Belajar (6 Fase)</h2>
        ${meta.phases.map(ph => `
          <div style="margin-bottom:10pt;">
            <strong style="color:#1d4ed8;font-size:10.5pt;">${escapeHtml(ph.code)} — ${escapeHtml(ph.title)}</strong>
            <p style="margin:2pt 0 4pt;font-size:9pt;color:#475569;">${escapeHtml(ph.rationale)}</p>
            <ul style="margin:0;padding-left:16pt;font-size:9.5pt;">
              ${ph.chapters.map(cid => {
                const ch = chapters.find(c => c.id === cid);
                return ch ? `<li><strong>${escapeHtml(ch.number)}:</strong> ${escapeHtml(ch.title)}</li>` : "";
              }).join("")}
            </ul>
          </div>
        `).join("")}
      </div>
    `;

    chapters.forEach(ch => {
      html += `
        <div class="print-chapter">
          <div class="chapter-hero">
            <div style="font-size:9pt;font-weight:700;color:#1d4ed8;">${escapeHtml(ch.phaseLabel)} | Prasyarat: ${escapeHtml(ch.prereqText)} -> Membuka: ${escapeHtml(ch.unlocksText)}</div>
            <h2 style="font-size:16pt;margin:4pt 0;">${escapeHtml(ch.number)}: ${escapeHtml(ch.title)}</h2>
            <p style="margin:0;font-size:9.5pt;color:#334155;">${escapeHtml(ch.subtitle)}</p>
          </div>
          <div class="golden-box">
            <strong>Hukum Emas ${escapeHtml(ch.number)}:</strong>
            <ol style="margin:4pt 0 0;padding-left:16pt;">
              ${ch.goldenRules.map(r => `<li>${escapeHtml(r)}</li>`).join("")}
            </ol>
          </div>
          ${ch.sections.map((sec, sIdx) => renderSectionHtml(sec, sIdx, "print-" + ch.id)).join("")}
          ${ch.drills && ch.drills.length ? `
            <div class="content-section">
              <h3>Latihan Soal & Pembahasan ${escapeHtml(ch.number)}</h3>
              ${ch.drills.map((d, di) => `
                <div class="print-drill-item" style="margin-bottom:8pt;padding-bottom:6pt;border-bottom:1px dashed #cbd5e1;">
                  <p style="margin:0 0 3pt;font-weight:700;">${di + 1}. ${d.q}</p>
                  <ul style="list-style:none;padding-left:8pt;margin:0 0 4pt;">
                    ${d.options.map((o, oi) => `<li>(${letters[oi]}) ${escapeHtml(o)}</li>`).join("")}
                  </ul>
                  <p style="margin:0;font-size:8.8pt;color:#047857;"><strong>Kunci: (${letters[d.answer]})</strong> — ${escapeHtml(d.explanation)}</p>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </div>
      `;
    });

    // Append 25-question Diagnostic Exam + Key
    html += `
      <div class="print-chapter">
        <div class="chapter-hero">
          <h2 style="font-size:16pt;margin:0 0 4pt;">Lampiran Ujian Simulasi Diagnostik TOEFL (25 Soal Standar ETS & Pembahasan)</h2>
        </div>
        ${examQuestions.map(q => `
          <div class="print-drill-item" style="margin-bottom:8pt;padding-bottom:6pt;border-bottom:1px solid #e2e8f0;">
            <p style="margin:0 0 3pt;font-weight:700;">#${q.num} [${escapeHtml(q.type)} — ${escapeHtml(q.chapterLabel)}]: ${q.q}</p>
            <ul style="list-style:none;padding-left:8pt;margin:0 0 3pt;">
              ${q.options.map((o, oi) => `<li>(${letters[oi]}) ${escapeHtml(o)}</li>`).join("")}
            </ul>
            <p style="margin:0;font-size:8.8pt;color:#1e3a8a;"><strong>Kunci: (${letters[q.answer]})</strong> — ${escapeHtml(q.explanation)}</p>
          </div>
        `).join("")}
      </div>
    `;

    printRoot.innerHTML = html;
    printRoot.dataset.built = "1";
  }

  // -----------------------------------------------------------------------
  // MAIN DISPATCHER & INITIALIZATION
  // -----------------------------------------------------------------------
  function renderMainStage() {
    const stage = document.getElementById("main-stage");
    if (!stage) return;

    if (state.activeMode === "book") renderChapterView(stage);
    else if (state.activeMode === "tenses") renderTensesLabView(stage);
    else if (state.activeMode === "flashcards") renderFlashcardsView(stage);
    else if (state.activeMode === "exam") renderExamView(stage);
    else if (state.activeMode === "roadmap") renderRoadmapView(stage);
    else if (state.activeMode === "search") renderSearchView(stage);
  }

  function init() {
    renderNavRails();
    syncModeTabs();
    renderMainStage();

    // Mode switching tabs
    document.querySelectorAll(".mode-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        state.activeMode = tab.dataset.mode;
        syncModeTabs();
        renderNavRails();
        renderMainStage();
        tab.scrollIntoView({ block: "nearest", inline: "nearest" });
      });
    });

    // Global Search
    const searchInput = document.getElementById("global-search-input");
    const searchForm = document.getElementById("global-search-form");
    if (searchForm && searchInput) {
      searchForm.addEventListener("submit", e => {
        e.preventDefault();
        if (!searchInput.value.trim()) return;
        state.searchQuery = searchInput.value;
        state.activeMode = "search";
        syncModeTabs();
        renderMainStage();
      });
      searchInput.addEventListener("input", () => {
        if (searchInput.value.trim().length >= 2) {
          state.searchQuery = searchInput.value;
          state.activeMode = "search";
          syncModeTabs();
          renderMainStage();
        } else if (searchInput.value.trim().length === 0 && state.activeMode === "search") {
          state.activeMode = "book";
          syncModeTabs();
          renderMainStage();
        }
      });
    }

    // Mobile drawer (<dialog>)
    const mobileBtn = document.getElementById("open-mobile-nav");
    const mobileDrawer = document.getElementById("mobile-nav-drawer");
    const closeMobileBtn = document.getElementById("close-mobile-nav");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => mobileDrawer.showModal());
    }
    if (closeMobileBtn && mobileDrawer) {
      closeMobileBtn.addEventListener("click", () => mobileDrawer.close());
    }

    // Settings & Theme Override Dialog (Modern Web Guidance dark-mode-toggle pattern)
    const settingsBtn = document.getElementById("open-settings-btn");
    const settingsDialog = document.getElementById("settings-dialog");
    if (settingsBtn && settingsDialog) {
      settingsBtn.addEventListener("click", () => {
        const currentScheme = localStorage.getItem("color-scheme") || "light dark";
        settingsDialog.querySelectorAll('input[name="theme-choice"]').forEach(r => {
          r.checked = r.value === currentScheme;
        });
        settingsDialog.showModal();
      });
      settingsDialog.querySelectorAll('input[name="theme-choice"]').forEach(r => {
        r.addEventListener("change", () => {
          const metaTag = document.querySelector('meta[name="color-scheme"]');
          if (r.value === "light dark") {
            localStorage.removeItem("color-scheme");
            if (metaTag) metaTag.content = "light dark";
          } else {
            localStorage.setItem("color-scheme", r.value);
            if (metaTag) metaTag.content = r.value;
          }
        });
      });
    }

    const resetProgressBtn = document.getElementById("reset-all-progress");
    if (resetProgressBtn) {
      resetProgressBtn.addEventListener("click", () => {
        state.doneChapters = [];
        state.drillAnswers = {};
        saveDone();
        renderNavRails();
        renderMainStage();
        if (settingsDialog && settingsDialog.open) settingsDialog.close();
      });
    }

    // Print / Export Full Book PDF
    const printBtn = document.getElementById("print-book-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        buildFullPrintBook();
        setTimeout(() => window.print(), 100);
      });
    }

    window.addEventListener("beforeprint", buildFullPrintBook);

    // Support direct ?print=1 mode for automated headless PDF generation
    if (window.location.search.includes("print=1")) {
      buildFullPrintBook();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
