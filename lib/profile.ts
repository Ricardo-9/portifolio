export const profile = {
  name: "Ricardo Rocha Alves",
  displayName: "Ricardo Alves",
  title: "Full Stack Developer",
  supportingTitle: "Junior Software Developer",
  email: "ricardorochaalves550@gmail.com",
  github: "https://github.com/Ricardo-9",
  linkedin: "https://www.linkedin.com/in/ricardo-rocha-alves-153ab229b",
  availability: "Available for Remote Roles & Projects",
  tagline: "Strong backend foundations. Modern frontend execution.",
  description:
    "I build polished web experiences and reliable backend systems — from conversion-focused interfaces to structured and tested REST APIs.",
  about: [
    "My strongest foundation is in backend engineering, where I learned to think about business rules, data integrity, architecture and testing.",
    "More recently, I have been applying the same attention to modern frontend development — building responsive and visually refined web experiences with React and Next.js.",
  ],
  philosophy: "I like understanding the problem before writing code.",
  philosophyDescription:
    "Whether I’m working on an interface or a backend rule, I care about clarity, maintainability and the reason behind the implementation.",
  aiWorkflow:
    "I use AI-assisted development tools to accelerate exploration, implementation and debugging while reviewing, adapting and testing the final code.",
  contactHeadline: "Have a project or role in mind?",
  contactDescription:
    "I’m open to remote software opportunities, freelance projects and conversations about useful products.",
};

export const socials = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
];

export const services = [
  {
    number: "01",
    title: "Full Stack Development",
    description:
      "Building complete web products from polished interfaces to backend services and data persistence.",
  },
  {
    number: "02",
    title: "Frontend & Web Experiences",
    description:
      "Responsive interfaces with React and Next.js, focused on clarity, usability, performance and strong visual execution.",
  },
  {
    number: "03",
    title: "Backend & APIs",
    description:
      "Structured REST APIs, business logic, authentication and relational data modeling using Node.js and PostgreSQL.",
  },
  {
    number: "04",
    title: "Testing & Software Quality",
    description:
      "Automated testing, validation, documentation and maintainable development workflows designed to reduce regressions.",
  },
];

export const stackGroups = [
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Responsive Design",
      "React Native",
      "Expo",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "PostgreSQL",
      "Prisma ORM",
      "Supabase",
      "JWT",
      "Zod",
    ],
  },
  {
    label: "Testing & Quality",
    items: [
      "Vitest",
      "Supertest",
      "Swagger / OpenAPI",
      "Automated Testing",
      "Integration Testing",
    ],
  },
  {
    label: "Tools & Workflow",
    items: [
      "Git",
      "GitHub",
      "Pull Requests",
      "Code Review",
      "Docker",
      "Vercel",
      "Render",
      "Jira",
      "AI-assisted Development",
    ],
  },
];

export const experience = [
  {
    company: "Lua Soft",
    role: "Software Development Intern",
    period: "Jul 2025 — Apr 2026",
    location: "Remote",
    summary:
      "REST APIs, business rules and automated testing in a collaborative remote software team.",
    details: [
      "Worked with Node.js, TypeScript, Express, PostgreSQL and Prisma on backend architecture, business rules, authentication, authorization, external integrations and API documentation.",
      "Contributed automated tests and React frontend maintenance, collaborating remotely through GitHub pull requests, code review and Jira.",
    ],
  },
  {
    company: "Independent Web Projects",
    role: "Full Stack / Web Developer",
    period: "2026 — Present",
    location: "Independent work",
    summary:
      "Websites for real businesses, responsive interfaces and client-focused digital experiences.",
    details: [
      "Developing websites and landing pages with React and Next.js, from visual direction and responsive implementation to deployment.",
      "Work includes prospecting, communicating with potential clients and using AI-assisted tools while reviewing and testing the final implementation.",
    ],
  },
];

export const highlights = [
  { value: "500+", label: "Automated tests" },
  { value: "~9 months", label: "Remote team experience" },
  { value: "Frontend + backend", label: "From interfaces to APIs" },
];

export const education = [
  {
    institution: "Universidade Federal do Cariri — UFCA",
    degree: "Software Engineering",
    period: "2026",
    status: "Studies currently paused",
  },
  {
    institution: "EEEP Prof. José Osmar Plácido da Silva",
    degree: "Technical Degree in Information Technology",
    period: "2023 — 2025",
    status: "Technical education",
  },
];

export const languages = [
  { name: "Portuguese", level: "Native" },
  {
    name: "English",
    level: "Intermediate",
    note: "Strong technical reading and listening; actively improving spoken communication.",
  },
];
