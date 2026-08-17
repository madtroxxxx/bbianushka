const subjects = [
  {id:"fra", type:"Elective", title:"Financial Reporting & Analysis", short:"Corporate Banking & Insurance", credits:3, modules:[
    ["Final Accounts of Banking Company","Banking Regulation Act provisions, statutory reserves, CRR/SLR, bills purchased and discounted, NPA classification and provisioning."],
    ["Final Accounts of Insurance Company","Preparation and presentation of insurance company final accounts and accounting policies in annual reports."],
    ["Final Accounts of Companies","Companies Act provisions, financial statements and important adjustments including depreciation, provisions, dividends, bad debts and unrecorded transactions."],
    ["Cash Flow Analysis & Ethics","AS 3 indirect method, ethical behaviour, law, corporate governance, CSR, IFAC ethics and effects of unethical financial reporting."],
    ["Introduction to IFRS","IFRS 1 first-time adoption and IFRS 2 share-based payment, including recognition, measurement and disclosure."]
  ]},
  {id:"audit", type:"Elective", title:"Auditing - I", short:"Audit planning, internal control, vouching & verification", credits:3, modules:[
    ["Introduction to Auditing","Financial statements, users, objectives, opinion, frauds/errors, limitations, principles of audit and types of audit."],
    ["Audit Planning, Procedures & Documentation","Audit planning, audit programme, working papers, permanent/temporary files and audit notebook."],
    ["Auditing Techniques & Internal Audit","Test checking, audit sampling, internal control, internal check and internal audit."],
    ["Vouching","Audit of income and expenditure including sales, purchases, salaries, rent, insurance, interest and advertising."],
    ["Verification","Verification of assets and liabilities such as debtors, stocks, investments, patents, plant, property, loans and contingent liabilities."]
  ]},
  {id:"strategy", type:"Elective", title:"Strategic Management", short:"Strategy, environment, implementation & control", credits:3, modules:[
    ["Strategic Management Overview","Definitions, strategic decisions, levels, process, principles, elements and models."],
    ["Strategic Management Environment","Political, social, technological, competitive, national/global environment, environmental scanning and SWOT."],
    ["Levels of Strategies & Analysis","Corporate strategies including concentration, integration, diversification, internationalization, digitization and strategic choice."],
    ["Strategy Activation & Implementation","Implementation process, barriers and structural, behavioural and functional models."],
    ["Strategic Evaluation & Control","Standards, benchmarking, gap analysis, evaluation barriers, strategic control systems and techniques."]
  ]},
  {id:"fsm", type:"Elective", title:"Financial Services Management", short:"Mutual funds, factoring, derivatives, finance & depositories", credits:3, modules:[
    ["Introduction to Financial Services","Classification, scope, fund/non-fund activities, innovation, financial products, merchant banking and challenges."],
    ["Mutual Funds, Factoring & Forfeiting","MF structure/classification, AMFI, NAV, factoring operations and types, forfaiting, costs and benefits."],
    ["Securitisation & Derivatives","Debt securitisation, participants and structure; forwards, futures, options and swaps."],
    ["Housing & Consumer Finance","Housing finance industry, NHB, HFC guidelines, consumer finance, pricing, marketing, insurance and credit scoring."],
    ["Depositories & Pledge","Depository system, legal framework, NSDL, services, pledge/hypothecation and related procedures."]
  ]},
  {id:"ethics", type:"Elective", title:"Business Ethics & Corporate Governance", short:"Ethics, governance, CSR and global issues", credits:3, modules:[
    ["Introduction to Business Ethics","Meaning, nature, moral vs ethics, types, importance and functional ethics."],
    ["Ethical Theories in Business","Utilitarianism, deontology, virtue ethics, Gandhian trusteeship and ethical issues in business functions."],
    ["Corporate Governance","Conceptual framework, business ethics, stakeholder/stewardship/agency theories, Indian model, transparency and accountability."],
    ["Corporate Governance in India","Historical perspective, board/auditor roles, SEBI, disclosures, CSR, family business and professionalization."],
    ["Global Scenario","Ethics in global economy, corruption, bank/insurance/financial institution scams and measures to prevent fraud."]
  ]},
  {id:"actuarial", type:"Elective", title:"Actuarial Analysis in Banking & Insurance", short:"Probability, models, mortality, contingencies & statistics", credits:3, modules:[
    ["Probability & Mathematical Statistics","Probability, Bayes theorem, random variables, distributions, expected value, variance, CLT, sampling, confidence intervals and hypothesis tests."],
    ["Models","Actuarial modelling, stochastic processes, Markov chains/processes, survival models and lifetime distribution estimation."],
    ["Mortality Model","Binomial mortality model, estimation of probability of death, transition intensities and graduation."],
    ["Contingencies","Assurance and annuity contracts, present values, means and variances under different payment assumptions."],
    ["Statistical Methods","Decision theory, loss distributions, deductibles, retention limits and proportional/excess-of-loss reinsurance."]
  ]},
  {id:"ibf", type:"Core", title:"International Banking & Finance", short:"International finance, capital markets, FX, risk & banking operations", credits:4, modules:[
    ["Fundamentals of International Finance","Scope, balance of payments, currency convertibility, international monetary systems and exchange-rate systems."],
    ["International Capital Markets","FDI/FPI/FII, eurocurrency markets, offshore banking, GDR/ADR/IDR, international bonds, FCCB/FCN and participatory notes."],
    ["Foreign Exchange Markets","Indian FX market, FEMA/FEDAI, dealing room operations, exchange-rate quotations, cross rates, arbitrage and forward-rate calculations."],
    ["Risk Management","Transaction/translation/economic risk, bank risks, hedging and FX forwards, futures, swaps and options."],
    ["International Banking Operations","Correspondent banking, payment systems, NRI accounts, export/import finance, letters of credit, guarantees, loan syndication and international lending."]
  ]},
  {id:"research", type:"AEC", title:"Research Methodology", short:"Research design, data, analysis, statistics & reporting", credits:4, modules:[
    ["Introduction to Research","Meaning, objectives, types, research process, good research, hypothesis, research design and probability/non-probability sampling."],
    ["Data Collection & Processing","Primary/secondary data, observation, experiments, interviews, surveys, questionnaire design and scaling techniques."],
    ["Data Analysis & Interpretation","Editing, coding, tabulation, descriptive analysis and hypothesis testing including t-test, ANOVA, F-test, chi-square and paired sample test."],
    ["Advanced Statistical Techniques","Correlation, regression, factor analysis, cluster analysis, discriminant analysis and multidimensional scaling."],
    ["Research Report","Meaning, importance, structure, types, process and essentials of a good research report."]
  ]}
];

