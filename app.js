const STORAGE_KEY = "ma_learning_hub_v3";
const esc = (s = "") => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const makeProfile = (name, stage = "OL") => ({ id: "p-" + Date.now(), name: name.trim() || "Learner", stage, completedLessons: [], attempts: {}, quizHistory: [], studySeconds: 0 });
const baseState = {
  role: "Student", activeTab: "learn", activeProfileId: "p0", selectedStage: "all", selectedSubjectId: "bio-ol",
  activeLessonId: null, lessonMode: "guided", cardIndex: 0, searchQuery: "", theme: "dark", speechRate: 0.95,
  customSubjects: [], assignments: [{ id: "a1", title: "Acids & Alkalis Check", subject: "0620/5070", due: "Friday" }],
  parentNotes: "25 min daily study + voice recap.",
  profiles: [{ id: "p0", name: "Main Learner", stage: "OL", completedLessons: [], attempts: {}, quizHistory: [], studySeconds: 0 }]
};
let state = (() => {
  try {
    const m = { ...structuredClone(baseState), ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
    if (!m.profiles?.length) m.profiles = structuredClone(baseState.profiles);
    if (!m.profiles.some((p) => p.id === m.activeProfileId)) m.activeProfileId = m.profiles[0].id;
    m.customSubjects = Array.isArray(m.customSubjects) ? m.customSubjects : [];
    return m;
  } catch { return structuredClone(baseState); }
})();
let paused = false;
const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} };
const profile = () => state.profiles.find((p) => p.id === state.activeProfileId) || state.profiles[0];
const catalog = () => {
  const map = new Map();
  for (const s of SYLLABUS_DATA?.subjects || []) map.set(s.id, { ...s, lessons: [...(s.lessons || [])], questions: [...(s.questions || [])] });
  for (const c of state.customSubjects) {
    if (map.has(c.id)) { map.get(c.id).lessons.push(...(c.lessons || [])); map.get(c.id).questions.push(...(c.questions || [])); }
    else map.set(c.id, { ...c, lessons: [...(c.lessons || [])], questions: [...(c.questions || [])] });
  }
  return [...map.values()];
};
const filtered = () => {
  const q = state.searchQuery.trim().toLowerCase();
  return catalog().filter((s) => (state.selectedStage === "all" || s.stage === state.selectedStage) && (!q || `${s.title} ${s.code} ${s.book}`.toLowerCase().includes(q)));
};
const allQ = () => catalog().flatMap((s) => (s.questions || []).map((q) => ({ ...q, subjectTitle: s.title })));
const stopVoice = () => { if ("speechSynthesis" in window) { speechSynthesis.cancel(); paused = false; } };
const band = (p) => p >= 90 ? "A*" : p >= 80 ? "A" : p >= 70 ? "B" : p >= 60 ? "C" : "Revise";
const videoBox = (l) => !l.videoUrl ? `<div class="feedback muted">No video linked yet.</div>` : !navigator.onLine ? `<div class="feedback muted">Offline: <a href="${esc(l.videoUrl)}" target="_blank" rel="noopener">open when online</a>.</div>` : (l.videoUrl.match(/(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{6,})/) ? `<div class="video-wrap"><iframe src="https://www.youtube.com/embed/${esc(RegExp.$1)}" allowfullscreen loading="lazy"></iframe></div>` : `<video controls preload="metadata" src="${esc(l.videoUrl)}" style="width:100%;border-radius:12px;"></video>`);
const stageChips = () => (SYLLABUS_DATA?.stages || []).map((t) => `<button class="chip ${state.selectedStage === t.id ? "active" : ""}" data-stage="${esc(t.id)}" type="button">${esc(t.label)}</button>`).join("");

