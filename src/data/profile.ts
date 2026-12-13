// Semua isi website diatur dari file ini.
// Ubah teks di sini, tidak perlu menyentuh komponen.
// Catatan gaya: jangan pakai tanda pisah panjang (em dash) di teks.

export type Link = { label: string; href: string };

export const profile = {
  name: "Azziz Abdul Ghofur",
  nickname: "Azka",
  role: "QA Automation and AI Engineering",
  pitch:
    "I test software and build the AI inside it. Informatics student at Telkom University, Bandung.",
  location: "Bandung, Indonesia",
  status: "Open to QA automation and AI engineering internships and junior roles",
  email: "azzizghofur@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/Azzizag" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/azzizabdulghofur" },
  ] as Link[],
  // Isi dengan link repo GitHub website ini setelah di-push, misalnya "https://github.com/Azzizag/Azzizag.github.io".
  repo: "",
  // Taruh file CV di folder public/ lalu isi path-nya, misalnya "/cv-azziz.pdf".
  resume: "",
  updated: "December 2026",
};

// Paragraf "About". Satu string = satu paragraf.
export const about: string[] = [
  "I started on the AI side: training a computer vision model that classifies breast cancer images, then leading the AI team that put it into a web app at HUMIC Engineering.",
  "In 2026 I moved into testing as a QA Automation intern at XLSMART, testing a payment stream and building automated flows in Katalon. I want to keep doing both: writing the tests, and understanding the AI systems they check.",
  "Outside work I mentor an AI Engineer study group at the Big Data Laboratory, assist practicum classes, and enter competitions with friends.",
];

// Test runner di bagian atas. "target" = id bagian yang dituju saat tes diklik.
export const runner = {
  command: "run tests --suite azka",
  tests: [
    { title: "automates API and flow tests with Katalon and Postman", tag: "XLSMART", target: "exp-xlsmart", ms: 412 },
    { title: "trains computer vision models for medical imaging", tag: "HUMIC", target: "exp-humic", ms: 287 },
    { title: "builds AI agents and teaches others to build them", tag: "Big Data Lab", target: "exp-bigdata", ms: 341 },
    { title: "ships backends with Express.js and PostgreSQL", tag: "CCI", target: "exp-cci", ms: 198 },
    { title: "reaches national finals with small teams", tag: "2026", target: "work", ms: 236 },
  ],
  pending: "lands a first full-time role (awaiting your offer)",
};

export type Experience = {
  id: string;
  period: string;
  role: string;
  org: string;
  href?: string;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    id: "exp-xlsmart",
    period: "Jun to Sep 2026",
    role: "QA Automation Intern",
    org: "XLSMART",
    points: [
      "Tested the Payment Switch Board (PSB) stream as part of the QA team.",
      "Built automated test flows in Katalon.",
      "Documented API test cases and results in Postman and Confluence.",
    ],
    stack: ["Katalon", "Postman", "Confluence", "API testing"],
  },
  {
    id: "exp-humic",
    period: "Sep 2025 to Jan 2026",
    role: "AI Engineer Intern, Team Lead",
    org: "HUMIC Engineering, Telkom University",
    points: [
      "Led the AI team and coordinated integration with the web development team.",
      "Built the computer vision model that classifies breast cancer images for Lumira AI.",
    ],
    stack: ["Python", "Deep learning", "Computer vision"],
  },
  {
    id: "exp-bigdata",
    period: "2026 to now",
    role: "HR and External Staff, Study Group Mentor",
    org: "Big Data Laboratory, Telkom University",
    points: [
      "Runs recruitment, onboarding and capability building for lab members, and handles external relations.",
      "Mentors the AI Engineer study group on AI agents, including agent workflows with LangGraph.",
    ],
    stack: ["LangGraph", "AI agents", "Teaching"],
  },
  {
    id: "exp-cci",
    period: "2025",
    role: "Backend Engineer, R&D Team",
    org: "Central Computer Improvement (CCI), Telkom University",
    points: [
      "Built the backend for BO-Apps, an app that collects information on student clubs and competitions.",
    ],
    stack: ["Express.js", "PostgreSQL", "Postman", "Insomnia"],
  },
];

