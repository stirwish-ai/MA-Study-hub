const STORAGE_KEY = "ma_learning_hub_v1";

const PACK_IDS = [
  "ey-lit", "ey-num", "ey-env",
  "pri-eng", "pri-math", "pri-sci", "pri-sst", "pri-lang",
  "ls-sci", "ls-hum",
  "bio-ol", "chem-ol", "cs-ol", "math-ol", "phys-ol", "bus-ol", "acc-ol", "econ-ol",
  "bio-al", "chem-al", "cs-al", "math-al", "phys-al", "bus-al", "acc-al", "econ-al"
];

const hubState = {
  subjects: {},
  activeId: null
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hubState));
  } catch (_) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.subjects === "object") {
      hubState.subjects = parsed.subjects;
      hubState.activeId = parsed.activeId || null;
    }
  } catch (_) {}
}

function mergeQuestions(existing = [], incoming = []) {
  const map = new Map(existing.map((q) => [q.id, q]));
  for (const q of incoming) {
    if (!q || !q.id) continue;
    map.set(q.id, { ...(map.get(q.id) || {}), ...q });
  }
  return Array.from(map.values());
}

function mergeSubject(incoming) {
  if (!incoming || !incoming.id) return null;
  const current = hubState.subjects[incoming.id] || {
    id: incoming.id,
    stage: "",
    code: "",
    book: "",
    title: incoming.id,
    formulas: [],
    crossword: [],
    lessons: [],
    questions: []
  };

  const merged = {
    ...current,
    ...incoming,
    formulas: Array.from(new Set([...(current.formulas || []), ...(incoming.formulas || [])])),
    crossword: incoming.crossword?.length ? incoming.crossword : current.crossword,
    lessons: incoming.lessons?.length ? incoming.lessons : current.lessons,
    questions: mergeQuestions(current.questions, incoming.questions)
  };

  hubState.subjects[merged.id] = merged;
  saveState();
  return merged;
}

async function fetchPack(id) {
  const res = await fetch(`packs/${encodeURIComponent(id)}.json`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch packs/${id}.json (${res.status})`);
  const data = await res.json();
  const list = Array.isArray(data.subjects) ? data.subjects : [data];
  return list.map(mergeSubject).filter(Boolean);
}

async function importPackText(jsonText) {
  const data = JSON.parse(jsonText);
  const list = Array.isArray(data.subjects) ? data.subjects : [data];
  return list.map(mergeSubject).filter(Boolean);
}

function getSubject(id) {
  return hubState.subjects[id] || null;
}

function setActiveSubject(id) {
  hubState.activeId = id;
  saveState();
  return getSubject(id);
}

loadState();

window.MA = {
  STORAGE_KEY,
  PACK_IDS,
  hubState,
  mergeSubject,
  fetchPack,
  importPackText,
  getSubject,
  setActiveSubject
};