function renderLearn() {
  const p = profile(), subs = filtered(), sub = subs.find((s) => s.id === state.selectedSubjectId) || subs[0] || null;
  const lessons = sub?.lessons || [], les = lessons.find((l) => l.id === state.activeLessonId) || lessons[0] || null;
  const totalL = catalog().reduce((n, s) => n + (s.lessons || []).length, 0);
  const rightQ = Object.values(p.attempts).filter((a) => a.correct).length, qCount = allQ().length;
  const cards = les?.keyPoints?.length ? les.keyPoints : [les?.summary || ""];
  const modeHtml = !les ? "" : state.lessonMode === "voice"
    ? `<div class="btn-row"><button class="btn" id="playV" type="button">Play</button><button class="btn secondary" id="pauseV" type="button">${paused ? "Resume" : "Pause"}</button><button class="btn secondary" id="stopV" type="button">Stop</button><select id="rateV" style="width:auto;"><option value="0.8">0.8x</option><option value="0.95" selected>0.95x</option><option value="1.15">1.15x</option></select></div><div class="feedback">${esc(les.summary)}</div>`
    : state.lessonMode === "cards"
      ? `<div class="feedback">Card ${(state.cardIndex % cards.length) + 1}/${cards.length}: <strong>${esc(cards[state.cardIndex % cards.length])}</strong></div><div class="btn-row" style="margin-top:8px;"><button class="btn secondary" id="prevC" type="button">Prev</button><button class="btn" id="nextC" type="button">Next</button></div>`
      : state.lessonMode === "practice"
        ? `<button class="btn" id="goQuiz" type="button">Open Topic Quiz</button>`
        : `<p>${esc(les.summary)}</p><ul>${cards.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>${videoBox(les)}`;

  return `
    <section class="card"><div class="kpi-grid">
      <div class="kpi"><div class="kpi-val">${totalL ? Math.round(p.completedLessons.length / totalL * 100) : 0}%</div><div class="kpi-lbl">Covered</div></div>
      <div class="kpi"><div class="kpi-val">${qCount ? Math.round(rightQ / qCount * 100) : 0}%</div><div class="kpi-lbl">Mastery</div></div>
      <div class="kpi"><div class="kpi-val">${Math.floor(p.studySeconds / 60)}m</div><div class="kpi-lbl">Study Time</div></div>
      <div class="kpi"><div class="kpi-val">${catalog().length}</div><div class="kpi-lbl">Subjects</div></div>
    </div></section>
    <section class="card">
      <div class="field"><input id="qIn" value="${esc(state.searchQuery)}" placeholder="Search subject, code, book..." /></div>
      <div class="chip-row" style="margin-bottom:8px;">${stageChips()}</div>
      <div class="chip-row" style="margin-bottom:10px;">${subs.map((s) => `<button class="chip ${sub && s.id === sub.id ? "active" : ""}" data-sub="${esc(s.id)}" type="button">[${esc(s.stage)}] ${esc(s.title)}</button>`).join("")}</div>
      <div class="lesson-list">${lessons.map((l) => `<div class="lesson-item"><div><strong>${esc(l.title)}</strong><div class="muted">${esc(l.summary)}</div></div><div><span class="${p.completedLessons.includes(l.id) ? "status-ok" : "status-warn"}">${p.completedLessons.includes(l.id) ? "Done" : "Open"}</span> <button class="ghost-btn" data-les="${esc(l.id)}" type="button">Study</button></div></div>`).join("") || `<p class="muted">No lessons.</p>`}</div>
    </section>
    ${les ? `<section class="card"><p class="eyebrow">${esc(sub.stage)} · ${esc(sub.code || "")}</p><h2>${esc(les.title)}</h2><div class="chip-row" style="margin-bottom:10px;">${[["guided","Guided"],["voice","Voice"],["cards","Cards"],["practice","Quiz"]].map(([m,t]) => `<button class="chip ${state.lessonMode===m?"active":""}" data-mode="${m}" type="button">${t}</button>`).join("")}</div>${modeHtml}<div class="btn-row" style="margin-top:10px;"><button class="btn" id="doneLes" data-id="${esc(les.id)}" type="button">Mark Complete</button></div></section>` : ""}`;
}