export type Project = {
  id: string;
  name: string;
  // Kosongkan ("") kalau tidak yakin tahunnya.
  year: string;
  context: string;
  award?: string;
  team?: string;
  summary: string;
  role?: string;
  // Studi kasus 4 bagian: masalah, peran, apa yang dikerjakan dan kenapa, hasil.
  // Semua opsional. Yang kosong tidak ditampilkan.
  problem?: string; // masalah yang mau diselesaikan
  details: string[]; // apa yang dikerjakan
  decisions?: string[]; // keputusan penting dan alasannya
  outcome?: string; // hasil, angka, penghargaan
  learned?: string; // pelajaran yang dibawa ke proyek berikutnya
  video?: string; // link video walkthrough (YouTube, Drive)
  stack: string[];
  // Isi kalau ada: repo GitHub, demo, video, atau paper.
  links: Link[];
  featured?: boolean;
  // Warna sampul cadangan saat screenshot belum ada: "ink" | "green" | "yellow" | "paper"
  tone: "ink" | "green" | "yellow" | "paper";
};

// Gambar proyek: taruh di src/assets/projects/<id>.jpg (atau .png / .webp).
// Contoh: src/assets/projects/partpilot.png. Kalau belum ada, sampul tipografi dipakai.
export const projects: Project[] = [
  {
    id: "partpilot",
    name: "PartPilot",
    year: "2026",
    context: "ITB Agentic AI Hackathon",
    award: "Top 10 finalist",
    team: "Five Agent, 5 people from ITB, Telkom University and UPI",
    summary:
      "Agentic AI for spare-part procurement. Agents check whether a part can be transferred from stock or must be bought, then collect price and delivery time from vendors so a manager can decide quickly.",
    role: "Designed the decision and vendor agents, then built the pitch and business model for the final.",
    problem:
      "When a spare part runs out, someone has to decide whether to move one from another warehouse or buy it new, then chase vendors for prices and delivery times.",
    details: [
      "The decision agent chooses between transferring a part from another warehouse and buying it new.",
      "The vendor agent collects price and arrival time from each vendor.",
      "For the final the story followed a packaged food factory, presented as a 7 minute pitch with a live demo.",
    ],
    decisions: [
      "Dropped automatic price negotiation. The agent only gathers offers and the manager makes the final call, which keeps a human responsible for spending.",
      "Pitched to non-technical judges like a startup, using one concrete factory story instead of a feature list.",
    ],
    outcome: "Top 10 finalist at the ITB Agentic AI Hackathon 2026. The team kept working on PartPilot afterwards and is preparing for incubation.",
    stack: ["AI agents", "Pitch", "Business model"],
    links: [],
    featured: true,
    tone: "ink",
  },
  {
    id: "gemastik",
    name: "Breast ultrasound classification",
    year: "2026",
    context: "GEMASTIK, scientific paper",
    award: "Finalist",
    team: "2 people",
    summary:
      "A paper and demo app that classify breast ultrasound images as normal, benign or malignant, using a different modelling method from Lumira AI.",
    role: "Co-wrote the paper and built the demo web app that calls the team's classification API.",
    outcome: "Finalist in the GEMASTIK 2026 scientific paper category.",
    details: [
      "Three classes: normal, benign and malignant ultrasound images.",
      "My teammate trained the model and built the classification API.",
      "I built the demo web app on top of that API, following the flow I had used for Lumira AI.",
    ],
    stack: ["Next.js", "shadcn/ui", "Python"],
    links: [],
    featured: true,
    tone: "green",
  },
  {
    id: "loconomics",
    name: "Loconomics",
    year: "2026",
    context: "MAPID WebGIS Competition",
    award: "Top 10 finalist",
    summary:
      "A SaaS product that helps business owners choose a location around Jabodetabek transit hubs using survey data instead of guesswork.",
    role: "Product quality and data analyst. Delivered the team's pitch in the final round.",
    details: [
      "Focus area: business locations around transit hubs in Jabodetabek.",
      "Recommendations come from survey data rather than gut feeling.",
      "Prepared a product promo video for the final round.",
    ],
    outcome: "Top 10 finalist in the MAPID WebGIS Competition 2026. I delivered the team's pitch in the final.",
    stack: ["SaaS", "WebGIS", "Location data"],
    links: [],
    tone: "yellow",
  },
  {
    id: "lumira",
    name: "Lumira AI",
    year: "2025",
    context: "HUMIC Engineering internship",
    summary: "Web app for breast cancer image classification.",
    role: "Led the AI team, built the model and worked with the web team to ship it.",
    details: [
      "Built the computer vision model that classifies breast cancer images.",
      "Led the AI side of the team and coordinated the integration with the web development team.",
    ],
    stack: ["Python", "Computer vision"],
    links: [],
    tone: "paper",
  },
  {
    id: "toki",
    name: "Toki",
    year: "2026",
    context: "LIDM proposal",
    summary:
      "An AI-powered interactive doll that helps preschoolers practise speaking.",
    role: "AI Engineer and project manager.",
    details: [
      "Pipeline: speech recognition, intent classification, engagement detection and text to speech.",
      "Built a YOLO-World object detection prototype for the demo video that works on images and webcam, with speech input and output.",
      "Planned validation with SUS and user acceptance testing, over a 12 week roadmap.",
    ],
    stack: ["Speech recognition", "YOLO-World", "Text to speech"],
    links: [],
    tone: "yellow",
  },
  {
    id: "halositek",
    name: "HaloSitek",
    year: "",
    context: "Team project",
    summary:
      "An app built with Flutter, Laravel and MongoDB, with a Python FastAPI service for retrieval-augmented answers and image generation with SDXL Turbo.",
    role: "AI Engineer on the FastAPI service.",
    details: [
      "AI features live in a separate Python FastAPI microservice.",
      "The service covers retrieval-augmented answers and image generation with SDXL Turbo.",
      "Documented the system flow as ISO 5807 flowcharts.",
    ],
    stack: ["FastAPI", "RAG", "SDXL Turbo"],
    links: [],
    tone: "green",
  },
  {
    id: "sekretaris",
    name: "Personal assistant agent",
    year: "2026",
    context: "Side project",
    summary:
      "A self-hosted agent I talk to through Telegram that plans my daily routine and project timelines.",
    role: "Solo.",
    details: [
      "Runs Hermes Agent in Docker on an Ubuntu cloud server.",
      "Controlled from a private Telegram group with separate topics for the daily plan and an inbox.",
      "Uses Notion as its workspace.",
    ],
    stack: ["Hermes Agent", "Docker", "Telegram", "Notion"],
    links: [],
    tone: "ink",
  },
];

