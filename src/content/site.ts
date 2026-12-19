// All text shown on the site. Approved copy lives in the private design brief;
// keep this file in step with it. Never add the phone number, a portrait,
// or the name of the public sector employer.

export const profile = {
  name: "Muhammad Ismail Hasan",
  shortName: "Ismail Hasan",
  role: "Full-Stack Developer",
  location: "East Java, Indonesia. Open to remote.",
  summary:
    "I build complete web apps, from the backend to the interface, including internal systems that staff rely on every day.",
  // Public CV without the phone number. Set to "/cv.pdf" once the file is in public/.
  cvPath: null as string | null,
};

export type ProjectImage =
  | { kind: "screenshot"; src: string; alt: string }
  | { kind: "diagram"; diagram: "sso" | "sipma" | "handbook"; alt: string };

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  image: ProjectImage;
  links: ProjectLink[];
  overview: string[];
  howItWorks: string[];
  outcomeLabel: "Impact" | "Result";
  outcome: string[];
};

export const projects: Project[] = [
  {
    slug: "revoboard",
    title: "RevoBoard",
    description: "A free task tracker for teams. Anyone can use it.",
    tags: ["Next.js", "TypeScript", "Flask", "PostgreSQL", "AWS"],
    image: {
      kind: "screenshot",
      src: "/projects/revoboard.jpg",
      alt: "RevoBoard home page with a sample board showing tasks in progress, in review and a 17% completion card.",
    },
    links: [
      { label: "Live demo", href: "https://revoboard.ismailhasan.my.id" },
      { label: "Source code", href: "https://github.com/MuhammadIsmailHasan/task-management-app" },
    ],
    overview: [
      "Small teams often lose track of who is doing what.",
      "Many task tools feel too heavy for them.",
      "I built RevoBoard on my own as a free task tracker that anyone can use.",
    ],
    howItWorks: [
      "A team creates a board, invites its members and moves tasks from one stage to the next.",
      "Each task can have subtasks, files, comments and a due date.",
      "When someone makes a change, everyone on the board sees it right away.",
      "Leads get a dashboard that shows progress and overdue work.",
      "I wrote the requirements and design for each feature before writing its code.",
    ],
    outcomeLabel: "Result",
    outcome: [
      "RevoBoard is live on AWS and free to use.",
      "Anyone can open a demo account and try it with sample boards, with no setup.",
    ],
  },
  {
    slug: "sso-portal",
    title: "SSO Portal",
    description: "One login and one source of employee data for 4 internal apps.",
    tags: ["FastAPI", "React", "PostgreSQL", "OpenID Connect", "Docker"],
    image: {
      kind: "diagram",
      diagram: "sso",
      alt: "Diagram: one SSO portal in the middle, connected to four internal apps.",
    },
    links: [],
    overview: [
      "Each internal app kept its own employee data and its own login.",
      "The same person could have different details in different apps.",
      "Staff had to sign in to each app separately.",
    ],
    howItWorks: [
      "The portal is the main home for employee data.",
      "Changes made there sync to the other apps, so they all work from the same information.",
      "Staff sign in once through the portal and can then open every connected app.",
    ],
    outcomeLabel: "Impact",
    outcome: [
      "Around 50 employees now use one login for 4 apps.",
      "Employee data is updated in one place instead of app by app.",
      "The apps no longer disagree about who someone is.",
    ],
  },
  {
    slug: "sipma",
    title: "SIPMA",
    description: "Replaced paper letters with a fully online process.",
    tags: ["Laravel", "MySQL"],
    image: {
      kind: "diagram",
      diagram: "sipma",
      alt: "Diagram: a letter is recorded, then assigned, then the person responsible is notified.",
    },
    links: [],
    overview: [
      "Letters and their follow-ups were handled on paper.",
      "Each letter had to be passed along by hand.",
      "It was hard to know where a letter was or who was working on it.",
    ],
    howItWorks: [
      "Staff record each letter in the system and assign it to the right person.",
      "That person gets a WhatsApp message, so they don't have to keep checking the app.",
      "Staff sign in with the same SSO account they use for the other apps.",
    ],
    outcomeLabel: "Impact",
    outcome: [
      "SIPMA changed how the office works, not only the tool it uses.",
      "Letters are now handled online from start to finish.",
      "The old paper process is gone.",
    ],
  },
  {
    slug: "revoshop",
    title: "RevoShop",
    description: "A demo store where one checkout covers several sellers.",
    tags: ["Next.js", "TypeScript", "Flask", "PostgreSQL", "Docker"],
    image: {
      kind: "screenshot",
      src: "/projects/revoshop.jpg",
      alt: "RevoShop home page with the headline Everything You Need, One Cart and a Start shopping button.",
    },
    links: [
      { label: "Live demo", href: "https://ismail-shop-ten.vercel.app" },
      { label: "Frontend code", href: "https://github.com/MuhammadIsmailHasan/revoshop-ecommerce-frontend" },
      { label: "Backend code", href: "https://github.com/MuhammadIsmailHasan/revoshop-ecommerce-backend" },
    ],
    overview: [
      "RevoShop is a demo online store where many sellers share one marketplace.",
      "I built it to work through the harder parts of online shopping: stock, payments and orders from several sellers.",
    ],
    howItWorks: [
      "Buyers add products from different sellers and pay in one checkout.",
      "The system splits the purchase into one order per seller, so each seller handles only their own items.",
      "Payments go through the Midtrans payment gateway in test mode, so no real money is charged.",
      "If a payment fails, the buyer can try again without losing the order.",
    ],
    outcomeLabel: "Result",
    outcome: [
      "The full flow works online, from browsing to payment and delivery status.",
      "Demo accounts let you sign in as a buyer, seller or admin and see each side of the store.",
    ],
  },
  {
    slug: "fsse-handbook",
    title: "FSSE Handbook",
    description: "A free study guide for full-stack and AI software engineering.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    image: {
      kind: "diagram",
      diagram: "handbook",
      alt: "Diagram: a progress tracker with three steps, learn, design and practice.",
    },
    links: [{ label: "Source code", href: "https://github.com/MuhammadIsmailHasan/fsse-ai-handbook" }],
    overview: [
      "Learning software engineering often means jumping between videos, articles and courses without a clear order.",
      "I made this handbook, with help from an AI assistant, to put the whole path in one place.",
    ],
    howItWorks: [
      "Learners choose a target role and follow a weekly plan.",
      "Each lesson explains an idea, asks for a small design, then gives an exercise to build.",
      "Automatic tests show whether the answer works.",
      "The app tracks each learner's progress.",
    ],
    outcomeLabel: "Result",
    outcome: [
      "The handbook is free and public on GitHub.",
      "It covers full-stack basics through cloud and AI engineering, so a learner can start from zero and keep going.",
    ],
  },
];

