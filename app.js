// MA Learning Hub — v3.2 Tools, Timed Tests & Margin Notes Patch
let maTimerSec = 0;
let maTimerHandle = null;
let maToolTab = "formulas";

function maNotesStorageKey() {
  const p = typeof profile === "function" ? profile() : null;
  return "ma_notes_" + (p && p.id ? p.id : "default");
}

function maLoadNotes() {
  try {
    return JSON.parse(localStorage.getItem(maNotesStorageKey()) || "{}");
  } catch {
    return {};
  }
}

function maSaveNote(lessonId, text) {
  if (!lessonId) return;
  const notes = maLoadNotes();
  notes[lessonId] = text;
  try {
    localStorage.setItem(maNotesStorageKey(), JSON.stringify(notes));
  } catch {}
}

function maCalcTitrationPh(acidMl, acidM, baseMl, baseM) {
  const aV = Math.max(0, Number(acidMl) || 0) / 1000;
  const bV = Math.max(0, Number(baseMl) || 0) / 1000;
  const totalV = aV + bV;
  if (totalV <= 0) return "Enter acid and alkali volumes.";
  const molesDiff = aV * (Number(acidM) || 0) - bV * (Number(baseM) || 0);
  if (Math.abs(molesDiff) < 1e-7) return "Equivalence point: pH 7.00 (Neutral)";
  if (molesDiff > 0) {
    const pH = Math.max(0, Math.min(14, -Math.log10(molesDiff / totalV)));
    return `Excess acid: pH ${pH.toFixed(2)}`;
  }
  const pOH = -Math.log10(Math.abs(molesDiff) / totalV);
  const pH = Math.max(0, Math.min(14, 14 - pOH));
  return `Excess alkali: pH ${pH.toFixed(2)}`;
}

function maFormatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

const _maPrevRenderQuiz = typeof renderQuiz === "function" ? renderQuiz : null;
if (_maPrevRenderQuiz) {
  renderQuiz = function () {
    const p = profile();
    const subs = filtered();
    const sub = subs.find((s) => s.id === state.selectedSubjectId) || subs[0] || catalog()[0];
    const allQuestions = sub && Array.isArray(sub.questions) ? sub.questions : [];
    const yrFilter = state._paperYear || "all";
    const tpFilter = state._paperTopic || "all";

    const years = [...new Set(allQuestions.map((q) => q.year).filter(Boolean))];
    const topics = [...new Set(allQuestions.map((q) => q.topicTag).filter(Boolean))];
    const filteredQs = allQuestions.filter(
      (q) => (yrFilter === "all" || String(q.year) === yrFilter) && (tpFilter === "all" || String(q.topicTag) === tpFilter)
    );

    const timerBar = `
      <section class="card">
        <div class="btn-row">
          <button class="btn secondary" id="maTimer10" type="button">10m Test</button>
          <button class="btn secondary" id="maTimer20" type="button">20m Test</button>
          <button class="btn secondary" id="maTimerStop" type="button">Stop</button>
          <span id="maClock" class="role-badge">${maFormatClock(maTimerSec)}</span>
        </div>
        <div class="btn-row" style="margin-top:8px;">
          <select id="maYearFilter" style="width:auto;">
            <option value="all">All Years</option>
            ${years.map((y) => `<option value="${esc(y)}" ${yrFilter === String(y) ? "selected" : ""}>${esc(y)}</option>`).join("")}
          </select>
          <select id="maTopicFilter" style="width:auto;">
            <option value="all">All Topics</option>
            ${topics.map((t) => `<option value="${esc(t)}" ${tpFilter === String(t) ? "selected" : ""}>${esc(t)}</option>`).join("")}
          </select>
          <span class="muted">${filteredQs.length} / ${allQuestions.length} questions</span>
        </div>
      </section>
    `;

    const qCards = filteredQs.length
      ? filteredQs
          .map((q, idx) => {
            const att = p.attempts[q.id];
            const meta = [q.year, q.topicTag].filter(Boolean).join(" · ");
            const body =
              q.type === "mcq"
                ? (q.options || [])
                    .map(
                      (opt, oIdx) =>
                        `<button class="option-btn ${att && att.answer === oIdx ? "selected" : ""}" data-mcq="${esc(q.id)}" data-opt="${oIdx}" type="button">${String.fromCharCode(65 + oIdx)}. ${esc(opt)}</button>`
                    )
                    .join("")
                : `<div class="field"><input id="s-${esc(q.id)}" value="${esc(typeof att?.answer === "string" ? att.answer : "")}" placeholder="Draft answer..." /><button class="btn secondary" data-sh="${esc(q.id)}" type="button">Check</button></div>`;
            const fb = att
              ? `<div class="feedback"><strong>${att.correct ? "Draft Match" : "Mark Scheme"}:</strong> ${esc(q.markScheme || "")}</div>`
              : "";
            return `<article class="card"><p class="eyebrow">${esc(sub ? sub.title : "Quiz")} · Q${idx + 1}${meta ? " · " + esc(meta) : ""}</p><h3>${esc(q.prompt)}</h3>${body}${fb}</article>`;
          })
          .join("")
      : `<section class="card"><p class="muted">No questions match this year/topic filter.</p></section>`;

    const formulas = Array.isArray(sub?.formulas) && sub.formulas.length
      ? `<ul>${sub.formulas.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`
      : `<p class="muted">No formulas in this pack yet—add a "formulas" array to your JSON pack.</p>`;

    const clues = Array.isArray(sub?.crossword) ? sub.crossword : [];
    const crosswordHtml = clues.length
      ? `${clues
          .map(
            (c, i) =>
              `<div class="field"><label>${i + 1}. ${esc(c.clue)}</label><input data-cw-ans="${esc(String(c.answer || "").toUpperCase())}" placeholder="Type answer..." /></div>`
          )
          .join("")}<button class="btn secondary" id="maCheckCw" type="button">Check Crossword</button><p id="maCwOut" class="muted"></p>`
      : `<p class="muted">No crossword clues in this pack yet.</p>`;

    const labHtml = `
      <p class="muted">Acid–alkali titration simulator (strong monoprotic acid + strong base).</p>
      <div class="btn-row">
        <div class="field" style="width:92px;margin:0;"><label>Acid mL</label><input id="maAcidMl" type="number" value="25" /></div>
        <div class="field" style="width:92px;margin:0;"><label>Acid M</label><input id="maAcidM" type="number" step="0.05" value="0.1" /></div>
        <div class="field" style="width:92px;margin:0;"><label>Base mL</label><input id="maBaseMl" type="number" value="25" /></div>
        <div class="field" style="width:92px;margin:0;"><label>Base M</label><input id="maBaseM" type="number" step="0.05" value="0.1" /></div>
      </div>
      <div class="btn-row" style="margin-top:8px;"><button class="btn" id="maRunLab" type="button">Calculate pH</button></div>
      <div id="maLabOut" class="feedback">Ready to titrate.</div>
    `;

    const toolsCard = `
      <section class="card">
        <h3>Revision &amp; Lab Tools</h3>
        <div class="chip-row" style="margin-bottom:10px;">
          ${[
            ["formulas", "Formulas"],
            ["crossword", "Crossword"],
            ["lab", "Titration Lab"]
          ]
            .map(([id, label]) => `<button class="chip ${maToolTab === id ? "active" : ""}" data-ma-tool="${id}" type="button">${label}</button>`)
            .join("")}
        </div>
        ${maToolTab === "formulas" ? formulas : maToolTab === "crossword" ? crosswordHtml : labHtml}
      </section>
    `;

    return `
      <section class="card">
        <div class="chip-row" style="margin-bottom:8px;">${stageChips()}</div>
        <div class="btn-row"><button class="btn" id="scoreQ" type="button">Record Grade</button><span id="qBanner" class="muted"></span></div>
      </section>
      ${timerBar}
      <div class="question-stack">${qCards}</div>
      ${toolsCard}
    `;
  };
}