// Lomba dan hasilnya. Dipakai di mode game (QUESTS).
// status: "done" untuk yang sudah selesai, "active" untuk yang masih berjalan.
export type Quest = {
  id: string;
  name: string;
  event: string;
  year: string;
  result: string;
  status: "done" | "active";
  role: string;
  project?: string; // id proyek di atas, kalau ada halaman case study
};

export const quests: Quest[] = [
  { id: "q-itb", name: "PartPilot", event: "ITB Agentic AI Hackathon", year: "2026", result: "Top 10 finalist", status: "done", role: "AI agent design, pitch and business model", project: "partpilot" },
  { id: "q-gemastik", name: "Breast ultrasound classification", event: "GEMASTIK, scientific paper", year: "2026", result: "Finalist", status: "done", role: "Co-author and demo app", project: "gemastik" },
  { id: "q-mapid", name: "Loconomics", event: "MAPID WebGIS Competition", year: "2026", result: "Top 10 finalist", status: "done", role: "Product quality, data analysis, final pitch", project: "loconomics" },
  { id: "q-itcomp", name: "Papan Nalar", event: "IT Comp, hackathon category", year: "2026", result: "Top 5 finalist", status: "done", role: "AI engineer, product and business" },
  { id: "q-seno", name: "SAURA", event: "Seno Hackathon ITS", year: "2026", result: "Top 60", status: "done", role: "On-site round. Solution, user flow and agent prototype" },
  { id: "q-automation", name: "CareOps", event: "Automation Hackathon by Indosat Ooredoo Hutchison and UiPath", year: "2026", result: "In progress", status: "active", role: "Team Orion. Automated intake, triage and routing for telco customer service" },
  { id: "q-hackvidia", name: "Terka AI", event: "Hackvidia, Arkavidia 11.0 ITB", year: "2026", result: "In progress", status: "active", role: "Business side. AI tutor for designing and fixing electronic circuits" },
  { id: "q-huawei", name: "Wowo", event: "Huawei ICT Competition, Innovation track", year: "2026", result: "In progress", status: "active", role: "Team LineByLine. AI companion doll for preschool speech practice" },
  { id: "q-gtnic", name: "Artha", event: "GTNIC, AI agent category", year: "2026", result: "In progress", status: "active", role: "Team Autonomous Prime" },
  { id: "q-acc", name: "NextGreen Leaders Challenge", event: "Astra Credit Companies", year: "2026", result: "In progress", status: "active", role: "Team of 8 from Telkom University" },
];

