export type ProjectKind = "Power BI" | "Excel" | "SQL" | "Report";

export interface ProjectItem {
  id: string;
  title: string;
  kind: ProjectKind;
  desc: string;
  tags: string[];
  metric: string;
  period: string;
  client: string;
  problem: string;
  approach: string;
  impact: string[];
  snippetLabel: string;
  snippetCode: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  location: string;
  points: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  recipient?: string;
  image?: string;
  link?: string;
  skills: string[];
  learnings: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  year: string;
  score: string;
  focus: string;
}

export const profile: {
  name: string;
  role: string;
  secondaryRole: string;
  summary: string;
  email: string;
  phone: string;
  linkedin: string;
  github?: string;
  credly?: string;
  location: string;
} = {
  name: "Vishal Kumar",
  role: "Data Analyst",
  secondaryRole: "& AI Trainer",
  summary:
    "Results-driven Data Analytics professional with 3+ years of experience in MIS reporting, data management, impact assessment, and stakeholder communication within the NGO and foundation sector. Proficient in MS Excel, Power BI, PostgreSQL, and AI-assisted analytics workflows.",
  email: "Vishalkumarjarwal99@gmail.com",
  phone: "+91-9968200379",
  linkedin: "https://www.linkedin.com/in/vishal-kumar-43769328b",
  github: "https://github.com/vishalkumardataanalyts",
  credly: "https://www.credly.com/users/vishal-kumar.09ce8f06",
  location: "Delhi – 110007, India",
};

export const stats = [
  { label: "Years of Experience", value: 3, suffix: "+" },
  { label: "MIS & Impact Reports", value: 120, suffix: "+" },
  { label: "Verified Certifications", value: 11, suffix: "" },
  { label: "Data & Reporting Accuracy", value: 99, suffix: "%" },
];

export const skills = [
  "Advanced Excel",
  "Power BI",
  "PostgreSQL",
  "Power Query",
  "Power Pivot",
  "MIS Reporting",
  "Python & Pandas",
  "DAX Modeling",
  "KPI Tracking",
  "Data Cleaning",
  "AI Automation",
  "Program Analytics",
];

export const skillBars = [
  { name: "Microsoft Excel (Advanced, Macros, 365 & Nested Functions)", level: 96 },
  { name: "MIS Reporting, KPI Tracking & Impact Dashboards", level: 95 },
  { name: "Power Query, Power Pivot & Data Modeling", level: 94 },
  { name: "Power BI (Multi-Source Dashboards & DAX)", level: 90 },
  { name: "PostgreSQL (Joins, Window Functions & Queries)", level: 88 },
  { name: "AI Workflows & Python (Pandas, NumPy, Automation)", level: 86 },
];