const _maPrevBind = typeof bind === "function" ? bind : null;
if (_maPrevBind) {
  bind = function () {
    _maPrevBind();

    const startTimer = (seconds) => {
      clearInterval(maTimerHandle);
      maTimerSec = seconds;
      maTimerHandle = setInterval(() => {
        maTimerSec = Math.max(0, maTimerSec - 1);
        const clock = document.getElementById("maClock");
        if (clock) clock.textContent = maFormatClock(maTimerSec);
        if (maTimerSec === 0) {
          clearInterval(maTimerHandle);
          document.getElementById("scoreQ")?.click();
        }
      }, 1000);
    };

    const t10 = document.getElementById("maTimer10");
    if (t10) t10.onclick = () => startTimer(600);
    const t20 = document.getElementById("maTimer20");
    if (t20) t20.onclick = () => startTimer(1200);
    const tStop = document.getElementById("maTimerStop");
    if (tStop) {
      tStop.onclick = () => {
        clearInterval(maTimerHandle);
        maTimerSec = 0;
        const clock = document.getElementById("maClock");
        if (clock) clock.textContent = "0:00";
      };
    }

    const yrSel = document.getElementById("maYearFilter");
    if (yrSel) yrSel.onchange = (e) => { state._paperYear = e.target.value; render(); };
    const tpSel = document.getElementById("maTopicFilter");
    if (tpSel) tpSel.onchange = (e) => { state._paperTopic = e.target.value; render(); };

    document.querySelectorAll("[data-ma-tool]").forEach((btn) => {
      btn.onclick = () => {
        maToolTab = btn.dataset.maTool;
        render();
      };
    });

    const cwBtn = document.getElementById("maCheckCw");
    if (cwBtn) {
      cwBtn.onclick = () => {
        const inputs = [...document.querySelectorAll("[data-cw-ans]")];
        const hits = inputs.filter((inp) => inp.value.trim().toUpperCase() === inp.dataset.cwAns).length;
        const out = document.getElementById("maCwOut");
        if (out) out.textContent = `${hits}/${inputs.length} clues matched.`;
      };
    }

    const labBtn = document.getElementById("maRunLab");
    if (labBtn) {
      labBtn.onclick = () => {
        const out = document.getElementById("maLabOut");
        if (!out) return;
        out.textContent = maCalcTitrationPh(
          document.getElementById("maAcidMl")?.value,
          document.getElementById("maAcidM")?.value,
          document.getElementById("maBaseMl")?.value,
          document.getElementById("maBaseM")?.value
        );
      };
    }

    const view = document.getElementById("viewContainer");
    const sub = filtered().find((s) => s.id === state.selectedSubjectId) || filtered()[0] || catalog()[0];
    const les = (sub?.lessons || []).find((l) => l.id === state.activeLessonId) || (sub?.lessons || [])[0];
    if (view && les && state.activeTab === "learn" && !document.getElementById("maLessonNotes")) {
      const card = document.createElement("section");
      card.className = "card";
      card.innerHTML = `<h3>My Notes — ${esc(les.title)}</h3><textarea id="maLessonNotes" rows="3" placeholder="Write margin notes, definitions, or exam traps...">${esc(maLoadNotes()[les.id] || "")}</textarea>`;
      view.appendChild(card);
      document.getElementById("maLessonNotes").oninput = (e) => maSaveNote(les.id, e.target.value);
    }
  };
  if (typeof render === "function") render();
}