// Yang sedang dipelajari. Tampil di bagian About.
export const learning = [
  { name: "Google Cybersecurity Professional Certificate", where: "Coursera", status: "In progress" },
];

export const research = {
  paper: {
    status: "Undergraduate thesis, submitted to ICOIACT 2026",
    title:
      "End-to-End Multilevel Validation of Compressively Sensed ECG for Reliable Arrhythmia Classification",
    summary:
      "A hybrid CNN-Transformer with gated fusion classifies arrhythmia on the MIT-BIH dataset, comparing original ECG signals with signals reconstructed from compressive sensing.",
    supervisors: "Supervised by Dr. Bayu Erfianto and Anggunmeka Luhur Prasasti, S.T., M.T.",
  },
  topics: [
    { title: "AI agent for learning", text: "Comparing OCR engines that read exam papers, so an agent can teach and grade automatically." },
    { title: "Minang-language chatbot", text: "A chatbot that converses in Minangkabau, a regional language of West Sumatra." },
    { title: "Bird sound classification", text: "Classifying bird species from audio recordings." },
    { title: "ECG from paper", text: "Classifying heart conditions from photos of printed ECG sheets, as part of a research team." },
  ],
};

export const teaching = [
  { role: "Practicum assistant", where: "Informatics Lab, 2026", text: "Computer Networks and Algorithms & Programming." },
  { role: "Teaching assistant", where: "Telkom University, 2024 to now", text: "Probability Theory, Advanced Calculus and Mathematical Logic: tutorials, recitations and grading." },
  { role: "Editorial team", where: "ICoICT 2025 conference", text: "Member of the editorial team for the international conference." },
  { role: "Liaison officer and documentation", where: "New student orientation, 2024", text: "Guided new students at the university orientation and documented the study program orientation." },
];

export const skills = [
  { group: "Testing", items: ["Katalon", "Postman", "Insomnia", "API testing", "Jira", "Confluence"] },
  { group: "AI and data", items: ["Python", "Computer vision", "Signal classification", "LangGraph", "AI agents", "Google Colab"] },
  { group: "Engineering", items: ["Go", "JavaScript", "Express.js", "PostgreSQL", "Next.js", "Git"] },
];
