// All text shown on the site. Approved copy lives in the private design brief;
// keep this file in step with it. Never add the phone number, a portrait,
// or the name of the public sector employer.

export const profile = {
  name: "Ismail Hasan",
  shortName: "Ismail Hasan",
  role: "Full-Stack Developer",
  location: "East Java, Indonesia. Open to remote.",
  summary:
    "I build web apps end to end, from the database to the screen people use.",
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
    description: "A simple task tracker for small teams, built spec first.",
    tags: ["Spec-driven development", "Next.js", "TypeScript", "Flask", "PostgreSQL", "AWS"],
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
      "Small teams lose track of who's doing what, and most task tools are more than they need.",
      "I wanted something simpler, so I built RevoBoard on my own.",
      "I used spec-driven development: every feature started as written requirements and a design, and only then became code.",
    ],
    howItWorks: [
      "Create a board, invite your team and move tasks along as the work gets done.",
      "A task can hold subtasks, files, comments and a due date.",
      "Changes show up for everyone on the board right away.",
      "Team leads get a dashboard with progress and overdue work.",
    ],
    outcomeLabel: "Result",
    outcome: [
      "RevoBoard is live on AWS and free for anyone.",
      "A demo account with sample boards lets you try it without signing up.",
    ],
  },
  {
    slug: "sso-portal",
    title: "SSO Portal",
    description: "One login for all our internal apps, and one place for employee data.",
    tags: ["FastAPI", "React", "PostgreSQL", "OpenID Connect", "Docker"],
    image: {
      kind: "diagram",
      diagram: "sso",
      alt: "Diagram: one SSO portal in the middle, connected to the internal apps.",
    },
    links: [],
    overview: [
      "Every internal app had its own login and its own copy of employee data.",
      "Staff kept several passwords, and the same person's details often didn't match from one app to the next.",
    ],
    howItWorks: [
      "Employee data now lives in the portal, and the other apps take it from there.",
      "Staff sign in once and can open any app without logging in again.",
    ],
    outcomeLabel: "Impact",
    outcome: [
      "Staff use one account for everything.",
      "Employee data is updated once, and every app shows the same details.",
    ],
  },
  {
    slug: "sipma",
    title: "SIPMA",
    description: "Took the office's letter handling off paper and online.",
    tags: ["Laravel", "MySQL"],
    image: {
      kind: "diagram",
      diagram: "sipma",
      alt: "Diagram: a letter is recorded, then assigned, then the person responsible is notified.",
    },
    links: [],
    overview: [
      "Letters were handled on paper and passed from desk to desk.",
      "Once a letter left your hands, it was hard to know where it was or who had it.",
    ],
    howItWorks: [
      "Staff log each letter and assign it to the person who needs to act on it.",
      "That person gets a WhatsApp message, so no letter sits unnoticed.",
      "It uses the same SSO login as the other office apps.",
    ],
    outcomeLabel: "Impact",
    outcome: [
      "Letters are tracked online from the moment they arrive.",
      "The paper process is gone, and anyone can see where a letter is.",
    ],
  },
  {
    slug: "revoshop",
    title: "RevoShop",
    description: "A demo marketplace where you buy from several sellers in one checkout.",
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
      "One cart with items from many sellers gets messy fast: stock, payments and orders all have to line up.",
      "I built RevoShop to get those parts right.",
    ],
    howItWorks: [
      "Buyers fill one cart from different sellers and pay once.",
      "The order is then split per seller, so each seller only sees their own items.",
      "Payments run through Midtrans in test mode, so no real money moves.",
      "If a payment fails, the buyer can try again without losing the order.",
    ],
    outcomeLabel: "Result",
    outcome: [
      "The whole flow works, from browsing to payment to delivery status.",
      "Demo accounts let you try it as a buyer, a seller or an admin.",
    ],
  },
  {
    slug: "fsse-handbook",
    title: "FSSE Handbook",
    description: "A free, step-by-step guide to full-stack and AI engineering.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    image: {
      kind: "diagram",
      diagram: "handbook",
      alt: "Diagram: a progress tracker with three steps, learn, design and practice.",
    },
    links: [{ label: "Source code", href: "https://github.com/MuhammadIsmailHasan/fsse-ai-handbook" }],
    overview: [
      "Learning to code often means jumping between videos, articles and courses with no clear order.",
      "I put the whole path in one place, with help from an AI assistant.",
    ],
    howItWorks: [
      "Pick the role you're aiming for and follow a weekly plan.",
      "Each lesson explains an idea, has you design something small, then gives you an exercise to build.",
      "Automatic tests tell you if your answer works.",
      "Your progress is saved as you go.",
    ],
    outcomeLabel: "Result",
    outcome: [
      "It's free and open on GitHub.",
      "It goes from the basics to cloud and AI engineering, so you can start from zero.",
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
      "Built the SSO Portal, so staff sign in once and employee data lives in one place.",
      "Built SIPMA, which took letter handling off paper and online.",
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
