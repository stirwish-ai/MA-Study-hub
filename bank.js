window.MA_SYLLABUS = {
  "ey-lit": [{ unit: 1, name: "Alphabet & Phonics" }, { unit: 2, name: "Sight Words" }, { unit: 3, name: "Story Listening" }],
  "ey-num": [{ unit: 1, name: "Counting 1-20" }, { unit: 2, name: "Shapes & Sizes" }, { unit: 3, name: "Patterns" }],
  "ey-env": [{ unit: 1, name: "My Body & Senses" }, { unit: 2, name: "Weather & Seasons" }, { unit: 3, name: "Animals" }],
  "pri-eng": [{ unit: 1, name: "Grammar & Sentences" }, { unit: 2, name: "Reading Comprehension" }, { unit: 3, name: "Paragraph Writing" }],
  "pri-math": [{ unit: 1, name: "Place Value" }, { unit: 2, name: "Fractions & Decimals" }, { unit: 3, name: "Measurement & Time" }],
  "pri-sci": [{ unit: 1, name: "Living Things" }, { unit: 2, name: "Materials & States" }, { unit: 3, name: "Light & Sound" }],
  "pri-sst": [{ unit: 1, name: "Maps & Directions" }, { unit: 2, name: "Communities" }, { unit: 3, name: "History Basics" }],
  "pri-lang": [{ unit: 1, name: "Reading & Vocabulary" }, { unit: 2, name: "Moral Stories" }, { unit: 3, name: "Short Composition" }],
  "ls-sci": [{ unit: 1, name: "Cells & Organisms" }, { unit: 2, name: "States & Reactions" }, { unit: 3, name: "Forces & Energy" }],
  "ls-hum": [{ unit: 1, name: "World Geography" }, { unit: 2, name: "Civilisations" }, { unit: 3, name: "Civics & Trade" }],
  "bio-ol": [{ unit: 1, name: "Cells & Transport", papers: ["P1", "P2"] }, { unit: 2, name: "Enzymes & Nutrition", papers: ["P1", "P2", "P6"] }, { unit: 3, name: "Respiration & Genetics", papers: ["P2", "P4"] }],
  "chem-ol": [{ unit: 1, name: "Stoichiometry & Moles", papers: ["P1", "P2"] }, { unit: 2, name: "Acids, Bases & Salts", papers: ["P1", "P2", "P4"] }, { unit: 3, name: "Electrochemistry & Organic", papers: ["P2", "P4"] }],
  "cs-ol": [{ unit: 1, name: "Data Representation", papers: ["P1"] }, { unit: 2, name: "Networks & Security", papers: ["P1"] }, { unit: 3, name: "Algorithms & Programming", papers: ["P2"] }],
  "math-ol": [{ unit: 1, name: "Quadratics & Algebra", papers: ["P2", "P4"] }, { unit: 2, name: "Coordinate Geometry & Bearings", papers: ["P2", "P4"] }, { unit: 3, name: "Trigonometry & Mensuration", papers: ["P2", "P4"] }],
  "phys-ol": [{ unit: 1, name: "Motion, Forces & Energy", papers: ["P1", "P2", "P4"] }, { unit: 2, name: "Thermal Physics & Waves", papers: ["P2", "P4"] }, { unit: 3, name: "Electricity & Magnetism", papers: ["P2", "P4"] }],
  "bus-ol": [{ unit: 1, name: "Business Activity", papers: ["P1", "P2"] }, { unit: 2, name: "Marketing & Operations", papers: ["P1", "P2"] }, { unit: 3, name: "Finance & HR", papers: ["P2"] }],
  "acc-ol": [{ unit: 1, name: "Double Entry & Ledgers", papers: ["P1", "P2"] }, { unit: 2, name: "Financial Statements", papers: ["P2"] }, { unit: 3, name: "Verification & Ratios", papers: ["P2"] }],
  "econ-ol": [{ unit: 1, name: "Basic Economic Problem", papers: ["P1", "P2"] }, { unit: 2, name: "Market Forces & Elasticity", papers: ["P1", "P2"] }, { unit: 3, name: "Macroeconomy & Trade", papers: ["P2"] }],
  "bio-al": [{ unit: 1, name: "Cell Structure & Membranes", level: "AS", papers: ["P1", "P2"] }, { unit: 2, name: "Biological Molecules & Enzymes", level: "AS", papers: ["P1", "P2"] }, { unit: 3, name: "Genetics, Energy & Homeostasis", level: "A2", papers: ["P4"] }],
  "chem-al": [{ unit: 1, name: "Atomic Structure & Bonding", level: "AS", papers: ["P1", "P2"] }, { unit: 2, name: "Energetics, Kinetics & Equilibria", level: "AS", papers: ["P2", "P4"] }, { unit: 3, name: "Organic Synthesis & Analysis", level: "A2", papers: ["P4"] }],
  "cs-al": [{ unit: 1, name: "Information Representation & Hardware", level: "AS", papers: ["P1"] }, { unit: 2, name: "Algorithm Design & ADTs", level: "A2", papers: ["P3", "P4"] }],
  "math-al": [{ unit: 1, name: "Pure Maths: Quadratics & Functions", level: "AS", papers: ["P1", "P3"] }, { unit: 2, name: "Calculus & Differential Equations", level: "A2", papers: ["P3"] }, { unit: 3, name: "Probability & Statistics", level: "A2", papers: ["P5", "P6"] }],
  "phys-al": [{ unit: 1, name: "Kinematics, Dynamics & Materials", level: "AS", papers: ["P1", "P2"] }, { unit: 2, name: "Waves, Electricity & Quantum", level: "AS", papers: ["P2", "P4"] }, { unit: 3, name: "Fields & Medical Physics", level: "A2", papers: ["P4"] }],
  "bus-al": [{ unit: 1, name: "Enterprise & Marketing", level: "AS", papers: ["P1", "P2"] }, { unit: 2, name: "Operations, Finance & Strategy", level: "A2", papers: ["P3", "P4"] }],
  "acc-al": [{ unit: 1, name: "Accounting Cycle & Adjustments", level: "AS", papers: ["P1", "P2"] }, { unit: 2, name: "Costing, Budgeting & Investment", level: "A2", papers: ["P3"] }],
  "econ-al": [{ unit: 1, name: "Price System & Micro", level: "AS", papers: ["P1", "P2"] }, { unit: 2, name: "Macro Policy & International Trade", level: "A2", papers: ["P3", "P4"] }]
};

