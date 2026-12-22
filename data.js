const SYLLABUS_DATA = {
  stages: [
    { id: "all", label: "All Stages" },
    { id: "EY", label: "Nursery" },
    { id: "PRI", label: "Primary" },
    { id: "OL", label: "O-Level / IGCSE" },
    { id: "AL", label: "A-Level" }
  ],
  subjects: [
    {
      id: "ey-foundations",
      stage: "EY",
      code: "EY-01",
      title: "Early Literacy & Numeracy",
      lessons: [
        {
          id: "ey-phonics-1",
          title: "Initial Sounds & Blending",
          summary: "Parent-guided sound recognition using everyday objects and short spoken blends.",
          keyPoints: [
            "Say pure letter sounds rather than letter names first.",
            "Practice 5 minutes daily with 3 familiar objects."
          ]
        }
      ],
      questions: [
        {
          id: "q-ey-1",
          type: "short",
          prompt: "Parent check: Which starting sound does 'apple' begin with?",
          keywords: ["a", "ah", "/a/"],
          markScheme: "1 mark: Short /a/ sound."
        }
      ]
    },
    {
      id: "pri-science",
      stage: "PRI",
      code: "PRI-SCI",
      title: "Primary Science",
      lessons: [
        {
          id: "pri-states",
          title: "Solids, Liquids & Gases",
          summary: "Everyday properties, melting, freezing, and evaporation in familiar contexts.",
          keyPoints: [
            "Solids keep a fixed shape; liquids take the shape of their container.",
            "Heating can change state."
          ]
        }
      ],
      questions: [
        {
          id: "q-pri-1",
          type: "mcq",
          prompt: "Which state of matter spreads to fill its container?",
          options: ["Gas", "Solid", "Fixed crystal", "Core"],
          answer: 0,
          markScheme: "1 mark: Gas particles move apart to fill available space."
        }
      ]
    },
    {
      id: "bio-ol",
      stage: "OL",
      code: "0610 / 5090",
      title: "Biology",
      lessons: [
        {
          id: "bio-enzymes",
          title: "Enzymes & Active Site Specificity",
          summary: "Globular proteins act as biological catalysts; extreme pH or temperature alters the active site.",
          keyPoints: [
            "Active site shape matches specific substrates.",
            "Denaturation permanently changes tertiary structure."
          ]
        },
        {
          id: "bio-transport",
          title: "Osmosis & Active Transport",
          summary: "Movement of water down a water potential gradient vs. movement against a gradient using ATP.",
          keyPoints: [
            "Plasmolysis occurs in plant cells in concentrated solutions.",
            "Root hair cells rely on mitochondria for mineral uptake."
          ]
        }
      ],
      questions: [
        {
          id: "q-bio-1",
          type: "mcq",
          prompt: "What happens to an enzyme above its optimum temperature?",
          options: [
            "Active site denatures",
            "Substrate turns into lipid",
            "Activation energy becomes zero",
            "pH drops to 0"
          ],
          answer: 0,
          markScheme: "1 mark: Permanent change to active site shape."
        },
        {
          id: "q-bio-2",
          type: "short",
          prompt: "State one organelle abundant in cells performing high rates of active transport.",
          keywords: ["mitochondria", "mitochondrion"],
          markScheme: "1 mark: Mitochondria (supply ATP required for carrier proteins)."
        }
      ]
    },
    {
      id: "chem-ol",
      stage: "OL",
      code: "0620 / 5070",
      title: "Chemistry",
      lessons: [
        {
          id: "chem-acids-alkalis",
          title: "Acids, Alkalis & Neutralisation",
          summary: "Proton donors vs. hydroxide sources; ionic neutralisation H+(aq) + OH-(aq) -> H2O(l).",
          keyPoints: [
            "Strong acids dissociate completely in water.",
            "Titration determines exact equivalence points."
          ]
        }
      ],
      questions: [
        {
          id: "q-chem-1",
          type: "mcq",
          prompt: "Which ionic equation represents all aqueous acid-alkali neutralisations?",
          options: [
            "H+(aq) + OH-(aq) -> H2O(l)",
            "Na+(aq) + Cl-(aq) -> NaCl(s)",
            "2H+(aq) + CO3(2-) -> H2O + CO2",
            "H2(g) + O2(g) -> H2O(l)"
          ],
          answer: 0,
          markScheme: "1 mark: Spectator ions cancel; hydrogen and hydroxide ions form liquid water."
        },
        {
          id: "q-chem-2",
          type: "short",
          prompt: "Write the formula of the ion common to all aqueous acids.",
          keywords: ["h+", "hydrogen", "proton"],
          markScheme: "1 mark: H+."
        }
      ]
    },
    {
      id: "math-ol",
      stage: "OL",
      code: "0580",
      title: "Mathematics",
      lessons: [
        {
          id: "math-quadratics-trig",
          title: "Quadratics, Coordinate Geometry, Trig & Bearings",
          summary: "Factorising quadratics alongside right-triangle ratios and three-figure clockwise bearings.",
          keyPoints: [
            "Bearings are 3 digits measured clockwise from North.",
            "Complete the square to read turning points."
          ]
        }
      ],
      questions: [
        {
          id: "q-math-1",
          type: "mcq",
          prompt: "Factorise x^2 - 5x - 14.",
          options: [
            "(x - 7)(x + 2)",
            "(x + 7)(x - 2)",
            "(x - 14)(x + 1)",
            "(x - 7)(x - 2)"
          ],
          answer: 0,
          markScheme: "1 mark: -7 * 2 = -14 and -7 + 2 = -5."
        },
        {
          id: "q-math-2",
          type: "short",
          prompt: "From which direction are three-figure bearings measured?",
          keywords: ["north"],
          markScheme: "1 mark: Clockwise from North."
        }
      ]
    },
    {
      id: "bio-al",
      stage: "AL",
      code: "9700",
      title: "A-Level Biology",
      lessons: [
        {
          id: "al-cell-signalling",
          title: "Membrane Transport & Cell Signalling",
          summary: "Carrier kinetics, water potential components, and receptor-mediated responses.",
          keyPoints: [
            "Facilitated diffusion plateaus at saturation.",
            "Evaluate experimental controls in data questions."
          ]
        }
      ],
      questions: [
        {
          id: "q-al-1",
          type: "short",
          prompt: "Why does the rate of facilitated diffusion plateau at high substrate concentration?",
          keywords: ["carrier", "channel", "saturated", "saturation"],
          markScheme: "1 mark: All carrier/channel proteins are saturated (working at Vmax)."
        }
      ]
    }
  ]
};
