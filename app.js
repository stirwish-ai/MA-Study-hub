const STORAGE_KEY = "ma_learning_hub_gold_v1";
const PACK_IDS = [
  "ey-lit","ey-num","ey-env","pri-eng","pri-math","pri-sci","pri-sst","pri-lang","ls-sci","ls-hum",
  "bio-ol","chem-ol","cs-ol","math-ol","phys-ol","bus-ol","acc-ol","econ-ol",
  "bio-al","chem-al","cs-al","math-al","phys-al","bus-al","acc-al","econ-al"
];
const LABELS = {
  "ey-lit":"Reading & ABC","ey-num":"Counting & Shapes","ey-env":"World Around Us",
  "pri-eng":"English","pri-math":"Maths","pri-sci":"Science","pri-sst":"Social Studies","pri-lang":"Urdu & Islamiyat",
  "ls-sci":"Science","ls-hum":"History & Geography",
  "bio-ol":"Biology","chem-ol":"Chemistry","cs-ol":"Computer","math-ol":"Maths","phys-ol":"Physics","bus-ol":"Business","acc-ol":"Accounting","econ-ol":"Economics",
  "bio-al":"Biology","chem-al":"Chemistry","cs-al":"Computer","math-al":"Maths","phys-al":"Physics","bus-al":"Business","acc-al":"Accounting","econ-al":"Economics"
};
const STAGE_NAMES = { EY:"Little Kids", PRI:"Primary", LS:"Middle School", OL:"O-Level", AL:"A-Level" };
const ALIAS_IDS = { "ls.hum": "ls-hum", "phy-al": "phys-al", "pri.sci": "pri-sci" };
const normId = (id) => ALIAS_IDS[id] || id;

const hubState = { subjects: {}, activeId: null, activeStage: "ALL", answers: {}, filters: { level: "", code: "", paper: "", topicTag: "" } };
const $ = (id) => document.getElementById(id);
const saveState = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(hubState)); } catch (_) {} };
const loadState = () => { try { const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); if (p?.subjects) Object.assign(hubState, p); } catch (_) {} };
const inferStage = (id) => { const k = normId(id); return k.startsWith("ey-") ? "EY" : k.startsWith("pri-") ? "PRI" : k.startsWith("ls-") ? "LS" : k.endsWith("-ol") ? "OL" : "AL"; };
const subjectName = (id, s) => LABELS[id] || (s?.title && !s.title.includes("-") ? s.title : id);

function mergeById(a = [], b = [], k = "id") {
  const m = new Map(a.filter((x) => x?.[k]).map((x) => [x[k], x]));
  b.forEach((x) => x?.[k] && m.set(x[k], { ...(m.get(x[k]) || {}), ...x }));
  return [...m.values()];
}

function mergeSubject(inc) {
  if (!inc?.id) return null;
  const id = normId(inc.id);
  const cur = hubState.subjects[id] || { id, stage: inferStage(id), title: subjectName(id), syllabus: [], questions: [], codes: [] };
  const merged = { ...cur, ...inc, id, stage: inc.stage || cur.stage || inferStage(id), codes: [...new Set([...(cur.codes || []), ...(inc.codes || [])])], syllabus: mergeById(cur.syllabus, inc.syllabus, "unit"), questions: mergeById(cur.questions, inc.questions, "id") };
  hubState.subjects[id] = merged; saveState(); return merged;
}

async function fetchJson(url) {
  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) throw new Error(`Could not load this pack (${r.status})`);
  const d = await r.json();
  return (Array.isArray(d.subjects) ? d.subjects : [d]).map(mergeSubject).filter(Boolean);
}

const fetchPack = (id) => fetchJson(`./${encodeURIComponent(normId(id))}.json`);
const fetchShard = (id, s = "q1") => fetchJson(`./${encodeURIComponent(normId(id))}-${encodeURIComponent(s)}.json`);
const importPackText = (t) => { const d = JSON.parse(t); return (Array.isArray(d.subjects) ? d.subjects : [d]).map(mergeSubject).filter(Boolean); };

function gradeQuestion(q, v) {
  const ok = q.type === "mcq" ? Number(v) === Number(q.answer) : (q.keywords || []).some((k) => String(v || "").trim().toLowerCase().includes(String(k).toLowerCase()));
  hubState.answers[q.id] = { ok, value: v }; saveState();
}

function fillSelect(id, set, label) {
  const el = $(id), key = id.replace("filter-", ""), cur = hubState.filters[key] || "";
  if (el) el.innerHTML = `<option value="">${label}</option>` + [...set].map((v) => `<option value="${v}"${v === cur ? " selected" : ""}>${v}</option>`).join("");
}

function renderCatalog() {
  const ids = PACK_IDS.filter((id) => hubState.activeStage === "ALL" || inferStage(id) === hubState.activeStage);
  $("catalog").innerHTML = ids.map((id) => {
    const s = hubState.subjects[id], st = STAGE_NAMES[inferStage(id)];
    return `<button type="button" class="pack-btn${hubState.activeId === id ? " active" : ""}" data-pack="${id}">${subjectName(id, s)}<div class="meta">${st}</div></button>`;
  }).join("");
}

