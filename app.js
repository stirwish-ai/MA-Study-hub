const STORAGE_KEY = "ma_learning_hub_v2";

const defaultState = {
  role: "Student",
  activeTab: "syllabus",
  selectedStage: "all",
  selectedSubjectId: "bio-ol",
  activeLessonId: null,
  theme: "dark",
  completedLessons: [],
  attempts: {},
  studySeconds: 0,
  assignments: [
    { id: "a1", title: "Acids & Alkalis End-Point Check", subject: "Chemistry (0620/5070)", due: "Friday" }
  ],
  parentNotes: "Focus on structured mark-scheme phrasing and 25-minute evening blocks."
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    return { ...structuredClone(defaultState), ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultState);
  }
}

let state = loadState();
let timerInterval = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function applyTheme() {
  document.body.classList.toggle("light-theme", state.theme === "light");
}

function startStudyTimer() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (document.visibilityState === "visible") {
      state.studySeconds += 1;
      if (state.studySeconds % 15 === 0) saveState();
    }
  }, 1000);
}

function getFilteredSubjects() {
  if (state.selectedStage === "all") return SYLLABUS_DATA.subjects;
  return SYLLABUS_DATA.subjects.filter((s) => s.stage === state.selectedStage);
}

function getAllQuestions() {
  return SYLLABUS_DATA.subjects.flatMap((s) =>
    s.questions.map((q) => ({ ...q, subjectId: s.id, subjectTitle: s.title, stage: s.stage }))
  );
}

function computeStats() {
  const questions = getAllQuestions();
  const attempts = Object.values(state.attempts);
  const correctCount = attempts.filter((a) => a.correct).length;
  const accuracy = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
  const totalLessons = SYLLABUS_DATA.subjects.reduce((n, s) => n + s.lessons.length, 0);
  const lessonPct = totalLessons ? Math.round((state.completedLessons.length / totalLessons) * 100) : 0;
  return {
    accuracy,
    correctCount,
    totalQuestions: questions.length,
    completedLessonsCount: state.completedLessons.length,
    totalLessons,
    lessonPct,
    studyMinutes: Math.floor(state.studySeconds / 60)
  };
}

function renderStageChips() {
  return SYLLABUS_DATA.stages
    .map(
      (st) => `<button class="chip ${state.selectedStage === st.id ? "active" : ""}" data-stage="${st.id}" type="button">${st.label}</button>`
    )
    .join("");
}

function render() {
  applyTheme();
  document.getElementById("roleBadge").textContent = state.role;
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
  });

  const container = document.getElementById("viewContainer");
  if (state.activeTab === "syllabus") container.innerHTML = renderSyllabusView();
  else if (state.activeTab === "practice") container.innerHTML = renderPracticeView();
  else if (state.activeTab === "reports") container.innerHTML = renderReportsView();
  else container.innerHTML = renderRolesView();

  bindEvents();
}

function renderSyllabusView() {
  const stats = computeStats();
  const subjects = getFilteredSubjects();
  const subject = subjects.find((s) => s.id === state.selectedSubjectId) || subjects[0] || SYLLABUS_DATA.subjects[0];
  const activeLesson = subject.lessons.find((l) => l.id === state.activeLessonId);

  const subjectChips = subjects
    .map(
      (s) => `<button class="chip ${s.id === subject.id ? "active" : ""}" data-subject="${s.id}" type="button">${s.title} (${s.code})</button>`
    )
    .join("");

  const lessonItems = subject.lessons
    .map((l) => {
      const done = state.completedLessons.includes(l.id);
      return `
        <div class="lesson-item">
          <div>
            <strong>${l.title}</strong>
            <div class="muted">${l.summary}</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
            ${done ? `<span class="status-ok">Completed</span>` : `<span class="muted">Pending</span>`}
            <button class="ghost-btn" data-open-lesson="${l.id}" type="button">Open</button>
          </div>
        </div>
      `;
    })
    .join("");

  const readerCard = activeLesson
    ? `
      <section class="card">
        <p class="eyebrow">${subject.stage} · ${subject.title} · Lesson Notes</p>
        <h2>${activeLesson.title}</h2>
        <p>${activeLesson.summary}</p>
        <ul>${activeLesson.keyPoints.map((p) => `<li>${p}</li>`).join("")}</ul>
        <div class="btn-row">
          <button class="btn" id="completeLessonBtn" data-lesson-id="${activeLesson.id}" type="button">Mark Lesson Complete</button>
          <button class="btn secondary" id="closeLessonBtn" type="button">Close Notes</button>
        </div>
      </section>
    `
    : "";

  return `
    <section class="card">
      <div class="kpi-grid">
        <div class="kpi"><div class="kpi-val">${stats.lessonPct}%</div><div class="kpi-lbl">Syllabus Covered</div></div>
        <div class="kpi"><div class="kpi-val">${stats.accuracy}%</div><div class="kpi-lbl">Practice Mastery</div></div>
        <div class="kpi"><div class="kpi-val">${stats.studyMinutes}m</div><div class="kpi-lbl">Active Study Time</div></div>
      </div>
    </section>
    <section class="card">
      <h3>Stage &amp; Subjects</h3>
      <div class="chip-row" style="margin-bottom:10px;">${renderStageChips()}</div>
      <div class="chip-row" style="margin-bottom:12px;">${subjectChips}</div>
      <div class="lesson-list">${lessonItems}</div>
    </section>
    ${readerCard}
  `;
}

