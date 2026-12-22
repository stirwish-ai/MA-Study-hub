const PACK_IDS = ["ey-lit","ey-num","ey-env","pri-eng","pri-math","pri-sci","pri-sst","pri-lang","ls-sci","ls-hum","bio-ol","chem-ol","cs-ol","math-ol","phys-ol","bus-ol","acc-ol","econ-ol","bio-al","chem-al","cs-al","math-al","phys-al","bus-al","acc-al","econ-al"];
const YEARS = ["2021","2022","2023","2024","2025","2026"];
const PAPERS = ["P1","P2","P4","P6"];
const TOPICS = {
  "ey-lit":["Phonics","Vowels","Sight Words","Rhymes"], "ey-num":["Counting","Shapes","Patterns","Compare"], "ey-env":["Body","Seasons","Animals","Nature"],
  "pri-eng":["Grammar","Reading","Spelling","Writing"], "pri-math":["Place Value","Fractions","Add/Sub","Time"], "pri-sci":["Living","Materials","Light","Sound"],
  "pri-sst":["Maps","Community","History","Helpers"], "pri-lang":["Reading","Vocab","Stories","Basics"], "ls-sci":["Cells","Reactions","Forces","Energy"],
  "ls-hum":["Geography","History","Civics","Trade"], "bio-ol":["Cells","Enzymes","Transport","Respiration","Genetics"],
  "chem-ol":["Moles","Acids & Alkalis","Electrolysis","Organic","Rates"], "cs-ol":["Binary","Networks","Logic","Algorithms","Trace"],
  "math-ol":["Quadratics","Bearings","Trig","Graphs","Mensuration"], "phys-ol":["Forces","Motion","Waves","Electricity","Thermal"],
  "bus-ol":["Enterprise","Marketing","Operations","Finance","HR"], "acc-ol":["Ledgers","Trial Balance","Income","SOFP","Ratios"],
  "econ-ol":["Scarcity","Elasticity","Market","Inflation","Trade"], "bio-al":["Membranes","Enzymes","DNA","Immunity","Homeostasis"],
  "chem-al":["Atomic","Energetics","Equilibria","Carbonyls","Polymers"], "cs-al":["Floating Point","ADTs","Recursion","OOP","Protocols"],
  "math-al":["Functions","Calculus","Vectors","Stats","Probability"], "phys-al":["Kinematics","Quantum","Fields","Capacitors","Nuclear"],
  "bus-al":["Strategy","Budgets","Forecasts","Ethics","Global"], "acc-al":["Manufacturing","Standard Cost","Investment","Partnerships","IFRS"]
};
const bank = {};
for (const id of PACK_IDS) {
  const ts = TOPICS[id] || ["Core Topic 1","Core Topic 2","Core Topic 3"], qs = [];
  for (let i = 1; i <= 72; i++) {
    const year = YEARS[i % YEARS.length], paper = id.startsWith("ey-") ? "EY" : PAPERS[i % PAPERS.length], topicTag = ts[i % ts.length];
    if (i % 3 !== 0) {
      const ans = i % 4;
      qs.push({ id:`${id}-q${i}`, year, paper, topicTag, draft:true, type:"mcq", prompt:`[${year} ${paper}] ${topicTag} #${i}: Pick the best answer.`, options:[0,1,2,3].map((x)=>x===ans?`${topicTag} (Correct)`:`Choice ${x+1} (${year})`), answer:ans, markScheme:`Practice bank: review ${topicTag}.` });
    } else {
      const kw = topicTag.toLowerCase().split(/\s+/)[0];
      qs.push({ id:`${id}-q${i}`, year, paper, topicTag, draft:true, type:"short", prompt:`[${year} ${paper}] ${topicTag} #${i}: Give one key term.`, keywords:[kw,"key"], markScheme:`Practice bank: accept ${topicTag}.` });
    }
  }
  bank[id] = qs;
}
console.log("window.MA_BANK = " + JSON.stringify(bank, null, 2) + ";");
