const SYLLABUS_DATA = {
  stages: [
    { id: "all", label: "All" }, { id: "EY", label: "Nursery" },
    { id: "PRI", label: "Primary" }, { id: "OL", label: "O-Level" }, { id: "AL", label: "A-Level" }
  ],
  subjects: [
    { id: "ey-lit", stage: "EY", code: "EY-01", book: "Phonics Guide", title: "Phonics",
      lessons: [{ id: "ey-l1", title: "Blending Sounds", summary: "Oral blending of CVC words.", videoUrl: "", keyPoints: ["Pure consonant sounds", "c-a-t -> cat"] }],
      questions: [{ id: "ey-q1", type: "mcq", prompt: "Sides on a triangle?", options: ["3", "4", "5"], answer: 0, markScheme: "3 sides." }] },
    { id: "pri-m", stage: "PRI", code: "0096", book: "Primary Maths", title: "Maths",
      lessons: [{ id: "pri-l1", title: "Fractions", summary: "Compare unit fractions.", videoUrl: "", keyPoints: ["1/2 > 1/4", "Align decimals"] }],
      questions: [{ id: "pri-q1", type: "mcq", prompt: "Largest fraction?", options: ["1/2", "1/5", "1/8"], answer: 0, markScheme: "1/2 is largest." }] },
    { id: "bio-ol", stage: "OL", code: "0610/5090", book: "IGCSE/O-Level Biology", title: "Biology",
      lessons: [{ id: "bio-l1", title: "Enzymes", summary: "Active site specificity & denaturation.", videoUrl: "", keyPoints: ["Complementary active site", "High heat denatures"] }],
      questions: [{ id: "bio-q1", type: "short", prompt: "Organelle supplying ATP?", keywords: ["mitochondria"], markScheme: "Mitochondria." }] },
    { id: "chem-ol", stage: "OL", code: "0620/5070", book: "IGCSE/O-Level Chemistry", title: "Chemistry",
      lessons: [{ id: "chem-l1", title: "Acids & Alkalis", summary: "Neutralisation & titration.", videoUrl: "", keyPoints: ["H+ + OH- -> H2O", "Strong acids dissociate fully"] }],
      questions: [{ id: "chem-q1", type: "short", prompt: "Acidic ion in water?", keywords: ["h+", "hydrogen"], markScheme: "H+." }] },
    { id: "math-ol", stage: "OL", code: "0580/4024", book: "IGCSE/O-Level Maths", title: "Maths",
      lessons: [{ id: "math-l1", title: "Quadratics & Bearings", summary: "Factorising, trig & 3-figure bearings.", videoUrl: "", keyPoints: ["Bearings clockwise from North", "Check by expanding"] }],
      questions: [{ id: "math-q1", type: "mcq", prompt: "Factorise x^2 - 5x - 14", options: ["(x-7)(x+2)", "(x+7)(x-2)"], answer: 0, markScheme: "-7*2=-14, -7+2=-5." }] },
    { id: "bio-al", stage: "AL", code: "9700", book: "A-Level Biology", title: "A-Level Bio",
      lessons: [{ id: "al-l1", title: "Membranes", summary: "Carrier saturation & water potential.", videoUrl: "", keyPoints: ["Plateaus at Vmax", "Use negative controls"] }],
      questions: [{ id: "al-q1", type: "short", prompt: "Why does uptake plateau?", keywords: ["carrier", "saturated"], markScheme: "Carrier saturation." }] }
  ]
};