window.MA_BANK = {
  "bio-ol": [
    { id: "bol-1", year: "2025", paper: "P1", topicTag: "Cells & Transport", type: "mcq", prompt: "Which feature distinguishes a plant cell from an animal cell in a light micrograph?", options: ["Cell membrane", "Mitochondria", "Chloroplast", "Ribosome"], answer: 2, markScheme: "[1] Chloroplast." },
    { id: "bol-2", year: "2024", paper: "P2", topicTag: "Cells & Transport", type: "short", prompt: "Name the passive process by which water moves across a partially permeable membrane.", keywords: ["osmosis"], markScheme: "[1] Osmosis down a water potential gradient." },
    { id: "bol-3", year: "2025", paper: "P2", topicTag: "Enzymes & Nutrition", type: "short", prompt: "Describe how high temperature reduces the rate of an enzyme-catalysed reaction.", keywords: ["active site", "denature", "shape"], markScheme: "[1] Active site changes shape; [1] substrate no longer fits." },
    { id: "bol-4", year: "2024", paper: "P6", topicTag: "Enzymes & Nutrition", type: "mcq", prompt: "Which reagent tests for reducing sugars when heated?", options: ["Iodine", "Biuret", "Benedict's", "DCPIP"], answer: 2, markScheme: "[1] Benedict's solution (brick-red precipitate)." },
    { id: "bol-5", year: "2025", paper: "P4", topicTag: "Respiration & Genetics", type: "short", prompt: "State the word equation for aerobic respiration.", keywords: ["glucose", "oxygen", "carbon dioxide", "water"], markScheme: "[1] glucose + oxygen -> carbon dioxide + water." },
    { id: "bol-6", year: "2023", paper: "P6", topicTag: "Respiration & Genetics", type: "short", prompt: "State one safety precaution when using a scalpel or microscope slide.", keywords: ["away", "cut", "gloves", "forceps"], markScheme: "[1] Cut away from fingers / use forceps." }
  ],
  "chem-ol": [
    { id: "col-1", year: "2025", paper: "P2", topicTag: "Stoichiometry & Moles", type: "short", prompt: "Calculate the mass in grams of 0.50 mol of NaOH (Mr = 40).", keywords: ["20", "20.0"], markScheme: "[1] m = n x Mr; [1] 20 g." },
    { id: "col-2", year: "2024", paper: "P1", topicTag: "Stoichiometry & Moles", type: "mcq", prompt: "What is the volume occupied by 0.25 mol of gas at r.t.p. (24 dm^3/mol)?", options: ["3 dm^3", "6 dm^3", "12 dm^3", "24 dm^3"], answer: 1, markScheme: "[1] 0.25 x 24 = 6 dm^3." },
    { id: "col-3", year: "2025", paper: "P1", topicTag: "Acids, Bases & Salts", type: "mcq", prompt: "Which reagent reacts with dilute sulfuric acid to form a soluble salt and water only?", options: ["Copper", "Silver nitrate", "Magnesium oxide", "Barium chloride"], answer: 2, markScheme: "[1] Basic oxide + acid -> salt + water." },
    { id: "col-4", year: "2024", paper: "P4", topicTag: "Acids, Bases & Salts", type: "short", prompt: "Which indicator turns pink/magenta in strong alkali and colourless in acid?", keywords: ["phenolphthalein"], markScheme: "[1] Phenolphthalein." },
    { id: "col-5", year: "2025", paper: "P2", topicTag: "Electrochemistry & Organic", type: "mcq", prompt: "At which electrode are cations discharged during electrolysis?", options: ["Anode", "Cathode", "Salt bridge", "Electrolyte"], answer: 1, markScheme: "[1] Cathode (negative electrode)." },
    { id: "col-6", year: "2024", paper: "P4", topicTag: "Electrochemistry & Organic", type: "short", prompt: "State the test and positive result for hydrogen gas.", keywords: ["squeaky", "pop", "lit splint"], markScheme: "[1] Lighted splint gives a squeaky pop." }
  ],
  "cs-ol": [
    { id: "cso-1", year: "2025", paper: "P1", topicTag: "Data Representation", type: "mcq", prompt: "What is the hexadecimal equivalent of denary 255?", options: ["EE", "F0", "FF", "1A"], answer: 2, markScheme: "[1] FF." },
    { id: "cso-2", year: "2024", paper: "P1", topicTag: "Data Representation", type: "short", prompt: "Name the lossless compression method that replaces repeated patterns with a count.", keywords: ["run-length", "rle"], markScheme: "[1] Run-length encoding (RLE)." },
    { id: "cso-3", year: "2025", paper: "P1", topicTag: "Networks & Security", type: "mcq", prompt: "Which protocol encrypts web traffic between browser and server?", options: ["FTP", "HTTP", "HTTPS", "SMTP"], answer: 2, markScheme: "[1] HTTPS (TLS/SSL)." },
    { id: "cso-4", year: "2024", paper: "P1", topicTag: "Networks & Security", type: "short", prompt: "State one benefit of using a MAC address filter on a router.", keywords: ["device", "unauthorised", "hardware", "access"], markScheme: "[1] Restricts access to known hardware devices." },
    { id: "cso-5", year: "2025", paper: "P2", topicTag: "Algorithms & Programming", type: "short", prompt: "State one difference between a syntax error and a logic error.", keywords: ["run", "compile", "output", "expected"], markScheme: "[1] Syntax prevents execution; logic runs with wrong output." },
    { id: "cso-6", year: "2024", paper: "P2", topicTag: "Algorithms & Programming", type: "mcq", prompt: "Which construct repeats instructions while a condition remains true?", options: ["Selection", "Iteration", "Assignment", "Declaration"], answer: 1, markScheme: "[1] Iteration (loop)." }
  ],
  "math-ol": [
    { id: "mol-1", year: "2025", paper: "P2", topicTag: "Quadratics & Algebra", type: "short", prompt: "Solve x^2 - 7x + 12 = 0.", keywords: ["3", "4"], markScheme: "[1] (x - 3)(x - 4) = 0; [1] x = 3 or 4." },
    { id: "mol-2", year: "2024", paper: "P4", topicTag: "Quadratics & Algebra", type: "mcq", prompt: "What is the axis of symmetry of y = (x - 5)^2 + 1?", options: ["x = -5", "x = 5", "y = 1", "x = 1"], answer: 1, markScheme: "[1] x = 5." },
    { id: "mol-3", year: "2025", paper: "P4", topicTag: "Coordinate Geometry & Bearings", type: "mcq", prompt: "Point B is on a bearing of 065° from A. What is the bearing of A from B?", options: ["115°", "245°", "295°", "155°"], answer: 1, markScheme: "[1] 65 + 180 = 245°." },
    { id: "mol-4", year: "2024", paper: "P2", topicTag: "Coordinate Geometry & Bearings", type: "short", prompt: "Find the gradient of the line joining (1, 2) and (5, 10).", keywords: ["2"], markScheme: "[1] (10 - 2) / (5 - 1) = 2." },
    { id: "mol-5", year: "2024", paper: "P4", topicTag: "Trigonometry & Mensuration", type: "short", prompt: "State the sine rule formula for side a in triangle ABC.", keywords: ["sin", "a/sin"], markScheme: "[1] a / sin A = b / sin B = c / sin C." },
    { id: "mol-6", year: "2025", paper: "P4", topicTag: "Trigonometry & Mensuration", type: "mcq", prompt: "What is the arc length of a sector with radius r and angle theta (degrees)?", options: ["2*pi*r", "(theta/360)*2*pi*r", "(theta/180)*pi*r^2", "pi*r^2"], answer: 1, markScheme: "[1] (theta/360) * 2*pi*r." }
  ],
  "phys-ol": [
    { id: "pol-1", year: "2025", paper: "P1", topicTag: "Motion, Forces & Energy", type: "mcq", prompt: "Which area on a speed-time graph represents distance travelled?", options: ["Gradient", "Area under graph", "y-intercept", "Peak height"], answer: 1, markScheme: "[1] Area under graph." },
    { id: "pol-2", year: "2024", paper: "P4", topicTag: "Motion, Forces & Energy", type: "short", prompt: "State Newton's second law as an equation.", keywords: ["f=ma", "f = ma"], markScheme: "[1] F = ma." },
    { id: "pol-3", year: "2025", paper: "P2", topicTag: "Thermal Physics & Waves", type: "mcq", prompt: "Which wave phenomenon proves waves can bend around obstacles?", options: ["Reflection", "Refraction", "Diffraction", "Polarisation"], answer: 2, markScheme: "[1] Diffraction." },
    { id: "pol-4", year: "2024", paper: "P6", topicTag: "Thermal Physics & Waves", type: "short", prompt: "State one way to reduce heat loss by convection from a beaker of hot water.", keywords: ["lid", "cover"], markScheme: "[1] Put a lid/cover on the beaker." },
    { id: "pol-5", year: "2025", paper: "P4", topicTag: "Electricity & Magnetism", type: "short", prompt: "Calculate the power of a 230 V appliance carrying 2.0 A.", keywords: ["460"], markScheme: "[1] P = VI = 460 W." },
    { id: "pol-6", year: "2024", paper: "P1", topicTag: "Electricity & Magnetism", type: "mcq", prompt: "In a series circuit with two identical lamps, each lamp receives:", options: ["Full supply voltage", "Half supply voltage", "Zero current", "Double current"], answer: 1, markScheme: "[1] Voltage divides equally." }
  ],
  "bus-ol": [
    { id: "buo-1", year: "2025", paper: "P1", topicTag: "Business Activity", type: "short", prompt: "Explain one reason why a sole trader might form a partnership.", keywords: ["capital", "skills", "workload", "share"], markScheme: "[1] Shared capital or workload." },
    { id: "buo-2", year: "2024", paper: "P2", topicTag: "Marketing & Operations", type: "mcq", prompt: "Which pricing strategy sets a low initial price to enter a market quickly?", options: ["Price skimming", "Penetration pricing", "Cost-plus", "Predatory"], answer: 1, markScheme: "[1] Penetration pricing." },
    { id: "buo-3", year: "2025", paper: "P2", topicTag: "Finance & HR", type: "short", prompt: "State one on-the-job training method.", keywords: ["job rotation", "mentoring", "shadowing", "coaching"], markScheme: "[1] Job rotation / shadowing / mentoring." }
  ],
  "acc-ol": [
    { id: "aco-1", year: "2025", paper: "P1", topicTag: "Double Entry & Ledgers", type: "mcq", prompt: "Which item is a capital expenditure?", options: ["Repairs to van", "Fuel for delivery", "Purchase of delivery van", "Insurance renewal"], answer: 2, markScheme: "[1] Non-current asset purchase." },
    { id: "aco-2", year: "2025", paper: "P2", topicTag: "Financial Statements", type: "short", prompt: "State the formula for gross profit margin.", keywords: ["gross profit", "revenue"], markScheme: "[1] (Gross profit / Revenue) x 100." },
    { id: "aco-3", year: "2024", paper: "P2", topicTag: "Verification & Ratios", type: "mcq", prompt: "Which error is NOT revealed by a trial balance?", options: ["Addition error", "Single-sided entry", "Error of omission", "Posting to wrong side"], answer: 2, markScheme: "[1] Error of omission." }
  ],
  "econ-ol": [
    { id: "eco-1", year: "2025", paper: "P1", topicTag: "Basic Economic Problem", type: "short", prompt: "Define opportunity cost.", keywords: ["next best", "alternative", "foregone"], markScheme: "[1] Next best alternative foregone." },
    { id: "eco-2", year: "2025", paper: "P1", topicTag: "Market Forces & Elasticity", type: "mcq", prompt: "A tax on cigarettes raises high tax revenue because demand is:", options: ["Price elastic", "Price inelastic", "Unit elastic", "Zero-income"], answer: 1, markScheme: "[1] Price inelastic." },
    { id: "eco-3", year: "2025", paper: "P2", topicTag: "Macroeconomy & Trade", type: "short", prompt: "State one cause of demand-pull inflation.", keywords: ["spending", "demand", "money supply", "exports"], markScheme: "[1] Aggregate demand exceeding capacity." }
  ],
  "bio-al": [
    { id: "bal-1", year: "2025", level: "AS", paper: "P1", topicTag: "Cell Structure & Membranes", type: "short", prompt: "Outline the fluid mosaic model of the cell surface membrane.", keywords: ["phospholipid", "bilayer", "proteins"], markScheme: "[1] Phospholipid bilayer; [1] mobile proteins." },
    { id: "bal-2", year: "2024", level: "AS", paper: "P2", topicTag: "Biological Molecules & Enzymes", type: "mcq", prompt: "Which bond joins amino acids in a polypeptide chain?", options: ["Glycosidic", "Ester", "Peptide", "Phosphodiester"], answer: 2, markScheme: "[1] Peptide bond." },
    { id: "bal-3", year: "2024", level: "A2", paper: "P4", topicTag: "Genetics, Energy & Homeostasis", type: "mcq", prompt: "Where does the link reaction occur in a eukaryotic cell?", options: ["Cytoplasm", "Mitochondrial matrix", "Inner membrane", "Intermembrane space"], answer: 1, markScheme: "[1] Mitochondrial matrix." }
  ],
  "chem-al": [
    { id: "cal-1", year: "2025", level: "AS", paper: "P1", topicTag: "Atomic Structure & Bonding", type: "short", prompt: "Define first ionisation energy.", keywords: ["mole", "gaseous", "electron"], markScheme: "[1] Energy per mole to remove 1e- from gaseous atoms." },
    { id: "cal-2", year: "2025", level: "AS", paper: "P2", topicTag: "Energetics, Kinetics & Equilibria", type: "mcq", prompt: "Which factor changes the numerical value of Kc?", options: ["Pressure", "Concentration", "Catalyst", "Temperature"], answer: 3, markScheme: "[1] Temperature." },
    { id: "cal-3", year: "2024", level: "A2", paper: "P4", topicTag: "Organic Synthesis & Analysis", type: "short", prompt: "State the reagent and condition to convert a nitrile into a carboxylic acid.", keywords: ["reflux", "acid", "dilute", "heat"], markScheme: "[1] Heat under reflux with dilute acid." }
  ],
  "cs-al": [
    { id: "csa-1", year: "2025", level: "AS", paper: "P1", topicTag: "Information Representation & Hardware", type: "short", prompt: "Explain the role of the Memory Address Register (MAR) during fetch.", keywords: ["address", "memory", "instruction"], markScheme: "[1] Holds address of instruction/data." },
    { id: "csa-2", year: "2024", level: "A2", paper: "P3", topicTag: "Algorithm Design & ADTs", type: "mcq", prompt: "Which data structure operates on a LIFO principle?", options: ["Queue", "Stack", "Linked list", "Binary tree"], answer: 1, markScheme: "[1] Stack." }
  ],
  "math-al": [
    { id: "mal-1", year: "2025", level: "AS", paper: "P1", topicTag: "Pure Maths: Quadratics & Functions", type: "short", prompt: "State the discriminant condition for two distinct real roots.", keywords: ["b^2-4ac", "0", "greater"], markScheme: "[1] b^2 - 4ac > 0." },
    { id: "mal-2", year: "2024", level: "A2", paper: "P3", topicTag: "Calculus & Differential Equations", type: "mcq", prompt: "What is d/dx (ln(3x))?", options: ["1/(3x)", "3/x", "1/x", "ln(3)/x"], answer: 2, markScheme: "[1] 1/x." },
    { id: "mal-3", year: "2024", level: "A2", paper: "P5", topicTag: "Probability & Statistics", type: "short", prompt: "State the condition for two events A and B to be independent.", keywords: ["p(a)*p(b)", "product"], markScheme: "[1] P(A and B) = P(A)P(B)." }
  ],
  "phys-al": [
    { id: "pal-1", year: "2025", level: "AS", paper: "P2", topicTag: "Kinematics, Dynamics & Materials", type: "short", prompt: "Define impulse in terms of force and time.", keywords: ["force", "time", "momentum"], markScheme: "[1] Force x time = change in momentum." },
    { id: "pal-2", year: "2025", level: "AS", paper: "P2", topicTag: "Waves, Electricity & Quantum", type: "mcq", prompt: "Photon energy E is directly proportional to:", options: ["Wavelength", "Frequency", "Amplitude", "Speed"], answer: 1, markScheme: "[1] E = hf." },
    { id: "pal-3", year: "2024", level: "A2", paper: "P4", topicTag: "Fields & Medical Physics", type: "mcq", prompt: "Gravitational field strength g inside a uniform hollow sphere is:", options: ["Maximum", "Equal to surface g", "Zero", "Infinite"], answer: 2, markScheme: "[1] Zero." }
  ],
  "bus-al": [
    { id: "bua-1", year: "2025", level: "AS", paper: "P1", topicTag: "Enterprise & Marketing", type: "short", prompt: "Explain one limitation of sales forecasting using time-series data.", keywords: ["past", "unforeseen", "competitor", "trend"], markScheme: "[1] Assumes past trends co
