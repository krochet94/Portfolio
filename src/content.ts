// All site copy lives here. Source of truth: job-hunt/profile/master-profile.md,
// worded to match the current CV (quiet wording: Candor Medical only, no other
// product names, no user counts, no "built AI features"). Never add claims that
// are not in the master profile.

const base = import.meta.env.BASE_URL;

export const site = {
  name: "Carl Aragoncillo",
  role: "Full-stack software engineer",
  location: "Philippines · Remote",
  email: "carljasoncainaragoncillo@gmail.com",
  github: "https://github.com/krochet94",
  cvUrl: `${base}Carl-Aragoncillo-Resume.pdf`,
  photo: `${base}img/carl.jpg`,
  poster: `${base}img/desk-poster.webp`,
  model: `${base}models/desk.glb`,
  logo: `${base}img/logo.png`,
  tagline:
    "I build and maintain production web apps end to end with React, TypeScript, Node.js and Firebase, including 4+ years on an Australian telehealth platform.",
};

// The old site's typewriter, minus the "AI-Enabled" line (no AI-building claims).
export const typewriter = ["Full-Stack Software Engineer", "React · TypeScript · Node.js", "Web Application Builder"];

export const aboutFacts = [
  { label: "Based in", value: "Philippines · works remote" },
  { label: "Focus", value: "Full-stack web apps, healthtech, payments & auth" },
  { label: "Core stack", value: "React · TypeScript · Node.js · Firebase" },
  { label: "Education", value: "BS Electronics Engineering" },
];

export const heroStats = [
  { value: "6+", label: "years building production web apps" },
  { value: "4+", label: "years in healthtech" },
  { value: "430", label: "pull requests on one telehealth platform" },
];

export const about = [
  "I'm a full-stack software engineer with 6+ years building production web applications, including 4+ years in healthtech on Candor Medical, an Australian telehealth platform.",
  "I work end to end with React, TypeScript, Node.js and Firebase, with working experience in .NET and AWS. I own features from requirements to release: data model, API, interface, tests and rollout.",
  "I care most about reliability: retry-safe recovery, payment fallbacks, and data changes that ship with revert steps. I'm comfortable in remote, distributed Agile teams with written-first communication.",
];

export interface Role {
  title: string;
  company: string;
  dates: string;
  summary: string;
  bullets: string[];
}

export const experience: Role[] = [
  {
    title: "Software Developer",
    company: "Candor Medical (Australian telehealth)",
    dates: "Aug 2022 – Present",
    summary: "Telehealth clinic platform. Remote, independent contractor.",
    bullets: [
      "Built the patient booking system on the Calendly API and Firebase Cloud Functions (phone consults, rescheduling, cancellation, booking status), replacing manual doctor–patient scheduling, and have maintained it since 2023.",
      "Added an admin payment-provider switch for gateway fallback, co-built the migration to a new payment gateway with a centralized refund process, and built supplier payouts with bank remittance files.",
      "Built self-healing patient accounts (diagnostics, bulk repair and retry-safe recovery at login), replacing manual database fixes for accounts broken by failed signups.",
      "Made multi-factor authentication mandatory for all patients after credential-stuffing attempts, supporting SMS and authenticator apps and adding a guard against duplicate one-time-code sends.",
      "Delivered a new telehealth service end to end, including intake, consent, follow-up checkups and Medicare validation through a partner API.",
      "Moved patient support to Intercom with a fallback to legacy chat.",
      "Opened 430 pull requests on the platform; ship large changes as sequenced, stacked PRs with documented rollout and revert steps.",
    ],
  },
  {
    title: "Junior Software Engineer",
    company: "Parcel Revenue",
    dates: "2021 – 2022",
    summary: "Logistics and analytics dashboards.",
    bullets: [
      "Built frontend features for logistics and analytics dashboards using React, Redux and TypeScript.",
      "Integrated backend APIs and Firebase services to support real-time operational data and user authentication.",
      "Developed reusable UI components and responsive interfaces for desktop and mobile users.",
      "Helped debug and optimize production web applications, and took part in sprint planning and code reviews.",
    ],
  },
  {
    title: "Freelance Software Developer",
    company: "Self-employed",
    dates: "2020 – 2021",
    summary: "Full-stack client projects.",
    bullets: [
      "Delivered full-stack web applications for client projects using React, Node.js and Firebase.",
      "Designed authentication systems and backend APIs for user-driven platforms.",
      "Managed projects end to end, from requirements gathering to deployment.",
    ],
  },
  {
    title: "Field Service Engineer Specialist",
    company: "Grepcor Diamonde Inc.",
    dates: "2017 – 2021",
    summary: "Prior experience.",
    bullets: ["Installed, calibrated and maintained in-vitro diagnostics instruments for clinical laboratories."],
  },
];

