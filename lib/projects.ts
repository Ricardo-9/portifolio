export type Project = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  label:
    | "Real Project"
    | "Engineering Project"
    | "Exploration"
    | "Concept Website"
    | "Example Template";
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
    slug: "casa-liora",
    number: "01",
    title: "Casa Liora",
    subtitle: "Aesthetics Concept Website",
    label: "Concept Website",
    filter: "exploration",
    category: "Fictional Brand / Demo",
    role: "Frontend Development / Web Design",
    description:
      "A model website for a fictional aesthetics brand. An independent portfolio concept, not a commission for a real company.",
    technologies: ["Next.js", "React"],
    image: "/images/projects/casa-liora.webp",
    imageAlt: "Casa Liora — fictional demonstration website",
    gallery: [
      {
        src: "/images/projects/casa-liora.webp",
        alt: "Casa Liora: homepage of the demonstration website",
      },
      {
        src: "/images/projects/casa-liora-detail.webp",
        alt: "Casa Liora: supporting content and visual composition in the demonstration",
      },
    ],
    liveUrl: "https://casa-liora-demo.vercel.app/",
    overview:
      "Casa Liora is a fictional aesthetics brand created for a portfolio demonstration. Its team, institutional information and testimonials are illustrative. The website explores a complete visual identity and a detailed service presentation without representing a real business.",
    challenge:
      "Create a cohesive aesthetics website that balances an expressive visual identity with readable treatment information and a clear visitor journey.",
    approach:
      "Warm neutral tones, terracotta accents and editorial typography establish the visual direction. Treatment sections, team profiles and an illustrative appointment flow turn that direction into a complete demonstration.",
    contributions: [
      "Designed and implemented the concept website.",
      "Composed the homepage, treatment presentation and supporting content.",
      "Organized the demonstration journey from discovery to an illustrative appointment request.",
    ],
    implementation: [
      "Next.js and React deliver the web interface.",
      "Editorial typography, portrait imagery and warm colors define the fictional identity.",
      "The appointment form is explicitly demonstrative and asks visitors to use fictional data.",
      "The website identifies its brand, team and institutional content as fictional.",
    ],
    result:
      "A deployed model website demonstrating frontend design and implementation. It is not a real clinic or evidence of a client engagement.",
  },
  {
    slug: "accountability-buddy",
    number: "02",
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
    slug: "clinica-generico",
    number: "03",
    title: "Vitta Clinic",
    subtitle: "Healthcare Website Template",
    label: "Example Template",
    filter: "exploration",
    category: "Healthcare Template / Demo",
    role: "Frontend Development / Web Design",
    description:
      "An example clinic website template using the fictional Clínica Vitta identity. A demonstration of layout and service presentation, not a real client project.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/images/projects/clinica-generico.webp",
    imageAlt: "Vitta Clinic — fictional demonstration website",
    gallery: [
      {
        src: "/images/projects/clinica-generico.webp",
        alt: "Vitta Clinic: homepage of the demonstration website",
      },
      {
        src: "/images/projects/clinica-generico-detail.webp",
        alt: "Vitta Clinic: supporting content and visual composition in the demonstration",
      },
    ],
    liveUrl: "https://clinica-generico-template.vercel.app",
    overview:
      "A generic healthcare website template with Clínica Vitta as its demonstration identity. The services, insurer names, opening hours and contact details illustrate a possible clinic layout; they do not establish a real business or commercial partnership.",
    challenge:
      "Present multidisciplinary services in a compact, readable website structure that can serve as a visual example for a clinic.",
    approach:
      "A burgundy palette, rounded imagery and strong typography frame a simple sequence: introduction, clinic overview, services and contact. The template uses example content to demonstrate that structure.",
    contributions: [
      "Designed and implemented the healthcare template.",
      "Organized the clinic overview, service sections and example contact information.",
      "Created responsive page compositions and a consistent visual system.",
    ],
    implementation: [
      "Next.js, React and TypeScript structure the interface.",
      "Tailwind CSS supports the layout and styling.",
      "The page presents example medical consultations, laboratory tests and therapeutic services.",
      "Contact information and outgoing links are demonstration placeholders, not a live booking service.",
    ],
    result:
      "A deployed example template for portfolio presentation. Clínica Vitta and the accompanying content are demonstrative; this is not a commissioned clinic website.",
    githubUrl: "https://github.com/Ricardo-9/clinica-generico-template",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
