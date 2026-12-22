const STORAGE_KEY = "ma_learning_hub_gold_v7";
const PACK_IDS = ["ey-lit","ey-num","ey-env","pri-eng","pri-math","pri-sci","pri-sst","pri-lang","ls-sci","ls-hum","bio-ol","chem-ol","cs-ol","math-ol","phys-ol","bus-ol","acc-ol","econ-ol","bio-al","chem-al","cs-al","math-al","phys-al","bus-al","acc-al","econ-al"];
const LABELS = { "ey-lit":"Reading & ABC","ey-num":"Counting & Shapes","ey-env":"World Around Us","pri-eng":"English","pri-math":"Maths","pri-sci":"Science","pri-sst":"Social Studies","pri-lang":"Urdu & Islamiyat","ls-sci":"Science","ls-hum":"History & Geography","bio-ol":"Biology","chem-ol":"Chemistry","cs-ol":"Computer","math-ol":"Maths","phys-ol":"Physics","bus-ol":"Business","acc-ol":"Accounting","econ-ol":"Economics","bio-al":"Biology","chem-al":"Chemistry","cs-al":"Computer","math-al":"Maths","phys-al":"Physics","bus-al":"Business","acc-al":"Accounting","econ-al":"Economics" };
const STAGE_NAMES = { EY:"Little Kids", PRI:"Primary", LS:"Middle School", OL:"O-Level", AL:"A-Level" };
const TOOL_TITLES = { practice:"Topical & Yearly", quiz:"Timed Quiz", textbook:"Textbook & Notes", formulas:"Formulas", crossword:"Crossword", lab:"Virtual Lab" };
const ALIAS_IDS = { "ls.hum":"ls-hum", "phy-al":"phys-al", "pri.sci":"pri-sci" };
const normId = (id) => ALIAS_IDS[id] || id;
const $ = (id) => document.getElementById(id);

const hubState = { subjects:{}, activeId:null, activeStage:"ALL", activeTool:"practice", answers:{}, filters:{ level:"", year:"", paper:"", topicTag:"" }, labTemp:25, labConc:1 };
let timerId = null, secLeft = 0;
const saveState = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(hubState)); } catch (_) {} };
const loadState = () => { try { const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); if (p?.subjects) Object.assign(hubState, p); } catch (_) {} };
const inferStage = (id) => { const k = normId(id); return k.startsWith("ey-")?"EY":k.startsWith("pri-")?"PRI":k.startsWith("ls-")?"LS":k.endsWith("-ol")?"OL":"AL"; };
const mergeById = (a = [], b = [], k = "id") => { const m = new Map(a.filter((x) => x?.[k]).map((x) => [x[k], x])); b.forEach((x) => x?.[k] && m.set(x[k], { ...(m.get(x[k]) || {}), ...x })); return [...m.values()]; };

function mergeSubject(inc) {
  if (!inc?.id) return null;
  const id = normId(inc.id), bankQs = window.MA_BANK?.[id] || [], seedSyl = window.MA_SYLLABUS?.[id] || [];
  const cur = hubState.subjects[id] || { id, stage: inferStage(id), title: LABELS[id] || id, syllabus: seedSyl, questions: [], codes: [] };
  const merged = { ...cur, ...inc, id, stage: inc.stage || cur.stage || inferStage(id), syllabus: mergeById(mergeById(seedSyl, cur.syllabus, "unit"), inc.syllabus, "unit"), questions: mergeById(mergeById(bankQs, cur.questions, "id"), inc.questions, "id") };
  hubState.subjects[id] = merged; saveState(); return merged;
}

async function fetchPack(id) {
  const key = normId(id); mergeSubject({ id: key });
  try { const r = await fetch(`./${encodeURIComponent(key)}.json`, { cache: "no-store" }); if (!r.ok) return; const d = await r.json(); (Array.isArray(d.subjects) ? d.subjects : [d]).forEach(mergeSubject); } catch (_) {}
}

