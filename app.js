const STORE_KEY = "hero_academy_v1";
const DAY_MS = 86400000;

/** @type {{ name: string, stage: string, view: string, xp: number, streak: number, stars: number, lastDay: string, completed: Record<string, number>, notes: string, timerSec: number }} */
const defaultState = {
  name: "Hero", stage: "Stage 1", view: "home", xp: 0, streak: 1, stars: 0,
  lastDay: new Date().toDateString(), completed: {}, notes: "", timerSec: 900
};

let state = { ...defaultState };
/** @type {number | null} */
let timerId = null;

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    const comp = raw && typeof raw.completed === "object" && raw.completed !== null ? raw.completed : {};
    state = { ...defaultState, ...raw, completed: comp };
  } catch {
    state = { ...defaultState };
  }
  syncStreak();
}

function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  catch { toast("Storage full - memory only"); }
}

function syncStreak() {
  const today = new Date().toDateString();
  if (!state.lastDay) { state.lastDay = today; state.streak = Math.max(1, state.streak || 1); return; }
  if (state.lastDay === today) return;
  const prev = Date.parse(state.lastDay);
  const now = Date.parse(today);
  if (!Number.isNaN(prev) && !Number.isNaN(now)) {
    const diff = Math.round((now - prev) / DAY_MS);
    if (diff === 1) state.streak += 1;
    else if (diff > 1) state.streak = 1;
  }
  state.lastDay = today;
  save();
}

/** @param {string} msg */
function toast(msg) {
  const box = document.getElementById("toast");
  if (!box) return;
  box.textContent = msg;
  box.classList.remove("hidden");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => box.classList.add("hidden"), 2200);
}

function getRank() {
  const ranks = Array.isArray(window.HA_RANKS) ? window.HA_RANKS : [{ name: "Recruit", minXp: 0 }];
  return [...ranks].reverse().find((r) => state.xp >= r.minXp) || ranks[0];
}

/** @param {number} pts @param {number} [star] */
function addXp(pts, star = 0) {
  state.xp += pts; state.stars += star; syncStreak(); save(); renderChrome();
  toast(`+${pts} XP${star ? ` - +${star} star` : ""}`);
}

/** @param {string} tag @param {Record<string, any>} [props] @param {Array<Node | string | null | undefined>} [children] */
function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k === "value") /** @type {HTMLInputElement} */ (node).value = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v != null) node.setAttribute(k, String(v));
  }
  for (const c of children) {
    if (c != null) node.append(typeof c === "string" ? document.createTextNode(c) : c);
  }
  return node;
}

function closeModal() { document.getElementById("modal")?.classList.add("hidden"); }

/** @param {string} title @param {Node} bodyNode */
function openModal(title, bodyNode) {
  const t = document.getElementById("modalTitle");
  const b = document.getElementById("modalBody");
  const m = document.getElementById("modal");
  if (!t || !b || !m) return;
  t.textContent = title; b.replaceChildren(bodyNode); m.classList.remove("hidden");
}

/** @param {string} subject */
function getPack(subject) {
  return typeof window.getLessonPack === "function"
    ? window.getLessonPack(state.stage, subject)
    : { books: [], slides: [], quiz: [], flashcards: [] };
}

function renderChrome() {
  const rank = getRank();
  const rEl = document.getElementById("rankLabel");
  const sEl = document.getElementById("streakPill");
  const stEl = document.getElementById("starsPill");
  if (rEl) rEl.textContent = `${state.name} - ${rank.name} - ${state.xp} XP`;
  if (sEl) sEl.textContent = `Streak ${state.streak}d`;
  if (stEl) stEl.textContent = `Stars ${state.stars}`;
  document.querySelectorAll("#navTabs button").forEach((b) =>
    b.classList.toggle("active", /** @type {HTMLElement} */ (b).dataset.view === state.view)
  );
}

/** @param {string} subject */
function openVideo(subject) {
  const slides = getPack(subject).slides.length ? getPack(subject).slides : [{ title: subject, body: "Lesson ready." }];
  let idx = 0;
  const box = el("div", { class: "slide-box" });
  const draw = () => box.replaceChildren(el("h3", { text: slides[idx].title }), el("p", { class: "muted", text: slides[idx].body }));
  draw();
  openModal(`Video - ${subject}`, el("div", { class: "grid" }, [
    box,
    el("div", { class: "row" }, [
      el("button", { class: "btn secondary", type: "button", text: "Prev", onClick: () => { idx = (idx + slides.length - 1) % slides.length; draw(); } }),
      el("button", { class: "btn secondary", type: "button", text: "Next", onClick: () => { idx = (idx + 1) % slides.length; draw(); } }),
      el("button", { class: "btn", type: "button", text: "Complete (+15 XP)", onClick: () => { addXp(15, 1); closeModal(); } })
    ])
  ]));
}