function renderQuiz() {
  const p = profile(), subs = filtered(), sub = subs.find((s) => s.id === state.selectedSubjectId) || subs[0] || catalog()[0];
  const qs = sub?.questions || [];
  return `
    <section class="card"><div class="chip-row" style="margin-bottom:8px;">${stageChips()}</div><div class="btn-row"><button class="btn" id="scoreQ" type="button">Record Grade</button><span id="qBanner" class="muted"></span></div></section>
    <div class="question-stack">${qs.map((q, i) => {
      const a = p.attempts[q.id];
      const body = q.type === "mcq" ? (q.options || []).map((o, idx) => `<button class="option-btn ${a?.answer === idx ? "selected" : ""}" data-mcq="${esc(q.id)}" data-opt="${idx}" type="button">${String.fromCharCode(65 + idx)}. ${esc(o)}</button>`).join("")
        : `<div class="field"><input id="s-${esc(q.id)}" value="${esc(typeof a?.answer === "string" ? a.answer : "")}" placeholder="Draft answer..." /><button class="btn secondary" data-sh="${esc(q.id)}" type="button">Check</button></div>`;
      return `<article class="card"><p class="eyebrow">${esc(sub.title)} · Q${i + 1}</p><h3>${esc(q.prompt)}</h3>${body}${a ? `<div class="feedback"><strong>${a.correct ? "Draft Match" : "Mark Scheme"}:</strong> ${esc(q.markScheme || "")}</div>` : ""}</article>`;
    }).join("") || `<section class="card"><p class="muted">No questions.</p></section>`}</div>`;
}

function renderReports() {
  const p = profile();
  return `
    <section class="card"><h2>${esc(p.name)} — ${esc(state.role)}</h2><p class="muted">${esc(state.parentNotes)}</p>
      <div class="question-stack">${catalog().map((s) => {
        const ls = s.lessons || [], d = ls.filter((l) => p.completedLessons.includes(l.id)).length, pct = ls.length ? Math.round(d / ls.length * 100) : 0;
        return `<div><div style="display:flex;justify-content:space-between;font-size:13px;"><strong>[${esc(s.stage)}] ${esc(s.title)}</strong><span>${d}/${ls.length} (${pct}%)</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div>`;
      }).join("")}</div>
    </section>
    <section class="card"><h3>Recent Grades</h3><div class="lesson-list">${p.quizHistory.slice(0, 6).map((h) => `<div class="lesson-item"><div><strong>${esc(h.subject)}</strong><div class="muted">${esc(h.date)}</div></div><span class="status-ok">${h.pct}% (${esc(h.band)})</span></div>`).join("") || `<p class="muted">None yet.</p>`}</div></section>
    <section class="card"><h3>Assignments</h3><div class="lesson-list">${state.assignments.map((a) => `<div class="lesson-item"><div><strong>${esc(a.title)}</strong><div class="muted">${esc(a.subject)} · ${esc(a.due)}</div></div></div>`).join("")}</div></section>`;
}

