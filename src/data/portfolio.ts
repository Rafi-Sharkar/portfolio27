export interface ProjectItem {
  id: string;
  index: string;
  period: string;
  title: string;
  description: string;
  role: string;
  highlights: string[];
  stack: string[];
  url: string;
  liveHref: string;
  repoHref: string;
  accentFrom: string;
  accentTo: string;
  previewBadge: string;
  previewHeadline: string;
  previewMetrics: { label: string; value: string }[];
}

export interface ServiceItem {
  id: string;
  step: string;
  tag: string;
  title: string;
  description: string;
  pills: string[];
  activeNodes: ("client" | "edge" | "api" | "redis" | "workers" | "postgres")[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const SITE_PROFILE = {
  brand: "PORTFOLIO",
  name: "Rafi Sharkar",
  role: "Full Stack & Backend Engineer",
  location: "Dhaka, BD (GMT+6)",
  availability: "Open to full-time & contract",
  email: "hello@example.dev",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  rotatingPhrases: [
    "APIs that scale.",
    "systems teams can maintain.",
    "deploys with zero downtime.",
    "payments that never double-charge.",
  ],
  terminalCommand: "curl -s api.portfolio.dev/v1/me | jq",
  terminalJson: {
    name: "Rafi Sharkar",
    role: "Software Engineer",
    location: "Dhaka, BD (GMT+6)",
    stack: ["NestJS", "Next.js", "PostgreSQL"],
    focus: ["APIs", "payments", "infra"],
    available: true,
  },
  stats: [
    { value: "3+", label: "years shipping production code" },
    { value: "50+", label: "projects delivered" },
    { value: "4.3k", label: "npm downloads / month" },
    { value: "99.9%", label: "uptime across client infra" },
  ],
  dailyStack: [
    "Next.js",
    "NestJS",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Prisma",
    "BullMQ",
  ],
  currently: [
    {
      label: "Building",
      text: "High-throughput backend services, payment flows and developer tooling",
    },
    {
      label: "Writing",
      text: "Notes on NestJS, PostgreSQL indexing and Docker deployments",
    },
    {
      label: "Exploring",
      text: "Kubernetes workloads and event-driven microservices",
    },
  ],
  marqueeItems: [
    "APIs",
    "Payments",
    "Infra",
    "TypeScript",
    "Next.js",
    "NestJS",
    "PostgreSQL",
    "Docker",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "finledger",
    index: "01 / 03",
    period: "Dec 2026",
    title: "FinLedger Core",
    description:
      "Multi-tenant SaaS billing, double-entry ledger, and automated settlement portal built for high-volume merchant payouts.",
    role: "Full Stack Developer",
    highlights: [
      "Idempotent webhook ingestion with Redis locks and automatic retry queues",
      "Role-based access control with granular audit trails across 13+ permissions",
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    url: "finledger.dev",
    liveHref: "#contact",
    repoHref: "https://github.com",
    accentFrom: "from-blue-600",
    accentTo: "to-teal-500",
    previewBadge: "LIVE PRODUCTION LEDGER",
    previewHeadline: "Zero-discrepancy payouts at scale.",
    previewMetrics: [
      { label: "Throughput", value: "1.2k req/s" },
      { label: "Latency p95", value: "38 ms" },
      { label: "Uptime", value: "99.98%" },
    ],
  },
  {
    id: "cloudpulse",
    index: "02 / 03",
    period: "Oct 2026",
    title: "CloudPulse Monitor",
    description:
      "Real-time uptime monitoring, SSL expiry alerting, and distributed worker health dashboard with instant Slack & webhook alerts.",
    role: "Lead Backend Engineer",
    highlights: [
      "Distributed BullMQ probe workers running scheduled checks across 4 regions",
      "Server-Sent Events (SSE) live incident timeline with sub-second UI updates",
    ],
    stack: ["Next.js", "Redis", "BullMQ", "Docker", "PostgreSQL", "Framer Motion"],
    url: "cloudpulse.io",
    liveHref: "#contact",
    repoHref: "https://github.com",
    accentFrom: "from-indigo-600",
    accentTo: "to-cyan-500",
    previewBadge: "REAL-TIME TELEMETRY",
    previewHeadline: "Know before your users notice.",
    previewMetrics: [
      { label: "Checks / min", value: "45,000" },
      { label: "Alert SLA", value: "< 2s" },
      { label: "Regions", value: "4 Active" },
    ],
  },
  {
    id: "commerce-os",
    index: "03 / 03",
    period: "Aug 2026",
    title: "CommerceOS Storefront",
    description:
      "Headless e-commerce platform and inventory admin with instant search, flash-sale stock reservation, and multi-gateway checkout.",
    role: "Full Stack Architect",
    highlights: [
      "Atomic inventory reservation using PostgreSQL row-level locking",
      "Sub-100ms product filtering and SEO-optimized server-rendered catalog",
    ],
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Tailwind CSS", "Stripe"],
    url: "commerceos.app",
    liveHref: "#contact",
    repoHref: "https://github.com",
    accentFrom: "from-violet-600",
    accentTo: "to-blue-500",
    previewBadge: "HEADLESS COMMERCE",
    previewHeadline: "Fast storefronts, rock-solid checkout.",
    previewMetrics: [
      { label: "Lighthouse", value: "100 / 100" },
      { label: "Checkout", value: "1.4s avg" },
      { label: "Conversion", value: "+28%" },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "apis",
    step: "01",
    tag: "build",
    title: "APIs & backend",
    description:
      "NestJS services with auth, caching, queues and OpenAPI docs your frontend team can integrate on day one.",
    pills: ["REST", "WebSockets", "SSE", "BullMQ"],
    activeNodes: ["client", "edge", "api", "redis", "workers"],
  },
  {
    id: "frontend",
    step: "02",
    tag: "craft",
    title: "Frontend & UI systems",
    description:
      "Next.js App Router interfaces with accessible components, fluid Framer Motion transitions and 100 Lighthouse scores.",
    pills: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    activeNodes: ["client", "edge", "api"],
  },
  {
    id: "payments",
    step: "03",
    tag: "charge",
    title: "Payments & ledgers",
    description:
      "Idempotent checkout flows, webhook verification, subscription billing and reconciliation that never double-charge.",
    pills: ["Stripe", "SSLCommerz", "Idempotency", "Webhooks"],
    activeNodes: ["client", "api", "workers", "postgres"],
  },
  {
    id: "devops",
    step: "04",
    tag: "ship",
    title: "Database & DevOps",
    description:
      "Zero-downtime Docker deployments, PostgreSQL query tuning, Redis caching and automated CI/CD pipelines.",
    pills: ["Docker", "PostgreSQL", "Nginx", "GitHub Actions"],
    activeNodes: ["edge", "api", "redis", "postgres"],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Working with him transformed how our platform handles scale. From database query optimization to clean API contracts, the system he built is reliable, fast, and effortless for our team to maintain.",
    author: "Tariq Rahman",
    role: "CTO",
    company: "FinStack Labs",
  },
  {
    id: "t2",
    quote:
      "He delivered our full-stack storefront and admin dashboard ahead of schedule. Every edge case—from payment webhooks to mobile responsiveness—was handled with care.",
    author: "Sarah Jenkins",
    role: "Product Lead",
    company: "DXB Commerce",
  },
  {
    id: "t3",
    quote:
      "Rare combination of deep backend architecture knowledge and sharp frontend polish. Our deployment pipeline went from manual headaches to one-click zero-downtime releases.",
    author: "Nadia Karim",
    role: "Engineering Manager",
    company: "PulseCloud",
  },
  {
    id: "t4",
    quote:
      "Clear communication, clean TypeScript code, and zero surprises in production. Easily one of the most dependable engineers we have contracted.",
    author: "David Chen",
    role: "Founder",
    company: "Veritas Systems",
  },
];