/** @param {string} subject */
function openQuiz(subject) {
  const qs = getPack(subject).quiz;
  if (!qs.length) return openModal(`Quiz - ${subject}`, el("p", { class: "muted", text: "No quiz yet." }));
  let qIdx = 0, score = 0;
  const wrap = el("div", { class: "grid" });
  const draw = () => {
    if (qIdx >= qs.length) {
      const k = `${state.stage}:${subject}`;
      state.completed[k] = Math.max(state.completed[k] || 0, score);
      addXp(score * 10, score === qs.length ? 1 : 0);
      wrap.replaceChildren(
        el("h3", { text: `Score: ${score}/${qs.length}` }),
        el("button", { class: "btn", type: "button", text: "Done", onClick: closeModal })
      );
      return;
    }
    const item = qs[qIdx];
    wrap.replaceChildren(
      el("h3", { text: `Q${qIdx + 1}. ${item.q}` }),
      el("div", { class: "grid" }, item.opts.map((opt, i) =>
        el("button", { class: "btn secondary", type: "button", text: opt, onClick: () => { if (i === item.ans) score += 1; qIdx += 1; draw(); } })
      ))
    );
  };
  draw();
  openModal(`Quiz - ${subject}`, wrap);
}

/** @param {HTMLElement} app */
function renderHome(app) {
  const ranks = Array.isArray(window.HA_RANKS) ? window.HA_RANKS : [];
  const subjects = Array.isArray(window.HA_SUBJECTS) ? window.HA_SUBJECTS : [];
  const rank = getRank();
  const next = ranks.find((r) => r.minXp > state.xp);
  const pct = next ? Math.min(100, Math.round((state.xp / next.minXp) * 100)) : 100;
  app.append(
    el("section", { class: "card" }, [
      el("h3", { text: `Rank: ${rank.name}` }),
      el("div", { class: "bar" }, [el("i", { style: `width:${pct}%` })]),
      el("div", { class: "muted", text: next ? `${next.minXp - state.xp} XP to ${next.name}` : "Max Rank" })
    ]),
    el("section", { class: "grid" }, subjects.map((subj) => {
      const best = state.completed[`${state.stage}:${subj}`] || 0;
      return el("article", { class: "card" }, [
        el("h3", { text: subj }),
        el("div", { class: "muted", text: `${state.stage} - Best: ${best}/3` }),
        el("div", { class: "row", style: "margin-top:10px" }, [
          el("button", { class: "btn secondary", type: "button", text: "Video", onClick: () => openVideo(subj) }),
          el("button", { class: "btn", type: "button", text: "Quiz", onClick: () => openQuiz(subj) })
        ])
      ]);
    }))
  );
}

/** @param {HTMLElement} app */
function renderLibrary(app) {
  const subjects = Array.isArray(window.HA_SUBJECTS) ? window.HA_SUBJECTS : [];
  const qInput = /** @type {HTMLInputElement} */ (el("input", { placeholder: "Search books...", value: "" }));
  const list = el("section", { class: "grid" });
  const draw = () => {
    const term = qInput.value.trim().toLowerCase();
    const cards = [];
    for (const subj of subjects) {
      for (const b of getPack(subj).books) {
        if (term && !b.title.toLowerCase().includes(term) && !subj.toLowerCase().includes(term)) continue;
        cards.push(el("article", { class: "card" }, [
          el("h3", { text: b.title }),
          el("div", { class: "muted", text: `${b.kind} - ${b.pages.length} chapters` }),
          el("button", {
            class: "btn", type: "button", style: "margin-top:10px", text: "Read (+10 XP)",
            onClick: () => {
              addXp(10);
              openModal(b.title, el("div", { class: "grid" }, b.pages.map((p, i) =>
                el("div", { class: "card" }, [el("strong", { text: `Ch ${i + 1}: ${p}` })])
              )));
            }
          })
        ]));
      }
    }
    list.replaceChildren(...cards);
  };
  qInput.addEventListener("input", draw);
  draw();
  app.append(el("section", { class: "card" }, [qInput]), list);
}

