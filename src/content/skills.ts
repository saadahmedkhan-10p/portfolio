export type SkillGroup = {
  name: string;
  description: string;
  applied: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Test automation",
    description: "Building repeatable confidence into delivery.",
    applied: "Prioritizing stable, high-signal regression suites over brittle UI checks so teams can ship daily without babysitting flaky pipelines.",
    items: ["Playwright", "Cypress", "Selenium", "TypeScript"]
  },
  {
    name: "API & backend",
    description: "Validating services, contracts and data integrity.",
    applied: "Catching breaking schema changes and data-integrity bugs at the service layer before they ever reach end-to-end UI tests.",
    items: ["Postman", "Swagger", "REST APIs", "SQL"]
  },
  {
    name: "Performance",
    description: "Understanding how systems behave under load.",
    applied: "Modeling realistic traffic spikes and bottleneck scenarios early so latency and concurrency issues are surfaced before release.",
    items: ["JMeter", "Performance testing", "Load testing"]
  },
  {
    name: "Engineering & delivery",
    description: "Working across application delivery and cloud workflows.",
    applied: "Embedding automated quality gates directly into CI/CD pipelines so feedback arrives within minutes of a pull request.",
    items: ["Next.js", "Node.js", "GitHub Actions", "Azure DevOps", "AWS"]
  },
  {
    name: "AI-augmented engineering",
    description: "Using AI-assisted workflows with technical oversight.",
    applied: "Leveraging LLMs for test generation, risk triage, and full-stack prototyping while keeping human architectural review in the loop.",
    items: ["Google Gemini API", "Prompt engineering", "AI agent orchestration", "LLM-assisted development"]
  },
  {
    name: "Quality practices",
    description: "Connecting quality to the full software lifecycle.",
    applied: "Shifting quality left into requirements, PR reviews, and release readiness rather than treating QA as a final-week checkpoint.",
    items: ["Functional", "Integration", "Regression", "Security", "Agile", "Scrum", "BDD", "SDLC"]
  }
];
