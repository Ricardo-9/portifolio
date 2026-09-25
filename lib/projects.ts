export type Project = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  label: "Real Project" | "Engineering Project" | "Exploration";
  filter: "real" | "engineering" | "exploration";
  category: string;
  role: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  liveUrl?: string;
  githubUrl?: string;
  overview: string;
  challenge: string;
  approach: string;
  contributions: string[];
  implementation: string[];
  result: string;
};

export const projects: Project[] = [
  {
    slug: "romulo-rolim",
    number: "01",
    title: "Rômulo Rolim",
    subtitle: "Dental Clinic",
    label: "Real Project",
    filter: "real",
    category: "Institutional Website",
    role: "Frontend Development / Web Design",
    description:
      "A responsive website for a real dental clinic, bringing its treatments, people and photography into a clear digital experience.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/images/projects/romulo.webp",
    imageAlt: "Rômulo Rolim dental clinic website",
    gallery: [
      {
        src: "/images/projects/romulo.webp",
        alt: "The Rômulo Rolim dental clinic homepage",
      },
      {
        src: "/images/projects/romulo-detail.webp",
        alt: "Treatment presentation and supporting content on the Rômulo Rolim website",
      },
    ],
    liveUrl: "https://romulo-rolim.vercel.app",
    overview:
      "An institutional website developed using the dental clinic’s real information, services and photography. The experience gives prospective patients a place to understand the clinic, explore treatments and find a direct route to contact.",
    challenge:
      "The clinic needed a stronger digital presence that could present its treatments professionally and create a clear path from online discovery to patient contact.",
    approach:
      "I organized the clinic’s information around the questions a prospective patient would bring: what treatments are available, who provides them, where the clinic is and how to get in touch. The visual direction pairs the clinic’s own photography with a clear information hierarchy and accessible contact points.",
    contributions: [
      "Designed and implemented the interface and responsive layouts.",
      "Structured the clinic, treatment and social proof content.",
      "Integrated the clinic’s own photography and service information.",
      "Built the WhatsApp, location and contact flows.",
      "Refined the mobile experience and deployed the website.",
    ],
    implementation: [
      "Next.js, React and TypeScript structure the frontend, with Tailwind CSS for styling.",
      "Responsive page composition adapts treatment information and imagery to smaller screens.",
      "Calls to action connect key sections to the clinic’s contact flow.",
      "Clinic photography and social proof support the presentation of the real business.",
      "The website is available through its Vercel deployment.",
    ],
    result:
      "A deployed, responsive institutional website with treatment information, clinic photography, social proof and direct contact options.",
  },
  {
    slug: "ercon-contabilidade",
    number: "02",
    title: "ERCON",
    subtitle: "Accounting Office",
    label: "Real Project",
    filter: "real",
    category: "Institutional Website",
    role: "Frontend Development / Web Design",
    description:
      "A modern institutional website for a real accounting office, built around credibility, clear services and direct client contact.",
    technologies: ["HTML", "CSS", "JavaScript", "Vercel"],
    image: "/images/projects/ercon.webp",
    imageAlt: "ERCON accounting office website",
    gallery: [
      {
        src: "/images/projects/ercon.webp",
        alt: "The ERCON accounting office homepage",
      },
      {
        src: "/images/projects/ercon-detail.webp",
        alt: "Service presentation on the ERCON accounting website",
      },
    ],
    liveUrl: "https://ercon-contabilidade.vercel.app",
    overview:
      "A dedicated institutional website for ERCON, a real accounting office. The project brings the firm’s identity and services into a cohesive digital destination with a straightforward path to starting a conversation.",
    challenge:
      "Create a professional digital destination that could explain the firm’s services and identity more clearly than relying only on social media and direct messaging.",
    approach:
      "I adapted the firm’s identity into a restrained visual direction and organized the content around its services. Clear hierarchy, responsive layouts and direct calls to action keep the experience focused on understanding the business and making contact.",
    contributions: [
      "Established the visual direction and adapted the firm’s identity for the web.",
      "Designed the institutional structure and service hierarchy.",
      "Implemented the responsive frontend.",
      "Integrated WhatsApp and the contact flow.",
      "Prepared and deployed the website on Vercel.",
    ],
    implementation: [
      "The frontend uses HTML, CSS and JavaScript for its page structure, styling and interactions.",
      "The content hierarchy separates the firm’s identity, services and contact information.",
      "Responsive layouts preserve readable service information across desktop and mobile.",
      "Contact calls to action provide a direct route to WhatsApp.",
      "The live version is served through a Vercel URL.",
    ],
    result:
      "A deployed institutional website that presents ERCON’s services and identity in one place and provides direct contact options for prospective clients.",
  },
  {
    slug: "accountability-buddy",
    number: "03",
    title: "Accountability Buddy",
    subtitle: "Backend API",
    label: "Engineering Project",
    filter: "engineering",
    category: "Backend / REST API",
    role: "Backend Development",
    description:
      "A modular REST API for personal accountability, with structured business rules, transactional financial operations and 500+ automated tests.",
    technologies: [
      "Node.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Supabase Auth",
      "JWT",
      "Zod",
      "Vitest",
      "Supertest",
      "Swagger / OpenAPI",
    ],
    image: "/images/projects/accountability.svg",
    imageAlt:
      "Accountability Buddy backend architecture: request, router, middleware, controller, service, repository and PostgreSQL",
    gallery: [
      {
        src: "/images/projects/accountability.svg",
        alt: "Architecture diagram showing the layers of the Accountability Buddy REST API",
      },
      {
        src: "/images/projects/accountability-erd.png",
        alt: "Entity relationship diagram from the Accountability Buddy backend repository",
      },
    ],
    githubUrl: "https://github.com/Ricardo-9/accountability-buddy-backend",
    overview:
      "Accountability Buddy is a modular REST API for a personal accountability platform. Finance is the main implemented domain and remains in development; productivity, fitness and nutrition are scaffolded modules. Financial features include accounts, balance management, categories, variable expenses, recurring transactions, goals and deposits. The project demonstrates business logic, data integrity, authentication and maintainable system boundaries.",
    challenge:
      "Model financial operations consistently while keeping HTTP concerns, business rules and persistence separate. Changes to financial data must preserve account balances, authenticated requests must respect authorization rules, and invalid operations need predictable responses.",
    approach:
      "I separated request handling into explicit layers: Request → Router → Middleware → Controller → Service → Repository → PostgreSQL. Controllers handle the HTTP boundary, services express business rules and repositories isolate data access. Reusable middleware and schema validation give cross-cutting concerns a consistent place in the request lifecycle.",
    contributions: [
      "Built the Node.js and TypeScript REST API with Express and a modular backend architecture.",
      "Implemented financial accounts, balances, categories, expenses, recurring transactions, goals and deposits.",
      "Integrated Supabase Auth with JWT and JWKS-based authentication, plus authorization checks.",
      "Added Zod validation, reusable middleware and consistent error handling.",
      "Implemented soft deletion and temporal traceability for relevant records.",
      "Developed 500+ automated tests with Vitest and Supertest.",
      "Documented the API with Swagger / OpenAPI and used Render with Supabase for deployment.",
    ],
    implementation: [
      "Data integrity — PostgreSQL transactions coordinate related financial changes where appropriate, keeping operations and account balances consistent.",
      "Persistence — Prisma supports the repository layer and relational data access in PostgreSQL.",
      "Authentication and authorization — Supabase Auth, JWT and JWKS support identity verification; authorization rules control access to protected operations.",
      "Validation and errors — Zod schemas and reusable middleware validate incoming data and produce consistent error responses.",
      "Traceability — soft deletion and temporal records support the lifecycle of financial data.",
      "Testing — 500+ automated tests cover business rules, HTTP endpoints, authentication, authorization and validation using Vitest and Supertest.",
      "Documentation and deployment — Swagger / OpenAPI describes the HTTP contract; the deployment stack uses Render and Supabase.",
    ],
    result:
      "A modular backend with a financial domain in active development, a documented API contract and 500+ automated tests. The public repository makes the architecture, business rules and testing work available for review. Productivity, fitness and nutrition remain scaffolded for future development.",
  },
  {
    slug: "danielle-alves",
    number: "04",
    title: "Danielle Alves",
    subtitle: "Nutrition Web Experience",
    label: "Exploration",
    filter: "exploration",
    category: "Frontend Exploration",
    role: "Frontend Development / Web Design",
    description:
      "A nutrition website exploration focused on a considered visual identity, clear content and a responsive reading experience.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/images/projects/danielle.webp",
    imageAlt: "Danielle Alves nutrition website exploration",
    gallery: [
      {
        src: "/images/projects/danielle.webp",
        alt: "The Danielle Alves nutrition web experience",
      },
      {
        src: "/images/projects/danielle-detail.webp",
        alt: "Nutrition specialties and editorial content on the Danielle Alves website exploration",
      },
    ],
    liveUrl: "https://nutricionista-danielle-alves.vercel.app",
    overview:
      "An independent frontend exploration for a nutrition-focused web experience. The page combines a specialist introduction, five areas of practice, in-person location information and direct contact links within an editorial visual direction.",
    challenge:
      "Explore how typography, imagery and content hierarchy can create a clear and approachable healthcare website while preserving a coherent experience across screen sizes.",
    approach:
      "I used the project to develop the relationship between visual identity, page rhythm and responsive composition. The emphasis is on readable content and a calm presentation suited to a nutrition context.",
    contributions: [
      "Explored the visual direction and page composition.",
      "Implemented the Next.js frontend and responsive layouts.",
      "Organized content and imagery into a coherent web experience.",
      "Connected Instagram and direct WhatsApp contact links.",
    ],
    implementation: [
      "Next.js, React and TypeScript support the interface, with Tailwind CSS for styling.",
      "Responsive layouts adapt the visual composition to desktop and mobile.",
      "Typography and spacing establish a readable content hierarchy.",
      "The page presents five nutrition specialties and two in-person locations.",
      "The appointment call to action opens a direct WhatsApp conversation.",
    ],
    result:
      "A deployed frontend exploration demonstrating visual execution, responsive composition and clear service presentation in a nutrition context.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