function renderStudio() {
  return `
    <section class="card"><h2>Roles &amp; Profiles</h2>
      <div class="chip-row" style="margin-bottom:8px;">${["Student","Teacher","Parent"].map((r) => `<button class="chip ${state.role===r?"active":""}" data-role="${r}" type="button">${r}</button>`).join("")}</div>
      <div class="chip-row" style="margin-bottom:8px;">${state.profiles.map((p) => `<button class="chip ${p.id===state.activeProfileId?"active":""}" data-prof="${esc(p.id)}" type="button">${esc(p.name)} (${esc(p.stage)})</button>`).join("")}</div>
      <div class="btn-row"><input id="pName" placeholder="Sibling name..." style="max-width:200px;" /><select id="pStage" style="width:auto;"><option>EY</option><option>PRI</option><option selected>OL</option><option>AL</option></select><button class="btn secondary" id="addP" type="button">Add</button></div>
    </section>
    <section class="card"><h3>Add Lesson / Video</h3>
      <div class="field"><select id="nStage"><option value="EY">Nursery</option><option value="PRI">Primary</option><option value="OL" selected>O-Level</option><option value="AL">A-Level</option></select></div>
      <div class="field"><input id="nSub" value="Physics" /></div>
      <div class="field"><input id="nTitle" placeholder="Lesson title..." /></div>
      <div class="field"><textarea id="nSum" rows="2" placeholder="Summary..."></textarea></div>
      <div class="field"><input id="nVid" placeholder="YouTube or MP4 URL..." /></div>
      <button class="btn" id="addLes" type="button">Save Lesson</button>
    </section>
    <section class="card"><h3>JSON Pack Import / Export</h3>
      <div class="field"><textarea id="jBox" rows="3" placeholder='{"subjects":[...]}'></textarea></div>
      <div class="btn-row"><button class="btn secondary" id="impJ" type="button">Import</button><button class="btn secondary" id="expJ" type="button">Copy Backup</button><button class="btn secondary" id="rstApp" type="button">Reset</button></div>
      <p id="sMsg" class="muted"></p>
    </section>`;
}

function render() {
  document.body.classList.toggle("light-theme", state.theme === "light");
  document.getElementById("roleBadge").textContent = `${state.role} · ${profile().name}`;
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === state.activeTab));
  const v = document.getElementById("viewContainer");
  v.innerHTML = state.activeTab === "learn" ? renderLearn() : state.activeTab === "quiz" ? renderQuiz() : state.activeTab === "reports" ? renderReports() : renderStudio();
  bind();
}