const pyqs = [
  ["International Banking & Finance","2026 / 2025 / 2024","Core paper","https://www.munotes.in/question-papers/BCom-in-Banking-and-Insurance-BCBI/Sem-V/March-2026/"],
  ["Research Methodology","2026 / 2025 / 2024","AEC paper","https://www.munotes.in/question-papers/BCom-in-Banking-and-Insurance-BCBI/Sem-V/March-2026/"],
  ["Financial Reporting & Analysis","2026 / 2025 / 2024","Elective","https://www.munotes.in/question-papers/BCom-in-Banking-and-Insurance-BCBI/Sem-V/March-2026/"],
  ["Auditing - I","2026 / 2025 / 2024","Elective","https://www.munotes.in/question-papers/BCom-in-Banking-and-Insurance-BCBI/Sem-V/March-2026/"],
  ["Financial Services Management","2026 / 2025 / 2024","Elective","https://www.munotes.in/question-papers/BCom-in-Banking-and-Insurance-BCBI/Sem-V/March-2026/"],
  ["Strategic Management","2026 / 2025 / 2024","Elective","https://www.munotes.in/question-papers/BCom-in-Banking-and-Insurance-BCBI/Sem-V/March-2026/"]
];

function renderSubjects(filter=""){
  const grid=document.getElementById("subjectGrid");
  grid.innerHTML=subjects.filter(s=>(s.title+" "+s.short).toLowerCase().includes(filter.toLowerCase())).map(s=>`
    <article class="subject-card">
      <span class="tag">${s.type}</span>
      <h3>${s.title}</h3>
      <p>${s.short}</p>
      <div class="credits"><span>Credits</span><b>${s.credits}</b></div>
    </article>`).join("");
}
function renderSyllabus(){
  const f=document.getElementById("syllabusFilter").value;
  document.getElementById("syllabusList").innerHTML=subjects.filter(s=>f==="all"||s.type.toLowerCase()===f).map((s,i)=>`
    <div class="syllabus-item">
      <button class="syllabus-title" onclick="toggleUnit(${i})">
        <strong>${s.title}</strong><span>${s.type} • ${s.credits} credits　⌄</span>
      </button>
      <div class="unit-wrap" id="unit-${i}">
        ${s.modules.map((m,j)=>`<div class="unit"><h4>Module ${j+1}: ${m[0]}</h4><p>${m[1]}</p></div>`).join("")}
      </div>
    </div>`).join("");
}
function toggleUnit(i){document.getElementById("unit-"+i).classList.toggle("open")}
function renderPYQ(){
  document.getElementById("pyqGrid").innerHTML=pyqs.map(p=>`
    <article class="pyq-card"><h3>${p[0]}</h3><p>${p[1]} • ${p[2]}</p><a href="${p[3]}" target="_blank" rel="noopener">Open paper collection ↗</a></article>`).join("");
}
function renderChecklist(){
  const items=["Complete syllabus once","Revise important definitions","Finish 3+ years of PYQs","Practice numerical/practical questions","Prepare short notes & differences","Do one timed mock paper","Final formula/keyword revision"];
  const el=document.getElementById("checklist");
  el.innerHTML=items.map((x,i)=>`<label class="check"><input type="checkbox" data-check="${i}"> ${x}</label>`).join("");
  document.querySelectorAll("[data-check]").forEach(c=>{c.checked=localStorage.getItem("check"+c.dataset.check)==="1";c.addEventListener("change",()=>localStorage.setItem("check"+c.dataset.check,c.checked?"1":"0"))});
}
function renderGrades(){
  const el=document.getElementById("gradeInputs");
  el.innerHTML=Array.from({length:6},(_,i)=>`<input type="number" min="0" max="10" step=".1" placeholder="Paper ${i+1}" aria-label="Paper ${i+1} grade point">`).join("");
  el.querySelectorAll("input").forEach(x=>x.addEventListener("input",calc));
}
function calc(){
  const vals=[...document.querySelectorAll("#gradeInputs input")].map(x=>Number(x.value)).filter(x=>x>0);
  document.getElementById("cgpaResult").textContent=vals.length?(vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(2):"0.00";
}
document.getElementById("subjectSearch").addEventListener("input",e=>renderSubjects(e.target.value));
document.getElementById("syllabusFilter").addEventListener("change",renderSyllabus);
document.getElementById("themeBtn").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("dark",document.body.classList.contains("dark")?"1":"0")});
if(localStorage.getItem("dark")==="1")document.body.classList.add("dark");
renderSubjects();renderSyllabus();renderPYQ();renderChecklist();renderGrades();