function speakLesson(text, rate = 1) {
  if (!("speechSynthesis" in window)) { $("voice-status").textContent = "No voice"; return; }
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = rate;
  u.onstart = () => { $("voice-status").textContent = rate < 1 ? "Slow..." : "Playing..."; };
  u.onend = u.onerror = () => { $("voice-status").textContent = "Ready"; };
  speechSynthesis.speak(u);
}

function gradeQuestion(q, v) {
  const ok = q.type === "mcq" ? +v === +q.answer : (q.keywords || []).some((k) => String(v || "").trim().toLowerCase().includes(String(k).toLowerCase()));
  hubState.answers[q.id] = { ok, value: v }; saveState();
}

function fillSelect(id, set, label) {
  const el = $(id), key = id.replace("filter-", ""), cur = hubState.filters[key] || "";
  if (el) el.innerHTML = `<option value="">${label}</option>` + [...set].sort().reverse().map((v) => `<option value="${v}"${v === cur ? " selected" : ""}>${v}</option>`).join("");
}

function renderCatalog() {
  const ids = PACK_IDS.filter((id) => hubState.activeStage === "ALL" || inferStage(id) === hubState.activeStage);
  $("catalog").innerHTML = ids.map((id) => `<button type="button" class="pack-btn${hubState.activeId === id ? " active" : ""}" data-pack="${id}">${LABELS[id] || id}<div class="meta">${STAGE_NAMES[inferStage(id)]}</div></button>`).join("");
}

function renderWorkspace() {
  const s = hubState.subjects[hubState.activeId]; if (!s) return;
  const stage = inferStage(s.id), std = window.MA_STANDARDS?.[s.id] || {};
  $("filters-bar").classList.toggle("hide-advanced", stage === "EY" || stage === "PRI" || stage === "LS");
  document.querySelectorAll("#tool-tabs .tab").forEach((b) => b.classList.toggle("active", b.dataset.tool === hubState.activeTool));
  const years = new Set(), papers = new Set(std.papers || []), topics = new Set();
  (s.syllabus || []).forEach((u) => (u.papers || []).forEach((p) => papers.add(p)));
  (s.questions || []).forEach((q) => { q.year && years.add(String(q.year)); q.paper && papers.add(q.paper); q.topicTag && topics.add(q.topicTag); });
  fillSelect("filter-year", years, "All Years"); fillSelect("filter-paper", papers, "All Papers"); fillSelect("filter-topic", topics, "All Topics");
  const f = hubState.filters;
  const syl = (s.syllabus || []).filter((u) => (!f.level || !u.level || u.level === f.level) && (!f.paper || !u.papers?.length || u.papers.includes(f.paper)));
  const qs = (s.questions || []).filter((q) => (!f.level || !q.level || q.level === f.level) && (!f.year || String(q.year) === f.year) && (!f.paper || !q.paper || q.paper === f.paper) && (!f.topicTag || q.topicTag === f.topicTag));
  const codeText = std.code ? ` · ${std.board || ""} ${std.code}` : "";
  $("subject-header").innerHTML = `<h2>${LABELS[s.id] || s.title} <span class="muted">· ${STAGE_NAMES[stage]}${codeText}</span></h2><p class="meta">${syl.length} chapters · ${qs.length} questions</p>`;
  $("syllabus-list").innerHTML = syl.length ? syl.map((u) => `<li class="syl-item" data-speak="Chapter ${u.unit}: ${u.name}"><strong>${u.unit}. ${u.name}</strong><div class="meta">Tap to listen</div></li>`).join("") : `<li class="muted">Chapters from JSON pack.</li>`;
  $("tool-title").textContent = TOOL_TITLES[hubState.activeTool] || "Study";
  const stageEl = $("tool-stage");
  stageEl.innerHTML = MA_STUDIO.renderTool({ tool: hubState.activeTool, subject: s, questions: qs, answers: hubState.answers, labels: LABELS, state: hubState });
  MA_STUDIO.bindStage(stageEl, { questions: qs, answers: hubState.answers, onGrade: gradeQuestion, state: hubState, onStateChange: saveState, rerender: renderWorkspace });
  const shown = hubState.activeTool === "quiz" ? qs.slice(0, 10) : qs;
  $("score-badge").textContent = `Score: ${shown.filter((q) => hubState.answers[q.id]?.ok).length} / ${shown.length}`;
  if (["EY","PRI","LS"].includes(stage) && shown[0]) speakLesson(`${shown[0].topicTag}. ${shown[0].prompt}`, 0.88);
}