function bind() {
  document.querySelectorAll(".nav-btn").forEach((b) => (b.onclick = () => { stopVoice(); state.activeTab = b.dataset.tab; save(); render(); }));
  document.getElementById("themeToggle").onclick = () => { state.theme = state.theme === "dark" ? "light" : "dark"; save(); render(); };
  const qIn = document.getElementById("qIn"); if (qIn) qIn.oninput = (e) => { state.searchQuery = e.target.value; render(); };
  document.querySelectorAll("[data-stage]").forEach((b) => (b.onclick = () => { state.selectedStage = b.dataset.stage; state.activeLessonId = null; save(); render(); }));
  document.querySelectorAll("[data-sub]").forEach((b) => (b.onclick = () => { state.selectedSubjectId = b.dataset.sub; state.activeLessonId = null; save(); render(); }));
  document.querySelectorAll("[data-les]").forEach((b) => (b.onclick = () => { stopVoice(); state.activeLessonId = b.dataset.les; state.cardIndex = 0; render(); }));
  document.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => { stopVoice(); state.lessonMode = b.dataset.mode; render(); }));
  const sub = filtered().find((s) => s.id === state.selectedSubjectId) || filtered()[0] || catalog()[0];
  const les = (sub?.lessons || []).find((l) => l.id === state.activeLessonId) || (sub?.lessons || [])[0];
  if (document.getElementById("playV")) document.getElementById("playV").onclick = () => { stopVoice(); const u = new SpeechSynthesisUtterance(`${les.title}. ${les.summary}`); u.rate = state.speechRate; speechSynthesis.speak(u); };
  if (document.getElementById("pauseV")) document.getElementById("pauseV").onclick = () => { if (speechSynthesis.speaking && !speechSynthesis.paused) { speechSynthesis.pause(); paused = true; } else if (speechSynthesis.paused) { speechSynthesis.resume(); paused = false; } render(); };
  if (document.getElementById("stopV")) document.getElementById("stopV").onclick = () => { stopVoice(); render(); };
  if (document.getElementById("rateV")) document.getElementById("rateV").onchange = (e) => { state.speechRate = Number(e.target.value); save(); };
  if (document.getElementById("prevC")) document.getElementById("prevC").onclick = () => { state.cardIndex = Math.max(0, state.cardIndex - 1); render(); };
  if (document.getElementById("nextC")) document.getElementById("nextC").onclick = () => { state.cardIndex += 1; render(); };
  if (document.getElementById("goQuiz")) document.getElementById("goQuiz").onclick = () => { state.activeTab = "quiz"; save(); render(); };
  if (document.getElementById("doneLes")) document.getElementById("doneLes").onclick = (e) => { const p = profile(), id = e.target.dataset.id; if (!p.completedLessons.includes(id)) p.completedLessons.push(id); save(); render(); };
  document.querySelectorAll("[data-mcq]").forEach((b) => (b.onclick = () => { const q = allQ().find((x) => x.id === b.dataset.mcq); profile().attempts[q.id] = { correct: q.answer === Number(b.dataset.opt), answer: Number(b.dataset.opt) }; save(); render(); }));
  document.querySelectorAll("[data-sh]").forEach((b) => (b.onclick = () => { const q = allQ().find((x) => x.id === b.dataset.sh), v = (document.getElementById(`s-${q.id}`)?.value || "").toLowerCase(); profile().attempts[q.id] = { correct: (q.keywords || []).some((k) => v.includes(k.toLowerCase())), answer: v }; save(); render(); }));
  if (document.getElementById("scoreQ")) document.getElementById("scoreQ").onclick = () => { const qs = sub?.questions || [], r = qs.filter((q) => profile().attempts[q.id]?.correct).length, pct = qs.length ? Math.round(r / qs.length * 100) : 0; profile().quizHistory.unshift({ subject: sub.title, pct, band: band(pct), date: new Date().toLocaleDateString() }); save(); document.getElementById("qBanner").textContent = `${pct}% · ${band(pct)}`; };
  document.querySelectorAll("[data-role]").forEach((b) => (b.onclick = () => { state.role = b.dataset.role; save(); render(); }));
  document.querySelectorAll("[data-prof]").forEach((b) => (b.onclick = () => { state.activeProfileId = b.dataset.prof; save(); render(); }));
  if (document.getElementById("addP")) document.getElementById("addP").onclick = () => { const n = document.getElementById("pName").value.trim(); if (!n) return; const p = makeProfile(n, document.getElementById("pStage").value); state.profiles.push(p); state.activeProfileId = p.id; save(); render(); };
  if (document.getElementById("addLes")) document.getElementById("addLes").onclick = () => { const st = nStage.value, t = nSub.value.trim() || "Custom", lt = nTitle.value.trim(); if (!lt) return; const id = "c-" + st + "-" + t.toLowerCase().replace(/\W+/g, "-"); let s = state.customSubjects.find((x) => x.id === id); if (!s) { s = { id, stage: st, code: "PACK", book: "Local", title: t, lessons: [], questions: [] }; state.customSubjects.push(s); } s.lessons.push({ id: "l-" + Date.now(), title: lt, summary: nSum.value.trim() || "Notes.", videoUrl: nVid.value.trim(), keyPoints: [nSum.value.trim() || "Review."] }); save(); sMsg.textContent = `Saved ${lt}.`; render(); };
  if (document.getElementById("impJ")) document.getElementById("impJ").onclick = () => { try { const d = JSON.parse(jBox.value); if (!Array.isArray(d.subjects)) throw 0; for (const s of d.subjects) if (s.id && s.stage && s.title) state.customSubjects.push(s); save(); sMsg.textContent = "Imported."; render(); } catch { sMsg.textContent = "Invalid pack JSON."; } };
  if (document.getElementById("expJ")) document.getElementById("expJ").onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(state)); sMsg.textContent = "Copied backup."; } catch { sMsg.textContent = "Clipboard blocked."; } };
  if (document.getElementById("rstApp")) document.getElementById("rstApp").onclick = () => { stopVoice(); state = structuredClone(baseState); save(); render(); };
}
setInterval(() => { if (document.visibilityState === "visible") { profile().studySeconds += 1; if (profile().studySeconds % 20 === 0) save(); } }, 1000);
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
render();