export const projects: ProjectItem[] = [
  {
    id: "placement-rate-pbix",
    title: "Student Placement & Cohort Analytics",
    kind: "Power BI",
    desc: "Multi-source Power BI dashboard tracking student enrollment, attendance, skill-gap evaluations, and company placement conversions across training centres.",
    tags: ["Power BI", "Power Query", "Data Modeling", "PostgreSQL"],
    metric: "Improved placement tracking visibility",
    period: "2026",
    client: "NGO Skilling & Livelihood Programs",
    problem:
      "Centre leads tracked attendance, assessments, and employer interviews in separate sheets, delaying intervention for cohorts needing mock-interview support.",
    approach:
      "Integrated attendance, assessment scores, and recruiter placement sheets using Power Query and relational data modeling into an interactive multi-page Power BI view.",
    impact: [
      "Unified weekly student tracking, placement sheets, and centre KPIs in one live view",
      "Highlighted technical skill gaps early so trainers could tailor interview prep sessions",
      "Streamlined recruiter coordination and HR follow-up across multiple batches",
    ],
    snippetLabel: "DAX Measure",
    snippetCode: `Placement Conversion % :=
DIVIDE(
  CALCULATE(DISTINCTCOUNT(Placements[StudentID]), Placements[OfferStatus] = "Placed"),
  DISTINCTCOUNT(Enrollments[StudentID]),
  0
)`,
  },
  {
    id: "automated-mis-suite",
    title: "Dynamic MIS & AI-Assisted Excel Suite",
    kind: "Excel",
    desc: "Automated multi-sheet Excel reporting system built with Power Query, Power Pivot, Macros, and AI productivity workflows for zero-delay MIS briefs.",
    tags: ["Advanced Excel", "Power Pivot", "Macros", "AI Workflows"],
    metric: "Zero-delay weekly & monthly MIS reporting",
    period: "2025",
    client: "Centre Operations & Donors",
    problem:
      "Consolidating weekly student attendance, monthly centre budgets, and course progression across batches required hours of repetitive manual formula updates.",
    approach:
      "Designed structured data models with Power Query ETL, Excel Macros, nested 365 dynamic arrays, and AI-assisted formula workflows.",
    impact: [
      "Automated recurring attendance, batch progression, and monthly budget summaries",
      "Reduced manual consolidation errors and ensured consistent reporting across batches",
      "Trained learners and staff to replicate dynamic business dashboards independently",
    ],
    snippetLabel: "Excel 365 Dynamic Formula",
    snippetCode: `=LET(
  activeBatch, FILTER(Tracker[PlacementStatus], (Tracker[Batch]=B2)*(Tracker[Attendance]>=0.75)),
  IFERROR(ROWS(activeBatch), 0)
)`,
  },
  {
    id: "postgresql-student-db",
    title: "PostgreSQL Training & Assessment Queries",
    kind: "SQL",
    desc: "Structured PostgreSQL database schema and analytical query layer connected directly to Power BI for real-world cohort and placement reporting.",
    tags: ["PostgreSQL", "Window Functions", "Joins", "BI Sync"],
    metric: "10+ partner centres synced cleanly",
    period: "2025",
    client: "Assessment & Impact Team",
    problem:
      "Large multi-centre assessment datasets needed strict validation and clean relational joins before feeding executive dashboards and impact reports.",
    approach:
      "Implemented PostgreSQL queries using SELECT, GROUP BY, ORDER BY, window functions, and schema maintenance connected directly to Power BI.",
    impact: [
      "Resolved cross-partner certification discrepancies prior to monthly leadership audits",
      "Enabled instant cohort ranking and attendance-to-outcome correlation queries",
      "Used as a hands-on live curriculum lab for Data Analytics trainees",
    ],
    snippetLabel: "PostgreSQL Window Query",
    snippetCode: `SELECT
  batch_id,
  student_id,
  assessment_score,
  RANK() OVER (PARTITION BY batch_id ORDER BY assessment_score DESC) AS batch_rank
FROM cohort_assessments
WHERE status = 'Completed';`,
  },
  {
    id: "impact-assessment-report",
    title: "Donor & Partner Impact Evaluation Pack",
    kind: "Report",
    desc: "End-to-end impact evaluation reports, success stories, and visual case studies summarizing skilling outcomes for donors and leadership.",
    tags: ["Impact Analytics", "Data Storytelling", "Presentations"],
    metric: "10+ tie-up partner centres audited",
    period: "2024",
    client: "NGO Leadership & Donors",
    problem:
      "Raw assessment scores and expense logs needed to be translated into clear, donor-ready impact narratives and actionable insights.",
    approach:
      "Cleaned and audited large assessment datasets, verified certification outcomes, and crafted structured visual reports, newsletters, and leadership decks.",
    impact: [
      "Delivered actionable assessment insights across 10+ tie-up partner centres",
      "Maintained zero-delay certification documentation and weekly expense accuracy",
      "Strengthened partner alignment through clear data-backed storytelling",
    ],
    snippetLabel: "Validation Check",
    snippetCode: `Accuracy Rate = (Verified_Records - Discrepancy_Flags) / Total_Submitted_Records`,
  },
  {
    id: "ai-excel-productivity",
    title: "AI-Powered Data & Content Workflows",
    kind: "Excel",
    desc: "Practical automation toolkit combining ChatGPT, Claude, Gemini, and Copilot 365 with Excel and Google Sheets for faster MIS generation.",
    tags: ["AI Automation", "Copilot 365", "Google Sheets", "Excel"],
    metric: "Faster formula & report turnaround",
    period: "2026",
    client: "Training Batches & Operations",
    problem:
      "Analysts and trainees spent excessive time writing repetitive cleaning scripts, email updates, and complex nested spreadsheet logic from scratch.",
    approach:
      "Integrated AI prompt templates and connectors into spreadsheet and email workflows to generate formulas, summarize tables, and draft stakeholder updates.",
    impact: [
      "Trained multi-batch learners on practical AI-assisted Excel & MIS productivity",
      "Accelerated routine stakeholder communication and placement follow-up emails",
      "Standardized prompt patterns for data cleaning and dashboard narrative summaries",
    ],
    snippetLabel: "AI Workflow Pattern",
    snippetCode: `Input: Clean CSV Export -> AI Formula & Anomaly Check -> Power Query Refresh -> Executive Brief`,
  },
  {
    id: "brand-visibility-tracker",
    title: "University Outreach & Mobilization Tracker",
    kind: "Report",
    desc: "Structured data collection and reporting framework tracking student mobilization, college connections, and campaign engagement metrics.",
    tags: ["MIS Tracking", "Google Sheets", "KPI Analysis"],
    metric: "End-to-end enrollment pipeline tracked",
    period: "2024",
    client: "Mobilization & Admissions",
    problem:
      "Campus outreach campaigns and student document verification lacked unified tracking from initial inquiry through batch enrollment.",
    approach:
      "Built a structured funnel tracker monitoring university campaigns, student follow-ups, document verification, and batch formation.",
    impact: [
      "Tracked engagement outcomes across college outreach and brand visibility drives",
      "Simplified end-to-end enrollment coordination across multiple simultaneous batches",
      "Improved visibility into inquiry-to-enrollment conversion rates",
    ],
    snippetLabel: "Funnel Metric",
    snippetCode: `Enrollment Yield % = Enrolled_Verified_Students / Campus_Campaign_Leads`,
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Data Analyst and AI Trainer",
    org: "ETASHA Society",
    period: "July 2026 — Present",
    location: "Gurugram",
    points: [
      "Deliver structured training in Advanced Excel (all major functions), Power Query, and Power Pivot, covering MIS reporting, dashboard creation, and AI-assisted workflows.",
      "Train learners in Power BI report development, multi-sheet dashboards, data cleaning, data modelling, error handling, and integration of multiple data sources.",
      "Teach SQL using PostgreSQL (ALTER, DELETE, SELECT, GROUP BY, ORDER BY, and window functions) and demonstrate live database connectivity with Power BI dashboards.",
      "Introduce Python and Pandas for structured data analysis, transformation, and automated data handling.",
      "Manage the end-to-end enrollment process, including student document verification, collection, batch formation, and coordination across multiple batches.",
      "Conduct soft skills development sessions, interview preparation, and ATS-friendly resume building to strengthen student employability.",
      "Lead placement coordination with partner companies: liaise with HR recruiters via email and calls, align on hiring requirements, and visit company sites for placement drives.",
      "Support routine NGO program operations while maintaining weekly student tracking reports, monthly centre budgets, placement sheets, and attendance records.",
    ],
  },
  {
    role: "Data Analytics Trainer",
    org: "Anudip Foundation (NGO – Digital Skilling & Livelihood)",
    period: "Sep 2023 — July 2026",
    location: "Delhi",
    points: [
      "Delivered hands-on training in Advanced Excel (formulas, pivot tables, data cleaning, Excel Macros automation, Power Query, and Power Pivot series).",
      "Trained learners to build multi-sheet, dynamic interactive dashboards in Excel and Power BI (data modelling, DAX basics, and multi-source reporting views).",
      "Integrated AI tools (ChatGPT, Claude AI, and productivity workflows) into Excel to accelerate data analysis, formula generation, and dashboard creation.",
      "Provided PostgreSQL training covering analytical queries, joins, data manipulation, and real-world relational database scenarios.",
      "Created and managed MIS reports and dashboards tracking student attendance, course progression, and placement outcomes across multiple cohorts.",
      "Analyzed training data to identify skill gaps and optimize curriculum delivery, driving measurable improvements in student placement rates.",
      "Conducted mock interviews, technical prep, career counselling, and coordinated with HR and centre operations teams to streamline employer alignment.",
      "Produced donor impact reports, success stories, case study documentation, newsletters, and leadership presentations across online and offline batches.",
      "Participated in student mobilization, built college connections, and tracked brand visibility campaigns at universities using structured data collection.",
    ],
  },
  {
    role: "Assessment Executive",
    org: "NIIT Foundation (NGO – Education & Skilling)",
    period: "Dec 2022 — Sep 2023",
    location: "Delhi",
    points: [
      "Prepared, cleaned, and organized large datasets for impact evaluation, ensuring accuracy, completeness, and consistency for downstream analysis.",
      "Developed detailed assessment reports with actionable insights shared with the impact assessment team and 10+ tie-up partner centres.",
      "Compiled and documented certification results while coordinating directly with partners to resolve data discrepancies with zero-delay reporting.",
      "Maintained structured weekly expense records and uploaded verified operational data to the organizational portal, upholding high data integrity standards.",
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "IBM SkillsBuild Data Analytics Certificate",
    issuer: "IBM SkillsBuild",
    year: "Dec 09, 2026",
    credentialId: "54078a8e-62b8-4345-8bfc-ce529188bf30",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/ibm_data_analyst.jpg",
    link: "https://drive.google.com/file/d/13a7EJIJWRAXv5_ZQDwQOhdo99Mtxw29p/view?usp=sharing",
    skills: ["Data Analytics", "Visualization", "Insights"],
    learnings: [
      "Mastered the end-to-end data analytics workflow from raw collection to executive insights.",
      "Applied data cleaning, exploratory profiling, and KPI framing on real datasets.",
      "Built clear visual narratives to guide operational and program decision-making.",
    ],
  },
  {
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    year: "19 Nov 2026",
    credentialId: "9318d3d5-231d-4ce8-862b-df7d742ebeb7",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/cisco_data_analytics.png",
    link: "https://drive.google.com/file/d/1bH3GMk28HrrY_-_v5nrhQK2m4weyCsTJ/view?usp=sharing",
    skills: ["Excel", "SQL", "Tableau & Storytelling"],
    learnings: [
      "Learned structured data gathering, transformation, and validation using Excel and SQL.",
      "Practiced relational querying and summarizing large multi-table operational records.",
      "Created descriptive charts and BI storytelling decks for stakeholder clarity.",
    ],
  },
  {
    title: "Power BI Mastery Micro Course (ISO 9001)",
    issuer: "Skill Course (Satish Dhawale)",
    year: "31 Mar 2026",
    credentialId: "SC-0FC1166F9C",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/skillcourse_powerbi.png",
    link: "https://drive.google.com/file/d/1VggANaV3tG7_7W-eBMlUYf3racJXBDmi/view?usp=sharing",
    skills: ["Power BI", "DAX", "Dashboards"],
    learnings: [
      "Built multi-sheet Power BI data models and automated Power Query transformations.",
      "Wrote dynamic DAX measures for KPI tracking, ratios, and time-period comparisons.",
      "Designed interactive executive dashboards with slicers, drill-downs, and clean formatting.",
    ],
  },
  {
    title: "30-Days PostgreSQL Micro Course (ISO 9001)",
    issuer: "Skill Course (Learn More Pro)",
    year: "15 Apr 2026",
    credentialId: "SQ21T01",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/skillcourse_postgresql.jpg",
    link: "https://drive.google.com/file/d/1HowXZ74LPW9VlTOfAHiJyHw14heDsgpf/view?usp=sharing",
    skills: ["PostgreSQL", "Queries", "Joins"],
    learnings: [
      "Executed SQL queries using SELECT, GROUP BY, ORDER BY, ALTER, DELETE, and JOINs.",
      "Applied window functions for cohort ranking, running totals, and trend checks.",
      "Connected PostgreSQL databases directly with Power BI for live reporting views.",
    ],
  },
  {
    title: "Data Visualisation & Power BI for Beginners",
    issuer: "Simplilearn & Microsoft SkillUP",
    year: "02 May 2026",
    credentialId: "10178667",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/simplilearn_powerbi.jpg",
    link: "https://drive.google.com/file/d/1JW--8KfZYYOdnLs6tMZBzah7o_hMwj1H/view?usp=sharing",
    skills: ["Power BI", "Data Visualization"],
    learnings: [
      "Learned core Power BI Desktop ingestion, relationship mapping, and report publishing.",
      "Selected optimal visual encodings for trend, composition, and variance analysis.",
      "Translated multi-source operational tables into clear, decision-ready BI reports.",
    ],
  },
  {
    title: "30 Days AI Tools Accelerator (ISO 9001)",
    issuer: "Skill Course (Satish Dhawale)",
    year: "13 Nov 2026",
    credentialId: "SC-VJV4045Z8K",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/skillcourse_genai.png",
    link: "https://drive.google.com/file/d/1Tk9eU6-LQASdoPxPAoc5Mc_B51NXijg5/view?usp=sharing",
    skills: ["GenAI Tools", "Workflow Automation"],
    learnings: [
      "Integrated ChatGPT, Claude, Gemini, and Copilot 365 into Excel and MIS workflows.",
      "Automated complex spreadsheet formula generation, data cleaning, and email drafting.",
      "Built repeatable AI prompt pipelines for faster reporting and content creation.",
    ],
  },
  {
    title: "AI - Data Engineering Analyst",
    issuer: "Skill India & NSDC (NASSCOM)",
    year: "27 Sep 2026",
    credentialId: "NSDC-NASSCOM-2026",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/nsdc_ai_data_eng.jpg",
    link: "https://drive.google.com/file/d/1gUJ54nlqohHlIne0s0iRFagL18vMmbcj/view?usp=sharing",
    skills: ["AI Data Engineering", "NSDC Approved"],
    learnings: [
      "Learned structured data engineering principles for AI-ready analytical datasets.",
      "Practiced schema hygiene, validation checks, and pipeline readiness standards.",
      "Aligned reporting workflows with NASSCOM & NSDC industry data practices.",
    ],
  },
  {
    title: "Mastering Power BI: Data Analysis & Dashboard Creation",
    issuer: "Skill India & NSDC (PHN Technology)",
    year: "27 Sep 2026",
    credentialId: "NSDC-PHN-2026",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/nsdc_mastering_powerbi.jpg",
    link: "https://drive.google.com/file/d/1VuEyUWlDO7lzpvmTvr_pgO7e4n37odgM/view?usp=sharing",
    skills: ["Power BI", "Dashboard Creation", "NSDC"],
    learnings: [
      "Structured multi-sheet datasets into clean, high-performance Power BI scorecards.",
      "Configured interactive filters, KPI cards, and cross-visual drill-through actions.",
      "Delivered clear performance tracking dashboards for skilling and business reviews.",
    ],
  },
  {
    title: "30 Days Python Micro Course & Advance Python",
    issuer: "Skill Course & Simplilearn",
    year: "19 May 2026",
    credentialId: "SC-PY-2026",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/python_simplilearn.png",
    link: "https://drive.google.com/file/d/1z2TxFm5de9aR44JK-GLPVAXvnmBg2xLd/view?usp=sharing",
    skills: ["Python", "Pandas", "NumPy"],
    learnings: [
      "Built Python scripts using core data structures, functions, and automated loops.",
      "Used Pandas and NumPy for dataset cleaning, merging, grouping, and summary stats.",
      "Automated repetitive tabular file processing and validation workflows.",
    ],
  },
  {
    title: "Basic + Advance IT Course (6 Months)",
    issuer: "Aaradhaya NGO & Tata Power",
    year: "Certified",
    credentialId: "TATA-IT",
    recipient: "Vishal Kumar",
    skills: ["IT Fundamentals", "Office Productivity"],
    learnings: [
      "Completed 6 months of comprehensive IT & MS Office productivity training.",
    ],
  },
  {
    title: "Electrician Engineering (2-Year Diploma)",
    issuer: "Pusa ITI, Delhi",
    year: "Diploma",
    credentialId: "PUSA-ITI",
    recipient: "Vishal Kumar",
    skills: ["Technical Diploma"],
    learnings: [
      "Completed 2-year technical engineering diploma at Pusa ITI, Delhi.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "Post Graduation (MA)",
    school: "IGNOU, Delhi",
    year: "2024",
    score: "55%",
    focus: "Post Graduate Arts & Humanities",
  },
  {
    degree: "Graduation (BA)",
    school: "IGNOU, Delhi",
    year: "2021",
    score: "1st Div",
    focus: "Bachelor of Arts — First Division",
  },
  {
    degree: "Electrician Engineering (2-Year Diploma)",
    school: "Pusa ITI, Delhi",
    year: "Technical Diploma",
    score: "Certified",
    focus: "Vocational & Technical Engineering Training",
  },
  {
    degree: "Intermediate (Class 12)",
    school: "CBSE Board",
    year: "2017",
    score: "80%",
    focus: "Senior Secondary Education",
  },
  {
    degree: "Matriculation (Class 10)",
    school: "CBSE Board",
    year: "2015",
    score: "75%",
    focus: "Secondary School Education",
  },
];