function startTimer() {
  clearInterval(timerId); secLeft = 600;
  const tick = () => { $("timer-badge").textContent = secLeft >= 0 ? `Timer: ${String(secLeft / 60 | 0).padStart(2, "0")}:${String(secLeft % 60).padStart(2, "0")}` : "Time up!"; if (secLeft-- <= 0) clearInterval(timerId); };
  tick(); timerId = setInterval(tick, 1000);
}

async function selectPack(id) {
  hubState.activeId = normId(id); saveState(); renderCatalog(); await fetchPack(hubState.activeId); renderWorkspace();
  const s = hubState.subjects[hubState.activeId];
  if (s && ["EY","PRI","LS"].includes(inferStage(s.id))) speakLesson(`${LABELS[s.id] || s.title}. ${(s.syllabus || []).map((u) => u.name).join(". ")}`, 0.85);
}

function bindEvents() {
  $("stage-tabs").onclick = (e) => { const t = e.target.closest("[data-stage]"); if (!t) return; hubState.activeStage = t.dataset.stage; document.querySelectorAll("#stage-tabs .tab").forEach((x) => x.classList.toggle("active", x === t)); renderCatalog(); };
  $("tool-tabs").onclick = (e) => { const t = e.target.closest("[data-tool]"); if (!t) return; hubState.activeTool = t.dataset.tool; saveState(); renderWorkspace(); };
  $("catalog").onclick = (e) => { const b = e.target.closest("[data-pack]"); if (b) selectPack(b.dataset.pack); };
  $("start-timer-btn").onclick = () => { hubState.activeTool = "quiz"; startTimer(); renderWorkspace(); };
  $("clear-cache-btn").onclick = () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); localStorage.removeItem(STORAGE_KEY); hubState.subjects = {}; hubState.answers = {}; renderCatalog(); $("syllabus-list").innerHTML = $("tool-stage").innerHTML = ""; };
  $("voice-play-btn").onclick = () => { const s = hubState.subjects[hubState.activeId]; if (s) speakLesson(`${LABELS[s.id] || s.title}. ${(s.syllabus || []).slice(0, 5).map((u) => u.name).join(". ")}`, 1); };
  $("voice-slow-btn").onclick = () => { const s = hubState.subjects[hubState.activeId]; if (s) speakLesson(`${LABELS[s.id] || s.title}. ${(s.syllabus || []).slice(0, 5).map((u) => u.name).join(". ")}`, 0.8); };
  $("voice-stop-btn").onclick = () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); $("voice-status").textContent = "Stopped"; };
  $("syllabus-list").onclick = (e) => { const li = e.target.closest("[data-speak]"); if (li) speakLesson(li.dataset.speak, 0.92); };
  ["level", "year", "paper", "topicTag"].forEach((k) => { $(`filter-${k === "topicTag" ? "topic" : k}`).onchange = (e) => { hubState.filters[k] = e.target.value; saveState(); renderWorkspace(); }; });
}

loadState();
document.addEventListener("DOMContentLoaded", () => { if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {}); bindEvents(); renderCatalog(); if (hubState.activeId) selectPack(hubState.activeId); });
window.MA = { PACK_IDS, hubState, mergeSubject, fetchPack, gradeQuestion };