function renderWorkspace() {
  const s = hubState.subjects[hubState.activeId];
  if (!s) return;
  const stage = inferStage(s.id);
  $("filters-bar").classList.toggle("hide-advanced", stage === "EY" || stage === "PRI" || stage === "LS");

  const codes = new Set(s.codes || []), papers = new Set(), topics = new Set();
  if (s.code) codes.add(s.code);
  (s.syllabus || []).forEach((u) => (u.papers || []).forEach((p) => papers.add(p)));
  (s.questions || []).forEach((q) => { q.code && codes.add(q.code); q.paper && papers.add(q.paper); q.topicTag && topics.add(q.topicTag); });
  fillSelect("filter-code", codes, "All Codes"); fillSelect("filter-paper", papers, "All Papers"); fillSelect("filter-topic", topics, "All Topics");

  const f = hubState.filters;
  const syl = (s.syllabus || []).filter((u) => (!f.level || !u.level || u.level === f.level) && (!f.paper || !u.papers?.length || u.papers.includes(f.paper)));
  const qs = (s.questions || []).filter((q) => (!f.level || !q.level || q.level === f.level) && (!f.code || !q.code || q.code === f.code) && (!f.paper || !q.paper || q.paper === f.paper) && (!f.topicTag || q.topicTag === f.topicTag));

  $("subject-header").innerHTML = `<h2>${subjectName(s.id, s)} <span class="muted">· ${STAGE_NAMES[stage]}</span></h2><p class="meta">${syl.length} topics · ${qs.length} practice questions</p>`;
  $("syllabus-list").innerHTML = syl.length ? syl.map((u) => `<li class="syl-item"><strong>Part ${u.unit}: ${u.name}</strong></li>`).join("") : `<li class="muted">Topics coming soon for this subject.</li>`;

  let okCount = 0;
  $("questions-list").innerHTML = qs.length ? qs.map((q) => {
    const r = hubState.answers[q.id]; if (r?.ok) okCount++;
    const ctrl = q.type === "mcq"
      ? `<div class="row" style="margin-top:.45rem">${(q.options || []).map((o, i) => `<button type="button" class="opt-btn" data-qid="${q.id}" data-idx="${i}">${o}</button>`).join("")}</div>`
      : `<div class="row" style="margin-top:.45rem"><input type="text" data-short="${q.id}" value="${r?.value || ""}" placeholder="Type your answer..." /><button type="button" class="btn silver" data-check="${q.id}">Check Answer</button></div>`;
    const fb = r ? `<div class="fb ${r.ok ? "ok" : "bad"}">${r.ok ? "Nice job!" : "Try again:"} ${q.markScheme || ""}</div>` : "";
    return `<article class="q-card"><div class="meta">${q.topicTag || "Practice"}</div><div>${q.prompt}</div>${ctrl}${fb}</article>`;
  }).join("") : `<p class="muted">No practice questions match right now.</p>`;
  $("score-badge").textContent = `Score: ${okCount} / ${qs.length}`;
}

async function selectPack(id) {
  const key = normId(id); hubState.activeId = key; saveState(); renderCatalog();
  try { await fetchPack(key); } catch (e) { $("subject-header").innerHTML = `<h2>${subjectName(key)}</h2><p class="fb bad">${e.message}</p>`; }
  renderWorkspace();
}

function bindEvents() {
  $("stage-tabs").addEventListener("click", (e) => {
    const t = e.target.closest("[data-stage]"); if (!t) return;
    hubState.activeStage = t.dataset.stage; document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === t)); renderCatalog();
  });
  $("catalog").addEventListener("click", (e) => { const b = e.target.closest("[data-pack]"); if (b) selectPack(b.dataset.pack); });
  $("load-stage-btn").addEventListener("click", async () => {
    const ids = PACK_IDS.filter((id) => hubState.activeStage === "ALL" || inferStage(id) === hubState.activeStage);
    await Promise.allSettled(ids.map(fetchPack)); renderCatalog(); renderWorkspace();
  });
  $("clear-cache-btn").addEventListener("click", () => { localStorage.removeItem(STORAGE_KEY); hubState.subjects = {}; hubState.answers = {}; renderCatalog(); $("syllabus-list").innerHTML = $("questions-list").innerHTML = ""; });
  $("import-pack-btn").addEventListener("click", () => { try { const imp = importPackText($("import-pack-json").value); if (imp[0]) hubState.activeId = imp[0].id; renderCatalog(); renderWorkspace(); } catch (e) { alert("That pack text looks invalid."); } });
  $("load-shard-btn").addEventListener("click", async () => { if (!hubState.activeId) return; try { await fetchShard(hubState.activeId, $("shard-name").value.trim() || "q1"); renderWorkspace(); } catch (e) { alert("No extra questions found yet."); } });
  ["level", "code", "paper", "topicTag"].forEach((k) => $(`filter-${k === "topicTag" ? "topic" : k}`).addEventListener("change", (e) => { hubState.filters[k] = e.target.value; saveState(); renderWorkspace(); }));
  $("questions-list").addEventListener("click", (e) => {
    const s = hubState.subjects[hubState.activeId]; if (!s) return;
    const o = e.target.closest("[data-qid]"), c = e.target.closest("[data-check]");
    if (o) { const q = s.questions.find((x) => x.id === o.dataset.qid); if (q) { gradeQuestion(q, o.dataset.idx); renderWorkspace(); } }
    if (c) { const q = s.questions.find((x) => x.id === c.dataset.check), inp = document.querySelector(`[data-short="${c.dataset.check}"]`); if (q && inp) { gradeQuestion(q, inp.value); renderWorkspace(); } }
  });
}

loadState();
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x.dataset.stage === hubState.activeStage));
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
  bindEvents(); renderCatalog(); if (hubState.activeId) renderWorkspace();
});
window.MA = { STORAGE_KEY, PACK_IDS, hubState, mergeSubject, fetchPack, fetchShard, importPackText, gradeQuestion };