export type ProjectId = "phonealone" | "venzync" | "corelis" | "teachsmart";

export interface Project {
  id: ProjectId;
  title: string;
  tagline: string;
  dates: string;
  cover: string;
  accent: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: { label: string; url: string }[];
  /** Shown as "live demo on request" (links to Contact) when the code is private. */
  demoOnRequest?: boolean;
  /**
   * Public demo login. Anything here is public forever (GitHub Pages + git history).
   * Only dedicated, least-privilege demo accounts that have a lock and a reset.
   * Never admin/owner (unless the whole demo is a throwaway sandbox), never a real password. See docs/plans/corelis-and-demo-logins.md.
   */
  demo?: DemoLogin;
}
export interface DemoLogin {
  accounts: { role: string; signIn: string; password: string }[];
  notes: string[];
}

export const projects: Project[] = [
  {
    id: "phonealone",
    title: "PhoneAlone",
    tagline: "A phone store where every phone gets its own room",
    dates: "2022 – Present",
    cover: `${base}img/cover-phonealone.webp`,
    accent: "#fb7185",
    description:
      "A smartphone store where each of the 24 phones is rendered in Blender and shown in its own colour room. Shoppers browse, review, fill a cart and track orders; admins run the store from one panel. Built on MERN in 2022, rebuilt on React 19 and Firebase in 2026.",
    highlights: [
      "A 360° viewer for every phone, from 12 Blender-rendered frames.",
      "Compare up to 3 phones side by side, a \"Find my phone\" quiz, and a wishlist.",
      "Admin panel: revenue chart, products table, reviews feed, order status stepper and users.",
      "The read-only demo admin is enforced in the API: every write from it is refused.",
      "Cost guards: per-IP rate limits, at most 3 instances, and a $10 billing kill switch.",
    ],
    stack: ["React 19 + Vite", "Redux Toolkit", "Express 5 on Cloud Functions", "Firestore", "Firebase Auth/Hosting", "Vitest + axe", "Blender (Python)"],
    links: [
      { label: "Live site", url: "https://phonealone.web.app" },
      { label: "Code", url: "https://github.com/krochet94/Phone_Alone" },
    ],
    // Dedicated demo accounts. Shopper: locked profile/password, private reviews.
    // Admin: read-only, the API refuses every write (Phone_Alone functions/src/middleware/auth.js).
    // Both reset hourly; Carl made the password public on purpose.
    demo: {
      accounts: [
        { role: "Shopper", signIn: "demo@phonealone.test", password: "demo12345" },
        { role: "Read-only admin", signIn: "demo-admin@phonealone.test", password: "demo12345" },
      ],
      notes: [
        "Or one click on the login page: Shopper demo / Admin demo.",
        "Data resets every hour. The admin demo can look at everything but can't change anything. Checkout demo stops before payment.",
      ],
    },
  },
  {
    id: "venzync",
    title: "Venzync",
    tagline: "Offline-first sales and stock system for small pharmacies",
    dates: "Nov 2026 – Present",
    cover: `${base}img/cover-venzync.webp`,
    accent: "#b8a6e3",
    description:
      "A sales and stock system for small pharmacies that also runs bills-payment and e-wallet businesses. The manager sells, takes deliveries and counts stock; the owner follows along on the web (dashboard, needs-attention feed, reports, activity log), so the store never waits on an approval. One codebase ships an offline-first Windows app and a web build.",
    highlights: [
      "Works offline on a local SQLite database and syncs through PowerSync and Supabase.",
      "Stock changes only through a ledger; money is stored as integer centavos.",
      "Keyboard-only point of sale; no hard deletes, and sensitive actions are logged and flagged after the fact.",
      "A signed, portable Windows app that updates itself and keeps the previous version.",
      "The public demo runs fully in the browser on generated data: no server, no real records.",
    ],
    stack: ["React 19", "TypeScript", "TanStack Router", "Tailwind CSS 4", "Electron", "Supabase", "PowerSync", "Drizzle ORM", "Vitest"],
    links: [{ label: "Live demo", url: "https://venzync-demo.web.app" }],
    // Sandboxed demo: data lives only in each visitor's browser, with a reset button,
    // so the owner role is safe to publish. The demo's own sign-in page shows these too.
    demo: {
      accounts: [
        { role: "Owner (sees everything)", signIn: "demo.owner", password: "demo-owner" },
        { role: "Manager (daily work)", signIn: "demo.manager", password: "demo-manager" },
      ],
      notes: ["Fake data that stays in your browser: each visitor gets a private copy. Press Reset demo to start over."],
    },
  },
  {
    id: "corelis",
    title: "CoreLIS",
    tagline: "Offline-first laboratory information system",
    dates: "Mar 2026 – Present",
    cover: `${base}img/cover-corelis.webp`,
    accent: "#2dd4bf",
    description:
      "A laboratory information system with built-in inventory: patients, lab requests, barcode-labelled specimens, result entry with review and release, stock deducted as tests run, billing and reports. One codebase ships an offline-first Electron desktop app and a web build. Built solo, and shaped by my years servicing clinical-lab equipment.",
    highlights: [
      "Offline-first: works without a connection and syncs through PowerSync on SQLite.",
      "Result entry with a review-and-release step before results go out.",
      "Inventory is deducted automatically as tests run.",
      "Released results are amended with a reason, never overwritten, and sensitive actions go to an activity log.",
      "Permission-based roles; only result release needs sign-off.",
      "Third build (Dec 2026) after two earlier versions in Mar–Apr and Sep 2026.",
    ],
    stack: ["React 19", "TypeScript", "TanStack Router", "Tailwind CSS 4", "Electron", "Supabase", "PowerSync", "Drizzle ORM"],
    links: [],
    demoOnRequest: true,
  },
  {
    id: "teachsmart",
    title: "TeachSmartSolution",
    tagline: "Workflow app for lesson plans and digital products",
    dates: "Jul 2025 – Present",
    cover: `${base}img/cover-teachsmart.webp`,
    accent: "#8b79f4",
    description:
      "A workflow app that digitized lesson-plan and digital-product creation in one place: submission, quality assurance, rechecks and approvals, with progress reports for business owners. A solo build with separate staging and production environments.",
    highlights: [
      "Firebase Auth, Firestore, Storage and Cloud Functions, including scheduled and triggered functions.",
      "Cloudflare R2 file storage and App Check with reCAPTCHA.",
      "Tested with Vitest, React Testing Library, Playwright and Firestore rules tests.",
      "370+ commits, all mine."
    ],
    stack: ["React", "TypeScript", "Vite", "Material UI", "Firebase", "Cloudflare R2", "Playwright"],
    links: [],
  },
];

