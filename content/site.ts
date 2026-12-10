export const site = {
  name: "Usher Kielvin Ponce",
  shortName: "Usher Ponce",
  url: "https://usherponce.com",
  email: "usherponce@gmail.com",
  location: "Philippines",
  year: 2026,
  portrait: "/usher-portrait.webp",
  description: "I build web apps, mobile apps, and tools that make everyday work a little easier.",
  // Set to "/resume.pdf" when the public copy is available.
  resumeHref: undefined as string | undefined,
  links: [
    { label: "GitHub", href: "https://github.com/usherponce" },
    { label: "LinkedIn", href: "https://linkedin.com/in/usher-kielvin-ponce" },
    { label: "Email", href: "mailto:usherponce@gmail.com" },
  ],
};

type Project = {
  slug: string;
  name: string;
  summary: string;
  status: string;
  overview: string;
  details: { heading: string; items: string[] };
  tools?: string[];
};

export const projects: Project[] = [
  {
    slug: "arch-air",
    name: "ARCH-AIR",
    summary: "A management system for an air-conditioning company, from the first quote to the installation.",
    status: "In development",
    overview:
      "I’m building ARCH-AIR through Lamig Technologies to bring customer records, quotations, and installation projects together. A project can include several units, with a separate job for each unit.",
    details: {
      heading: "What’s planned",
      items: [
        "Keep customer records and quotations with the installation project.",
        "Schedule site visits and track individual unit jobs.",
        "Follow payments and put together reports for the office.",
      ],
    },
  },
  {
    slug: "ashcol-central",
    name: "ASHCOL Central",
    summary: "Internal tools for tracking service tickets, scheduling crews, and coordinating jobs across branches.",
    status: "Ongoing development",
    overview:
      "ASHCOL Central is the web app I work on for ASHCOL’s office and branch teams. It gives them a shared place to follow service requests from the first ticket through scheduling and dispatch.",
    details: {
      heading: "What it does",
      items: [
        "Track service requests and their ticket history.",
        "Schedule crews and coordinate dispatch across branches.",
        "Support branch and office staff with role-based access and email notifications.",
      ],
    },
  },
  {
    slug: "ashcol-field",
    name: "ASHCOL Field",
    summary: "An Android app for logging attendance, documenting jobs, and filing reports from the field.",
    status: "In use, with ongoing updates",
    overview:
      "ASHCOL Field gives field staff a place to handle job paperwork from their phones. The app brings together attendance, GPS-assisted job coordination, photos, receipts, and daily reports.",
    details: {
      heading: "What it does",
      items: [
        "Log attendance and share location for job coordination.",
        "Take photos to document work and submit receipts from the field.",
        "File daily reports from an Android phone.",
      ],
    },
    tools: ["Kotlin", "Android", "Location services"],
  },
  {
    slug: "lamig-app",
    name: "Lamig App",
    summary: "An app I’m building to help service businesses coordinate jobs and customer updates.",
    status: "In development",
    overview:
      "Lamig App is an independent web and mobile project from Lamig Technologies. I’m exploring how service businesses can organize jobs and keep customers updated as work moves along.",
    details: {
      heading: "What I’m exploring",
      items: [
        "Keeping job details and updates in one place.",
        "Automating routine messages about service work.",
      ],
    },
    tools: ["Next.js", "TypeScript", "PostgreSQL", "Firebase", "Tailwind CSS"],
  },
];

export const research: Project = {
  slug: "aurora",
  name: "AURORA",
  status: "Ongoing undergraduate research",
  summary:
    "Our capstone explores predictive dispatch and augmented reality for air-conditioning installations.",
  overview:
    "My team at National University – MOA is exploring how predictive dispatch and augmented reality could help ASHCOL plan field service calls and installations. I coordinate the project with Team Polaris.",
  details: {
    heading: "What we’re exploring",
    items: [
      "Using service data to help dispatchers assign and schedule jobs.",
      "Planning routes between appointments.",
      "Using augmented reality to measure rooms and help technicians plan installations.",
    ],
  },
};

export const experience = [
  {
    period: "Aug 2026 – present",
    title: "Founder and developer",
    org: "Lamig Technologies",
    orgHref: "https://lamig.ph",
  },
  {
    period: "Apr 2026 – present",
    title: "Software engineer and IT administrator",
    org: "ASHCOL Airconditioning Corporation",
  },
];

export const education = {
  school: "National University – MOA",
  degree: "BS in information technology",
  major: "Mobile and web applications",
  period: "2024 – present",
};

export const stackGroups = [
  { group: "Web", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { group: "Backend", items: ["Java", "Spring Boot", "Node.js", "Python", "PostgreSQL"] },
  { group: "Mobile", items: ["Kotlin", "Android"] },
];

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Research", href: "/#research" },
  { label: "Education", href: "/#education" },
  { label: "Stack", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
];