function renderPracticeView() {
  const subjects = getFilteredSubjects();
  const subject = subjects.find((s) => s.id === state.selectedSubjectId) || subjects[0] || SYLLABUS_DATA.subjects[0];
  const chips = subjects
    .map((s) => `<button class="chip ${s.id === subject.id ? "active" : ""}" data-subject="${s.id}" type="button">${s.title}</button>`)
    .join("");

  const cards = subject.questions
    .map((q, idx) => {
      const attempt = state.attempts[q.id];
      const inputHtml =
        q.type === "mcq"
          ? q.options
              .map(
                (opt, i) => `
                <button class="option-btn ${attempt && attempt.answer === i ? "selected" : ""}" data-mcq="${q.id}" data-opt="${i}" type="button">
                  ${String.fromCharCode(65 + i)}. ${opt}
                </button>
              `
              )
              .join("")
          : `
            <div class="field" style="margin-top:8px;">
              <input type="text" id="short-${q.id}" value="${attempt && typeof attempt.answer === "string" ? attempt.answer : ""}" placeholder="Type concise answer..." />
              <button class="btn secondary" data-grade-short="${q.id}" type="button">Check Answer</button>
            </div>
          `;

      const feedback = attempt
        ? `
          <div class="feedback">
            <strong style="color:${attempt.correct ? "var(--ok)" : "var(--warn)"}">${attempt.correct ? "Correct" : "Review Mark Scheme"}</strong>
            <div>${q.markScheme}</div>
          </div>
        `
        : "";

      return `
        <article class="card">
          <p class="eyebrow">${subject.stage} · Question ${idx + 1} · ${q.type.toUpperCase()}</p>
          <h3>${q.prompt}</h3>
          ${inputHtml}
          ${feedback}
        </article>
      `;
    })
    .join("");

  return `
    <section class="card">
      <h3>Practice Bank</h3>
      <div class="chip-row" style="margin-bottom:10px;">${renderStageChips()}</div>
      <div class="chip-row">${chips}</div>
    </section>
    <div class="question-stack">${cards}</div>
  `;
}