export interface SkillGroup {
  name: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { name: "Frontend", items: ["React", "Next.js", "Angular", "Redux", "TanStack Router", "React Router", "React Native (Expo)", "Electron", "Vite", "Tailwind CSS", "Material UI"] },
  { name: "Backend & APIs", items: ["Node.js", "Express.js", "Fastify", ".NET", "REST APIs", "Webhooks", "Event-driven integration"] },
  { name: "Data", items: ["Firestore", "PostgreSQL (Supabase)", "MongoDB", "MySQL", "SQLite", "Prisma", "Drizzle ORM", "PowerSync offline sync"] },
  { name: "Cloud", items: ["Firebase", "Google Cloud", "AWS (S3, Lambda, EventBridge)", "Cloudflare R2"] },
  { name: "Languages", items: ["TypeScript", "JavaScript", "C# (.NET)", "Python"] },
  { name: "Integrations", items: ["Stripe", "Payment gateways & refunds", "Calendly", "Intercom"] },
  { name: "Security", items: ["MFA / 2FA", "Role-based access control", "Firestore security rules"] },
  { name: "Quality & tools", items: ["Git & GitHub", "Docker", "CI/CD", "Vitest", "React Testing Library", "Playwright", "Sentry", "Jira", "Claude Code", "Codex"] },
];

export const education = {
  degree: "BS Electronics Engineering",
  school: "University of Southern Mindanao",
  dates: "2011 – 2016",
  // URLs from Carl's CV; dates from job-hunt/profile/site-profiles.md
  certificates: [
    { name: "Responsive Web Design", issuer: "freeCodeCamp", date: "Nov 2021", url: "https://www.freecodecamp.org/certification/krochet94/responsive-web-design" },
    { name: "JavaScript Algorithms and Data Structures", issuer: "freeCodeCamp", date: "Jan 2022", url: "https://www.freecodecamp.org/certification/krochet94/javascript-algorithms-and-data-structures" },
    { name: "Front End Development Libraries", issuer: "freeCodeCamp", date: "Apr 2022", url: "https://www.freecodecamp.org/certification/krochet94/front-end-development-libraries" },
  ],
};

// What each object on the 3D desk opens. Keys match the hot_<id> empties in design/blender/desk.py.
export const deskHotspots: Record<string, { label: string; target: string }> = {
  laptop: { label: "Experience", target: "experience" },
  phonealone: { label: "PhoneAlone", target: "project-phonealone" },
  corelis: { label: "CoreLIS", target: "project-corelis" },
  teachsmart: { label: "TeachSmartSolution", target: "project-teachsmart" },
  venzync: { label: "Venzync", target: "project-venzync" },
  mug: { label: "Contact", target: "contact" },
};
