// All site copy lives here. Edit this file to change what the page says.

export const site = {
  name: "Usher Kielvin Ponce",
  shortName: "Usher Ponce",
  role: "Software Engineer & Founder",
  url: "https://usherponce.com",
  email: "usherponce@gmail.com",
  location: "Philippines",
  year: 2026,
  company: {
    name: "Lamig Technologies",
    href: "https://lamig.ph",
  },
  // Set to "/resume.pdf" once the reviewed public PDF is placed in /public.
  resumeHref: undefined as string | undefined,
  bio: [
    "I'm a software engineer and founder building business management systems, mobile applications, and digital infrastructure. I lead Lamig Technologies and develop operational software for service-oriented businesses.",
    "Currently developing commercial software solutions through Lamig Technologies and supporting internal digital operations at ASHCOL Airconditioning Corporation.",
  ],
  links: [
    { label: "github", href: "https://github.com/usherponce" },
    { label: "linkedin", href: "https://linkedin.com/in/usher-kielvin-ponce" },
    { label: "email", href: "mailto:usherponce@gmail.com" },
  ],
  contact: {
    heading: "Building something meaningful?",
    copy: "Open to software engineering opportunities, technical collaborations, and business technology projects.",
  },
};

export const highlights = [
  { title: "Lamig Technologies", caption: "Founder & Software Engineer" },
  {
    title: "ASHCOL Airconditioning Corp.",
    caption: "Software Engineer & IT Admin",
  },
  {
    title: "National University – MOA",
    caption: "BSIT · Mobile & Web Applications",
  },
];

export type Project = {
  name: string;
  category: string;
  status: string;
  period: string;
  summary: string;
  planned?: string;
  tags?: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    name: "ARCH-AIR Management System",
    category: "Commercial Development · Lamig Technologies",
    status: "In development",
    period: "Dec 2026 — Present",
    summary:
      "A custom business management platform for an air-conditioning company, designed to centralize customer records, quotations, project-based installations, service scheduling, field operations, and business reporting.",
    planned:
      "Planned modules: project-level tickets with individual unit jobs, scheduling, payment monitoring, and operational reports.",
  },
  {
    name: "ASHCOL Central",
    category: "Internal Business System · ASHCOL Airconditioning Corp.",
    status: "Ongoing development",
    period: "2026",
    summary:
      "A centralized operational platform supporting service ticketing, workforce scheduling, dispatch coordination, branch operations, and administrative workflows.",
    tags: ["React", "Node.js", "PostgreSQL", "Mailgun API", "Tailwind CSS"],
  },
  {
    name: "ASHCOL Field App",
    category: "Android Application · Internal Operations",
    status: "Operational · Ongoing improvements",
    period: "2026",
    summary:
      "An Android application supporting field personnel through digital attendance, GPS-assisted job coordination, photographic documentation, receipt submissions, and daily operational reporting.",
    tags: ["Kotlin", "Android", "Location Services", "API Integration"],
  },
  {
    name: "Lamig App",
    category: "Independent Software Product · Lamig Technologies",
    status: "In development",
    period: "2026",
    summary:
      "An independent software product exploring streamlined service coordination and digital workflows for service-oriented businesses.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Firebase", "Tailwind CSS"],
  },
];

export type ExperienceItem = {
  period: string;
  title: string;
  org: string;
  orgHref?: string;
  summary: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "Aug 2026 — Present",
    title: "Founder & Software Engineer",
    org: "Lamig Technologies",
    orgHref: "https://lamig.ph",
    summary:
      "Founded and lead an independent technology business delivering custom software solutions, business management platforms, and managed digital infrastructure.",
    highlights: [
      "Lead software architecture, development, and deployment.",
      "Manage client requirements and commercial project delivery.",
      "Develop custom web and mobile business solutions.",
      "Oversee hosting, cloud infrastructure, and ongoing maintenance.",
    ],
  },
  {
    period: "Apr 2026 — Present",
    title: "Software Engineer & IT Administrator",
    org: "ASHCOL Airconditioning Corporation",
    summary:
      "Develop and maintain internal business applications and digital infrastructure supporting multi-branch operations.",
    highlights: [
      "Develop web-based operational and administrative systems.",
      "Build Android applications for field personnel.",
      "Implement workflow automation and reporting solutions.",
      "Manage system deployments, databases, and IT infrastructure.",
    ],
  },
];

export const research = {
  displayName: "A U R O R A",
  acronym:
    "Airconditioning Unified Routing and On-site Recommendation Assistance",
  officialTitle:
    "AURORA: A Field Service Management System with Predictive Dispatch and AR-Assisted Installation Planning for ASHCOL Airconditioning Corporation",
  status: "Title approved — Dec 10, 2026 · Research & development stage",
  role: "Project Manager · Team POLARIS",
  institution: "National University – MOA",
  description:
    "An undergraduate research and development project exploring predictive dispatch, intelligent route planning, and AR-assisted installation planning for air-conditioning field service operations.",
  proposedCapabilities: [
    {
      name: "Predictive dispatch",
      detail: "Data-driven field service assignment and scheduling assistance.",
    },
    {
      name: "Route planning",
      detail: "Route optimization and field travel coordination.",
    },
    {
      name: "AR-assisted assessment",
      detail: "Spatial measurements and digital room assessment.",
    },
    {
      name: "Installation planning",
      detail: "Assessment-driven recommendations and planning assistance.",
    },
  ],
};

export const education = {
  school: "National University – MOA",
  degree: "Bachelor of Science in Information Technology",
  code: "BSIT-MWA",
  major: "Specialization in Mobile and Web Applications (MWA)",
  period: "2024 — Present",
  status: "In progress",
  focus: ["Mobile Applications", "Web Applications"],
};

export type StackGroup = {
  group: string;
  items: string[];
};

export const stackGroups: StackGroup[] = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Python", "REST APIs"],
  },
  {
    group: "Database & Services",
    items: ["PostgreSQL", "Supabase", "Firebase"],
  },
  {
    group: "Mobile",
    items: ["Kotlin", "Android SDK", "Android Studio"],
  },
  {
    group: "Infrastructure",
    items: ["DigitalOcean", "Linux", "Docker", "DNS management"],
  },
  {
    group: "Integrations",
    items: ["Gemini API", "Mailgun", "Google Workspace", "Maps & Geolocation"],
  },
];

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Education", href: "#education" },
  { label: "Stack", href: "#stack" },
];
