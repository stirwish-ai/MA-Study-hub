window.MA_STUDIO = (() => {
  const FORMULAS = {
    "math-ol": ["x = (-b ± √(b²-4ac))/2a", "Area = πr²", "SOH CAH TOA"],
    "math-al": ["sin²θ + cos²θ = 1", "d/dx(xⁿ) = nxⁿ⁻¹", "∫xⁿdx = xⁿ⁺¹/(n+1)+c"],
    "phys-ol": ["v = u + at", "F = ma", "V = IR"],
    "chem-ol": ["n = m/Mr", "c = n/V", "Acid+Base → Salt+Water"],
    "bio-ol": ["Mag = Image/Actual", "6CO₂+6H₂O → C₆H₁₂O₆+6O₂"]
  };
  const notes = (s, L) => (s.syllabus || []).length
    ? s.syllabus.map((u) => ({ h:`Ch ${u.unit}: ${u.name}`, b:`Review ${u.name} and ${((u.papers || ["P1"]).join(", "))} mark schemes.` }))
    : [{ h:L[s.id] || s.id, b:"Core concepts & revision notes." }];
  const cw = (s, L) => {
    const ws = [...new Set((s.syllabus || []).flatMap((u) => String(u.name || "").split(/[^A-Za-z]+/)).map((w) => w.toUpperCase()).filter((w) => w.length >= 4 && w.length <= 9))].slice(0, 4);
    return (ws.length ? ws : [(L[s.id] || "STUDY").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 6)]).map((w, i) => ({ id:`cw-${i}`, clue:`Across ${i + 1} (${w.length}): Term from ${s.syllabus?.[i]?.name || s.id}`, ans:w }));
  };
  function renderTool({ tool, subject, questions, answers, labels, state }) {
    if (tool === "textbook") return notes(subject, labels).map((n) => `<article class="q-card"><strong>${n.h}</strong><p class="meta">${n.b}</p></article>`).join("");
    if (tool === "formulas") {
      const list = FORMULAS[subject.id] || (subject.syllabus || []).map((u) => `${u.unit}. ${u.name}`);
      return `<article class="q-card"><strong>Summary</strong><p class="meta">${(subject.syllabus || []).slice(0, 5).map((u) => u.name).join(" · ") || "Active chapters"}</p></article>` + list.map((f) => `<article class="q-card"><code>${f}</code></article>`).join("");
    }
    if (tool === "crossword") return cw(subject, labels).map((c) => {
      const r = answers[c.id];
      return `<article class="q-card"><div>${c.clue}</div><div class="row" style="margin-top:.45rem"><input type="text" data-cw="${c.id}" value="${r?.value || ""}" placeholder="Word..." /><button type="button" class="btn silver" data-cw-check="${c.id}" data-cw-ans="${c.ans}">Check</button></div>${r ? `<div class="fb ${r.ok ? "ok" : "bad"}">${r.ok ? "Solved!" : `Ans: ${c.ans}`}</div>` : ""}</article>`;
    }).join("");
    if (tool === "lab") {
      const t = state.labTemp ?? 25, c = state.labConc ?? 1, rate = (c * Math.pow(1.4, (t - 20) / 10)).toFixed(2);
      return `<article class="q-card"><strong>Rate Lab</strong><label class="meta">Temp: <b>${t}°C</b></label><input id="lab-temp" type="range" min="0" max="90" value="${t}" /><label class="meta">Conc: <b>${c}</b></label><input id="lab-conc" type="range" min="0.2" max="3" step="0.2" value="${c}" /><div class="fb ok">Rate: ${rate}</div><div class="meta">${t > 55 ? "Enzymes denatured." : "Active."}</div></article>`;
    }
    const list = tool === "quiz" ? questions.slice(0, 10) : questions;
    if (!list.length) return `<p class="muted">No questions match.</p>`;
    return list.map((q) => {
      const r = answers[q.id];
      const tag = q.draft ? " · Practice bank" : "";
      const ctrl = q.type === "mcq"
        ? `<div class="row" style="margin-top:.45rem">${(q.options || []).map((o, i) => `<button type="button" class="opt-btn" data-qid="${q.id}" data-idx="${i}">${o}</button>`).join("")}</div>`
        : `<div class="row" style="margin-top:.45rem"><input type="text" data-short="${q.id}" value="${r?.value || ""}" placeholder="Answer..." /><button type="button" class="btn silver" data-check="${q.id}">Check</button></div>`;
      return `<article class="q-card"><div class="meta">${q.year || ""} ${q.paper || ""} · ${q.topicTag || "Practice"}${tag}</div><div>${q.prompt}</div>${ctrl}${r ? `<div class="fb ${r.ok ? "ok" : "bad"}">${r.ok ? "Nice!" : "Review:"} ${q.markScheme || ""}</div>` : ""}</article>`;
    }).join("");
  }
  function bindStage(el, { questions, answers, onGrade, state, onStateChange, rerender }) {
    el.onclick = (e) => {
      const o = e.target.closest("[data-qid]"), c = e.target.closest("[data-check]"), cw = e.target.closest("[data-cw-check]");
      if (o) { const q = questions.find((x) => x.id === o.dataset.qid); if (q) { onGrade(q, o.dataset.idx); rerender(); } }
      else if (c) { const q = questions.find((x) => x.id === c.dataset.check), i = el.querySelector(`[data-short="${c.dataset.check}"]`); if (q && i) { onGrade(q, i.value); rerender(); } }
      else if (cw) { const v = String(el.querySelector(`[data-cw="${cw.dataset.cwCheck}"]`)?.value || "").trim().toUpperCase(); answers[cw.dataset.cwCheck] = { ok: v === cw.dataset.cwAns, value: v }; onStateChange(); rerender(); }
    };
    el.oninput = (e) => { if (e.target.id === "lab-temp") state.labTemp = +e.target.value; if (e.target.id === "lab-conc") state.labConc = +e.target.value; onStateChange(); rerender(); };
  }
  return { renderTool, bindStage };
})();
