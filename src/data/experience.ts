export type ExperienceEntry = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  bullets: string[];
  tech: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Software Engineering Intern",
    company: "Zepto",
    companyUrl: "https://www.zeptonow.com",
    period: "May — Aug 2024",
    bullets: [
      "Built a dynamic slot-capacity management service in Go that reduced over-allocation incidents by 38% across 12 dark stores.",
      "Designed and shipped a real-time inventory sync pipeline using Kafka, cutting stale-data lag from ~8s to under 400ms.",
      "Reduced average API response time for the checkout service by 42% by identifying N+1 query patterns and adding targeted PostgreSQL indexes.",
    ],
    tech: ["Go", "Kafka", "PostgreSQL", "Redis", "gRPC"],
  },
  {
    role: "Full-stack Intern",
    company: "Springworks",
    companyUrl: "https://www.springworks.in",
    period: "Dec 2023 — Jan 2024",
    bullets: [
      "Shipped a self-service onboarding flow in React + TypeScript that replaced a manual HR process, saving ~6 hours/week per ops team member.",
      "Integrated Slack webhooks for real-time onboarding status notifications, reducing follow-up emails by 70%.",
    ],
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    role: "Open Source Contributor",
    company: "Hoppscotch",
    companyUrl: "https://github.com/hoppscotch/hoppscotch",
    period: "Jun — Sep 2023",
    bullets: [
      "Merged 5 pull requests across the core API client — fixed WebSocket reconnection bugs and improved multipart form-data handling.",
      "Improved E2E test coverage from 61% to 78% on the collections module using Playwright.",
    ],
    tech: ["TypeScript", "Vue.js", "Playwright", "Vitest"],
  },
];
