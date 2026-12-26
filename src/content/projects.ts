export type Project = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  period: string;
  summary: string;
  role: string;
  stack: string[];
  challenge: string;
  approach: string;
  demonstrates: string;
  note: string;
  visual: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "enterprise-qa-review",
    number: "01",
    title: "Enterprise QA Review Management System",
    shortTitle: "QA REVIEW",
    category: "AI-augmented full-stack product",
    period: "2024 — Present",
    summary: "An enterprise QA review management platform covering requirements, architecture and delivery, with AI-assisted implementation and technical oversight.",
    role: "Product orchestration, architecture direction and AI-assisted full-stack delivery",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Gemini API", "Entra ID"],
    challenge: "Create a structured QA review platform with configurable questionnaires, granular permissions and a way to surface risk observations consistently.",
    approach: "Directed AI-assisted implementation across the application, including role-based access control, Microsoft Entra ID SSO using OAuth 2.0/OIDC, a versioned form builder and Gemini-powered risk assessment workflows.",
    demonstrates: "Technical direction, prompt engineering, full-stack oversight, access-control design and connecting AI capabilities to practical QA workflows.",
    note: "This case study describes the project scope and contribution stated in the supplied CV. Add verified screenshots and a public demo only when they are available.",
    visual: "review",
    featured: true
  },
  {
    slug: "cineview",
    number: "02",
    title: "CINÉVIEW",
    shortTitle: "CINÉVIEW",
    category: "Independent product concept",
    period: "2026",
    summary: "A 3D cinema seat-selection concept that lets customers preview the screen view from a selected seat before choosing it.",
    role: "Independent product developer",
    stack: ["Next.js", "TypeScript", "React Three Fiber", "Three.js"],
    challenge: "Help cinema customers understand the viewing perspective of a seat before they commit to a booking.",
    approach: "Built an interactive auditorium and seat-selection experience with a simulated booking journey and seat-level viewing perspective.",
    demonstrates: "Product thinking, interactive 3D, front-end engineering and translating a customer problem into a demonstrable concept.",
    note: "CINÉVIEW is a concept demo. Its booking flow is simulated and is not connected to a cinema’s live ticketing system.",
    visual: "cineview",
    featured: true
  },
  {
    slug: "paisapilot",
    number: "03",
    title: "PaisaPilot",
    shortTitle: "PAISAPILOT",
    category: "Independent product",
    period: "2026",
    summary: "A personal finance application for organizing income, expenses, transfers, investments and financial activity.",
    role: "Independent product developer",
    stack: ["Next.js", "TypeScript", "JSON storage", "Gmail IMAP"],
    challenge: "Create a practical personal finance workflow that brings different transaction types and expense categories into one place.",
    approach: "Developed a structured transaction model with categories and transaction types, alongside an email-based transaction import workflow.",
    demonstrates: "Full-stack product development, data modelling, workflow design and thinking through financial transaction states.",
    note: "This is an independent application. Public screenshots and a live demo can be added when they are ready for external viewing.",
    visual: "paisa",
    featured: true
  },
  {
    slug: "icia",
    number: "04",
    title: "IQAF / ICIA",
    shortTitle: "CHANGE IMPACT",
    category: "Quality engineering initiative",
    period: "2026",
    summary: "An intelligent change-impact analysis workflow designed to support pull-request review with traceable, evidence-based reasoning.",
    role: "Quality engineering and implementation",
    stack: ["TypeScript", "Azure DevOps", "MCP", "Dependency analysis"],
    challenge: "Help reviewers understand the potential impact of code changes and make review rationale more explicit.",
    approach: "Worked on a read-only pull-request analysis workflow using Azure DevOps context and dependency evidence to inform review rationale.",
    demonstrates: "Quality architecture, change-impact thinking, evidence-based review and practical AI-tool integration.",
    note: "The public case study should use synthetic or approved evidence only and must not expose private repositories or client data.",
    visual: "impact",
    featured: true
  }
];

export const featuredProjects = projects.filter((project) => project.featured);