export const experience = [
  {
    dates: "Feb 2021 - 2026",
    title: "Information Technology Specialist",
    employer: "Public Sector Organization",
    points: [
      "Built and maintained internal web applications used by staff every day.",
      "Built the SSO Portal, which gives 4 internal apps one login and one source of employee data.",
      "Built SIPMA, which moved letter handling from paper to a fully online process.",
    ],
  },
  {
    dates: "Jun 2019 - Dec 2020",
    title: "Software Engineer",
    employer: "CV Erris",
    points: [
      "Built E-Retribusi IPLC for the Surabaya city government, a web and Android app for managing local retribution payments, using Laravel.",
    ],
  },
  {
    dates: "Dec 2018 - Jun 2019",
    title: ".NET Developer",
    employer: "Vox Teneo",
    points: ["Worked on an Excise Management System.", "Built a Transport Visualization Dashboard."],
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "PHP", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { group: "Backend", items: ["Flask", "FastAPI", "Laravel", "REST API", "OAuth2", "OpenID Connect", "JWT"] },
  { group: "Database", items: ["PostgreSQL", "MySQL"] },
  {
    group: "Server and DevOps",
    items: ["Docker", "Linux (Ubuntu)", "nginx", "VPS deployment", "GitHub Actions", "CI/CD"],
  },
  { group: "Testing", items: ["pytest", "Playwright", "Locust"] },
  { group: "AI-Assisted Development", items: ["Spec-driven development", "Kiro"] },
];

export type Credential = { title: string; issuer: string; date: string; lang?: string };

export const education: Credential[] = [
  { title: "Full Stack Software Engineering Bootcamp", issuer: "RevoU", date: "2026" },
  {
    title: "S.Kom, Computer Science",
    issuer: "Universitas Islam Negeri Maulana Malik Ibrahim",
    date: "2013 - 2018",
  },
];

export const certificates: Credential[] = [
  { title: "Pemrograman Python Pemula sampai Mahir", issuer: "Udemy", date: "Jun 2026", lang: "id" },
  { title: "Docker : Pemula sampai Mahir", issuer: "Udemy", date: "Dec 2025", lang: "id" },
  {
    title: "Belajar Dasar-Dasar DevOps",
    issuer: "Dicoding Indonesia",
    date: "Mar 2023, expired Mar 2026",
    lang: "id",
  },
  { title: "Master SQL for Data Science", issuer: "LinkedIn", date: "Aug 2020" },
  { title: "Learning SQL Programming", issuer: "LinkedIn", date: "Jun 2020" },
  { title: "SQL Essential Training", issuer: "LinkedIn", date: "Jun 2020" },
  {
    title: "Big Data Analytics by Digital Talent",
    issuer: "Ministry of Communication and Information Technology of the Republic of Indonesia",
    date: "Nov 2019",
  },
];

export const contacts = [
  { label: "Email", value: "ismailhas22@gmail.com", href: "mailto:ismailhas22@gmail.com" },
  { label: "LinkedIn", value: "Ismail Hasan", href: "https://www.linkedin.com/in/ismail-hasan-147475156" },
  { label: "GitHub", value: "MuhammadIsmailHasan", href: "https://github.com/MuhammadIsmailHasan" },
];

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];