/** @param {HTMLElement} app */
function renderLab(app) {
  const cards = getPack("English").flashcards.length ? getPack("English").flashcards : [{ front: "Hero Habit", back: "Daily review." }];
  let fIdx = 0, flipped = false;
  const box = el("div", { class: "slide-box" });
  const paint = () => box.replaceChildren(el("h3", { text: flipped ? cards[fIdx].back : cards[fIdx].front }));
  paint();
  const fmt = () => `Timer: ${Math.floor(state.timerSec / 60)}:${String(state.timerSec % 60).padStart(2, "0")}`;
  const tTxt = el("h3", { text: fmt() });
  const toggle = () => {
    if (timerId) { clearInterval(timerId); timerId = null; toast("Paused"); return; }
    toast("Timer started");
    timerId = window.setInterval(() => {
      if (state.timerSec > 0) { state.timerSec -= 1; tTxt.textContent = fmt(); }
      else { clearInterval(timerId); timerId = null; state.timerSec = 900; addXp(20, 1); tTxt.textContent = fmt(); }
    }, 1000);
  };
  app.append(
    el("section", { class: "card" }, [
      el("h3", { text: "Flashcards" }), box,
      el("div", { class: "row", style: "margin-top:10px" }, [
        el("button", { class: "btn secondary", type: "button", text: "Flip", onClick: () => { flipped = !flipped; paint(); } }),
        el("button", { class: "btn", type: "button", text: "Next (+5 XP)", onClick: () => { fIdx = (fIdx + 1) % cards.length; flipped = false; paint(); addXp(5); } })
      ])
    ]),
    el("section", { class: "card" }, [
      tTxt,
      el("div", { class: "row" }, [
        el("button", { class: "btn", type: "button", text: "Start / Pause", onClick: toggle }),
        el("button", { class: "btn secondary", type: "button", text: "Reset 15m", onClick: () => { clearInterval(timerId); timerId = null; state.timerSec = 900; save(); tTxt.textContent = fmt(); } })
      ])
    ])
  );
}

/** @param {HTMLElement} app */
function renderParent(app) {
  const nameIn = /** @type {HTMLInputElement} */ (el("input", { value: state.name, placeholder: "Hero Name" }));
  const notes = /** @type {HTMLTextAreaElement} */ (el("textarea", { rows: "3", placeholder: "Homework notes..." }));
  notes.value = state.notes;
  app.append(el("section", { class: "card" }, [
    el("h3", { text: "Teacher / Parent Hub" }),
    el("div", { class: "muted", text: `XP: ${state.xp} - Stars: ${state.stars} - Quizzes: ${Object.keys(state.completed).length}` }),
    el("div", { class: "grid", style: "margin-top:10px" }, [nameIn, notes]),
    el("div", { class: "row", style: "margin-top:10px" }, [
      el("button", { class: "btn", type: "button", text: "Save", onClick: () => { state.name = nameIn.value.trim() || "Hero"; state.notes = notes.value; save(); renderChrome(); toast("Saved"); } }),
      el("button", { class: "btn secondary", type: "button", text: "Print", onClick: () => window.print() })
    ])
  ]));
}

function render() {
  renderChrome();
  const app = document.getElementById("app");
  if (!app) return;
  app.replaceChildren();
  if (state.view === "library") renderLibrary(app);
  else if (state.view === "lab") renderLab(app);
  else if (state.view === "parent") renderParent(app);
  else renderHome(app);
}

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  const sel = /** @type {HTMLSelectElement | null} */ (document.getElementById("stageSelect"));
  const stages = Array.isArray(window.HA_STAGES) ? window.HA_STAGES : ["Stage 1"];
  if (sel) {
    for (const s of stages) sel.append(el("option", { value: s, text: s }));
    sel.value = stages.includes(state.stage) ? state.stage : stages[0];
    state.stage = sel.value;
    sel.addEventListener("change", () => { state.stage = sel.value; save(); render(); });
  }
  document.getElementById("navTabs")?.addEventListener("click", (e) => {
    const btn = /** @type {HTMLElement | null} */ (/** @type {Element} */ (e.target).closest("button[data-view]"));
    if (!btn?.dataset.view) return;
    state.view = btn.dataset.view; save(); render();
  });
  document.getElementById("closeModal")?.addEventListener("click", closeModal);
  document.getElementById("modal")?.addEventListener("click", (e) => { if (/** @type {HTMLElement} */ (e.target).id === "modal") closeModal(); });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
  render();
});