const links=[...document.querySelectorAll(".sidebar a")];
const sections=links.map(a=>document.querySelector(a.getAttribute("href"))).filter(Boolean);
window.addEventListener("scroll",()=>{let current=sections[0];sections.forEach(s=>{if(window.scrollY>=s.offsetTop-130)current=s});links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+current.id))});

const motivationQuotes = [
  "You don't have to be perfect. Just keep going — one page, one topic, one step at a time.",
  "Anushka, your future self will thank you for the effort you make today. Keep going. 💜",
  "Small progress every day becomes a big result on exam day. You can do this! ✨",
  "Don't count the pages left. Count every page you finish. You're getting closer.",
  "Believe in yourself. One difficult chapter does not decide your result.",
  "Study with confidence, revise with patience, and walk into the exam knowing you prepared. 🌟",
  "Your dreams deserve your consistency. Keep studying, Anushka — you've got this! 💪",
  "When it feels hard, remember why you started. One more topic. One more step."
];
let quoteIndex=0;
document.getElementById("newQuote").addEventListener("click",()=>{
  quoteIndex=(quoteIndex+1)%motivationQuotes.length;
  document.getElementById("motivationQuote").textContent=motivationQuotes[quoteIndex];
});

const aiAnswers = [
  {keys:["foreign exchange","fx","exchange risk"], answer:"Foreign exchange risk is the possibility of loss due to changes in currency exchange rates. For exams, remember: transaction risk, translation risk and economic risk. Hedging tools include forwards, futures, options and swaps."},
  {keys:["research methodology","research"], answer:"Research methodology is the systematic approach used to conduct research. Remember the flow: identify problem → review literature → objectives/hypothesis → research design → sampling → data collection → analysis → interpretation → report."},
  {keys:["npa","non performing"], answer:"NPA means Non-Performing Asset. In banking, it refers to a loan/advance where income or principal repayment remains overdue according to applicable regulatory norms. For exams, learn classification, provisioning and impact on bank financial statements."},
  {keys:["mutual fund"], answer:"A mutual fund pools money from investors and invests it in securities according to a stated objective. Important exam points: NAV, AMC, trustees, sponsor, types of schemes, AMFI and advantages/limitations."},
  {keys:["auditing","vouching"], answer:"Vouching means checking documentary evidence supporting transactions recorded in the books. Key areas include purchases, sales, salaries, rent, insurance, interest and advertising."},
  {keys:["strategic management","swot"], answer:"SWOT stands for Strengths, Weaknesses, Opportunities and Threats. It helps analyse internal strengths/weaknesses and external opportunities/threats before making strategic decisions."},
  {keys:["motivate","motivation"], answer:"Anushka, don't wait to feel motivated before studying. Start with just 20 minutes. Finish one small topic, take a short break, then continue. Consistency beats last-minute pressure. 💜"},
  {keys:["exam","study"], answer:"For exam preparation: first complete the syllabus, then solve PYQs, mark repeated questions, revise definitions and differences, practise long answers, and do at least one timed paper."}
];
function askStudyAI(){
  const input=document.getElementById("aiQuestion");
  const q=input.value.trim();
  if(!q)return;
  const chat=document.getElementById("aiChat");
  chat.insertAdjacentHTML("beforeend",`<div class="user-msg">${q.replace(/[<>&]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[c]))}</div>`);
  const lower=q.toLowerCase();
  let answer="I can help with TYBBI Sem 5 topics, syllabus, revision and exam preparation. Try asking about International Banking & Finance, Research Methodology, Auditing, Financial Reporting, Strategic Management, Financial Services, Business Ethics or Actuarial Analysis.";
  const found=aiAnswers.find(x=>x.keys.some(k=>lower.includes(k)));
  if(found)answer=found.answer;
  setTimeout(()=>{chat.insertAdjacentHTML("beforeend",`<div class="ai-msg">${answer}</div>`);chat.scrollTop=chat.scrollHeight},250);
  input.value="";
}
document.getElementById("askAI").addEventListener("click",askStudyAI);
document.getElementById("aiQuestion").addEventListener("keydown",e=>{if(e.key==="Enter")askStudyAI()});
