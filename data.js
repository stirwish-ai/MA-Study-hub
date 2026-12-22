const HA_STAGES = [
  "Nursery/KG", "Stage 1", "Stage 2", "Stage 3",
  "Stage 4", "Stage 5", "Stage 6", "Stage 7"
];

const HA_SUBJECTS = [
  "English", "Mathematics", "Science", "Computing", "Global Perspectives",
  "Urdu", "Islamiyat", "Social Studies", "Art & Design", "Music & Humanities"
];

const HA_RANKS = [
  { name: "Recruit", minXp: 0 },
  { name: "Vanguard", minXp: 120 },
  { name: "Guardian", minXp: 300 },
  { name: "Commander", minXp: 600 },
  { name: "Legend", minXp: 1000 }
];

function getLessonPack(stage, subject) {
  const s = stage.replace("/", "-");
  return {
    books: [
      { title: `${subject} Learner's Book (${s})`, kind: "Core", pages: ["Intro & Hero Goals", "Worked Examples", "Review Summary"] },
      { title: `${subject} Workbook (${s})`, kind: "Practice", pages: ["Warm-Up Drills", "Guided Tasks", "Challenge Sheet"] },
      { title: `${subject} Activity Reader (${s})`, kind: "Reader", pages: ["Field Story", "Vocabulary Cards", "Mini Lab"] }
    ],
    slides: [
      { title: `Mission Briefing: ${subject}`, body: `Welcome, hero! Today in ${stage}, we break ${subject} into clear steps.` },
      { title: "Core Concept", body: `Spot the key pattern, test one example, and double-check your reasoning.` },
      { title: "Boss Check", body: `Ready for the quiz? Earn +25 XP and a Shield Star for a strong score.` }
    ],
    quiz: [
      { q: `In ${stage} ${subject}, what is the best first step?`, opts: ["Guess fast", "Read the clue & plan", "Skip"], ans: 1 },
      { q: `Which habit builds mastery in ${subject}?`, opts: ["Short daily practice", "Cramming once", "Ignoring mistakes"], ans: 0 },
      { q: `How do you earn a Shield Star?`, opts: ["Complete the mission", "Close the app", "Reset XP"], ans: 0 }
    ],
    flashcards: [
      { front: `${subject} Key Idea`, back: `A core rule used across ${stage} tasks.` },
      { front: "Hero Habit", back: "Explain the answer out loud in one simple sentence." },
      { front: "Check Step", back: "Verify units, spelling, or evidence before submitting." }
    ]
  };
}