function renderReportsView() {
  const stats = computeStats();
  const subjectRows = SYLLABUS_DATA.subjects
    .map((s) => {
      const done = s.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
      const pct = s.lessons.length ? Math.round((done / s.lessons.length) * 100) : 0;
      return `
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;font-size:14px;">
            <strong>[${s.stage}] ${s.title} (${s.code})</strong>
            <span>${done}/${s.lessons.length} lessons (${pct}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    })
    .join("");

  const assignmentsHtml = state.assignments
    .map((a) => `<div class="lesson-item"><div><strong>${a.title}</strong><div class="muted">${a.subject} · Due ${a.due}</div></div></div>`)
    .join("");

  return `
    <section class="card">
      <h2>${state.role} Progress Digest</h2>
      <p class="muted">${state.parentNotes}</p>
      <div class="kpi-grid" style="margin-bottom:14px;">
        <div class="kpi"><div class="kpi-val">${stats.correctCount}/${stats.totalQuestions}</div><div class="kpi-lbl">Questions Correct</div></div>
        <div class="kpi"><div class="kpi-val">${stats.completedLessonsCount}/${stats.totalLessons}</div><div class="kpi-lbl">Lessons Done</div></div>
        <div class="kpi"><div class="kpi-val">${stats.studyMinutes} min</div><div class="kpi-lbl">Logged Study</div></div>
      </div>
      ${subjectRows}
    </section>
    <section class="card">
      <h3>Assigned Tasks</h3>
      <div class="lesson-list">${assignmentsHtml}</div>
    </section>
  `;
}

function renderRolesView() {
  const roles = ["Student", "Teacher", "Parent"];
  const roleButtons = roles
    .map((r) => `<button class="chip ${state.role === r ? "active" : ""}" data-set-role="${r}" type="button">${r}</button>`)
    .join("");

  const teacherTools =
    state.role === "Teacher"
      ? `
        <section class="card">
          <h3>Teacher Assignment Builder</h3>
          <div class="field"><label>Title</label><input id="assignTitle" placeholder="e.g., Quadratics Past Paper Set" /></div>
          <div class="field"><label>Subject</label><input id="assignSubject" value="Mathematics (0580)" /></div>
          <div class="field"><label>Due</label><input id="assignDue" value="Monday" /></div>
          <button class="btn" id="addAssignmentBtn" type="button">Publish Assignment</button>
        </section>
      `
      : "";

  return `
    <section class="card">
      <h2>Active Role</h2>
      <div class="chip-row">${roleButtons}</div>
    </section>
    ${teacherTools}
    <section class="card">
      <h3>Backup &amp; Portability</h3>
      <div class="btn-row">
        <button class="btn secondary" id="exportJsonBtn" type="button">Copy Progress JSON</button>
        <button class="btn secondary" id="resetProgressBtn" type="button">Reset Local Data</button>
      </div>
      <p id="backupStatus" class="muted"></p>
    </section>
  `;
}

function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.onclick = () => {
      state.activeTab = btn.dataset.tab;
      saveState();
      render();
    };
  });

  document.getElementById("themeToggle").onclick = () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    render();
  };

  document.querySelectorAll("[data-stage]").forEach((btn) => {
    btn.onclick = () => {
      state.selectedStage = btn.dataset.stage;
      state.activeLessonId = null;
      const matching = getFilteredSubjects();
      if (matching.length && !matching.some((s) => s.id === state.selectedSubjectId)) {
        state.selectedSubjectId = matching[0].id;
      }
      saveState();
      render();
    };
  });

  document.querySelectorAll("[data-subject]").forEach((btn) => {
    btn.onclick = () => {
      state.selectedSubjectId = btn.dataset.subject;
      state.activeLessonId = null;
      saveState();
      render();
    };
  });

  document.querySelectorAll("[data-open-lesson]").forEach((btn) => {
    btn.onclick = () => {
      state.activeLessonId = btn.dataset.openLesson;
      render();
    };
  });

  const closeLesson = document.getElementById("closeLessonBtn");
  if (closeLesson) {
    closeLesson.onclick = () => {
      state.activeLessonId = null;
      render();
    };
  }

  const completeLesson = document.getElementById("completeLessonBtn");
  if (completeLesson) {
    completeLesson.onclick = () => {
      const id = completeLesson.dataset.lessonId;
      if (!state.completedLessons.includes(id)) state.completedLessons.push(id);
      saveState();
      render();
    };
  }

  document.querySelectorAll("[data-mcq]").forEach((btn) => {
    btn.onclick = () => {
      const qid = btn.dataset.mcq;
      const opt = Number(btn.dataset.opt);
      const q = getAllQuestions().find((item) => item.id === qid);
      state.attempts[qid] = { correct: q.answer === opt, submitted: true, answer: opt };
      saveState();
      render();
    };
  });

  document.querySelectorAll("[data-grade-short]").forEach((btn) => {
    btn.onclick = () => {
      const qid = btn.dataset.gradeShort;
      const q = getAllQuestions().find((item) => item.id === qid);
      const val = (document.getElementById(`short-${qid}`)?.value || "").trim().toLowerCase();
      const ok = q.keywords.some((kw) => val.includes(kw));
      state.attempts[qid] = { correct: ok, submitted: true, answer: val };
      saveState();
      render();
    };
  });

  document.querySelectorAll("[data-set-role]").forEach((btn) => {
    btn.onclick = () => {
      state.role = btn.dataset.setRole;
      saveState();
      render();
    };
  });

  const addAssign = document.getElementById("addAssignmentBtn");
  if (addAssign) {
    addAssign.onclick = () => {
      const title = document.getElementById("assignTitle").value.trim();
      const subject = document.getElementById("assignSubject").value.trim() || "General";
      const due = document.getElementById("assignDue").value.trim() || "Soon";
      if (!title) return;
      state.assignments.unshift({ id: String(Date.now()), title, subject, due });
      saveState();
      render();
    };
  }

  const exportBtn = document.getElementById("exportJsonBtn");
  if (exportBtn) {
    exportBtn.onclick = async () => {
      const payload = JSON.stringify(state, null, 2);
      try {
        await navigator.clipboard.writeText(payload);
        document.getElementById("backupStatus").textContent = "Progress JSON copied to clipboard.";
      } catch {
        document.getElementById("backupStatus").textContent = "Clipboard blocked; use desktop/browser export.";
      }
    };
  }

  const resetBtn = document.getElementById("resetProgressBtn");
  if (resetBtn) {
    resetBtn.onclick = () => {
      state = structuredClone(defaultState);
      saveState();
      render();
    };
  }
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

startStudyTimer();
render();
