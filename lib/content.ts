export const profile = {
  name: "Naitik Joshi",
  role: "Full-stack engineer. AI systems and fintech platforms.",
  location: "Vadodara, India",
  email: "naitikjoshipro@gmail.com",
  github: "https://github.com/naitikjoshipro",
  linkedin: "https://linkedin.com/in/joshinaitik",
  resume: "/Naitik_Joshi.pdf",
  availability: "Available for senior engineering roles",
};

export const headline = ["Systems that", "move money", "and hold up."];

export const heroStats = [
  { value: "$2M+", label: "Recovered in disputed chargebacks" },
  { value: "86,000+", label: "Cases processed by shipped systems" },
  { value: "4 platforms", label: "Enterprise systems shipped in 60 days" },
];

export const nowCopy = [
  "I build production systems end to end, alone, on short timelines. Backend, data model, auth, access control, AI layer, deployment.",
  "Currently sole engineer on VendorLogic, a multi-tenant B2B trade-credit platform, on a founding pilot contract. Previously embedded with the AI and automation team at a Fortune 500 partner, reporting directly to the SVP.",
];

export const nowFacts = [
  { k: "Current", v: "Founding full-stack engineer, DeltaWash (VendorLogic)" },
  { k: "Engagement", v: "Pilot contract, 20 hrs/week, remote, since July 2026" },
  { k: "Previous", v: "Risk Analyst, scope AI automation and systems, Etech" },
  { k: "Availability", v: "Open to FTE or consulting from August 2026" },
  { k: "Experience", v: "4+ years across self-directed, contract, and production work" },
];

export type Layer = {
  id: string;
  name: string;
  line: string;
  detail: string;
};

export const systemLayers: Layer[] = [
  {
    id: "01",
    name: "Infra",
    line: "Vercel Edge, Upstash Redis, pgbouncer",
    detail:
      "Edge middleware with CSP nonce and role routing. Redis-backed rate limits and idempotency. Connection pooling in front of Postgres.",
  },
  {
    id: "02",
    name: "Data",
    line: "Supabase Postgres, Prisma 6, append-only audit",
    detail:
      "Prisma 6 schema against Supabase Postgres. Append-only AuditEvent log with truncated SHA-256 IP hashing for GDPR posture.",
  },
  {
    id: "03",
    name: "Identity",
    line: "Auth.js / NextAuth v5, JWT, Redis revocation",
    detail:
      "JWT sessions with Redis-backed revocation so access can be cut immediately rather than at token expiry.",
  },
  {
    id: "04",
    name: "Access",
    line: "10-role RBAC, per-user overrides, dual-mode workspace",
    detail:
      "Ten roles with per-user permission overrides. Signed cookie overlay lets one organization operate both vendor and customer flows without a second tenant.",
  },
  {
    id: "05",
    name: "Trust",
    line: "KYC / KYB boundary, fraud signals",
    detail:
      "Pluggable provider boundary. Disposable email and domain detection, contact overlap and IP sharing across references, submission velocity analysis.",
  },
  {
    id: "06",
    name: "Decision",
    line: "Deterministic credit scoring",
    detail:
      "Structured breakdown computed from reference responses and financial signals. No LLM inference dependency, so credit decisions stay reliable regardless of AI availability.",
  },
  {
    id: "07",
    name: "Assistant",
    line: "Role-scoped AI, CopilotKit and Claude",
    detail:
      "Cost-accounted rate limiting against a daily USD cap, OpenAI-compatible fallback adapter, strict tenant isolation so vendor pipeline context never leaks to applicant sessions.",
  },
];

export const impact = [
  { value: "$2M+", label: "Recovered", note: "Disputed chargebacks, AI-assisted pattern detection and automated evidence compilation" },
  { value: "86,000+", label: "Cases", note: "Processed through the classification and rebuttal pipeline" },
  { value: "15,000+", label: "Cases / month", note: "GPT-4o root cause analysis in production" },
  { value: "60%", label: "Faster resolution", note: "Reduction in dispute resolution time" },
  { value: "75%", label: "Manual work removed", note: "Elimination of manual dispute processing" },
  { value: "90%", label: "Data entry removed", note: "Reduction in manual data entry across ops teams" },
  { value: "40,000", label: "Lines, one platform", note: "ORION enterprise operations platform, six integrated modules" },
  { value: "99.7%", label: "Uptime", note: "ORION, zero external dependencies" },
];

export type Project = {
  index: string;
  name: string;
  kind: string;
  summary: string;
  points: string[];
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    index: "01",
    name: "ORION",
    kind: "Enterprise operations platform",
    summary:
      "A 40,000-line operations platform with six integrated modules: analytics, governance, AI classification, rebuttal engine, data unification, and control plane.",
    points: [
      "99.7% uptime with zero external dependencies",
      "Multi-stage agent pipeline with explicit JSON schemas, validation layers, and deterministic retry",
      "Hybrid retrieval combining TF-IDF over a historical corpus with GPT-4o synthesis",
    ],
    stack: ["JavaScript", "Google Apps Script", "GCP", "GPT-4o"],
    links: [
      { label: "Live", href: "https://orion.naitik.online" },
      { label: "Repo", href: "https://github.com/NaitikJoshiPro/orion-showcase" },
    ],
  },
  {
    index: "02",
    name: "Whale Wallet",
    kind: "Sovereign wealth preservation system",
    summary:
      "Non-custodial MPC wallet for high net worth individuals across 18 blockchains, with 2-of-3 threshold signing and a policy engine.",
    points: [
      "MPC threshold signing with velocity limits and policy enforcement",
      "AI concierge for white-glove support flows",
      "Sovereign inheritance flow for key succession",
    ],
    stack: ["MPC", "Node.js", "Policy engine", "18 chains"],
    links: [
      { label: "Live", href: "https://whale.naitik.online" },
      { label: "Repo", href: "https://github.com/NaitikJoshiPro/Whale-Wallet" },
    ],
  },
  {
    index: "03",
    name: "ØN Analytics Engine",
    kind: "Financial data pipeline",
    summary:
      "Python pipelines processing 2M+ financial records in under 30 seconds, replacing Excel workflows used by 50+ analysts.",
    points: [
      "2M+ records in under 30 seconds",
      "Replaced the reporting path for a 50+ analyst team",
      "Pandas and Apache Arrow over a normalized ETL layer",
    ],
    stack: ["Python", "Pandas", "Apache Arrow", "ETL"],
    links: [],
  },
  {
    index: "04",
    name: "n8n Automation Suite",
    kind: "Production workflow systems",
    summary:
      "12+ production workflows on self-hosted n8n with GPT-4o decision nodes, driving document classification, email triage, and fraud pattern flagging.",
    points: [
      "AI lead intelligence pipeline: scrape, summarize, score, route to CRM",
      "200+ leads per day at 85% qualification accuracy",
      "Removed four hours of daily manual research",
    ],
    stack: ["n8n", "GPT-4o", "Webhooks", "GCP"],
    links: [{ label: "Repo", href: "https://github.com/naitikjoshi-n8n" }],
  },
  {
    index: "05",
    name: "RAG Pipeline",
    kind: "Retrieval-augmented generation service",
    summary:
      "Embedding generation, Pinecone vector store, semantic retrieval, prompt assembly, and LLM synthesis, exposed as a FastAPI service.",
    points: [
      "Pinecone vector store with OpenAI embeddings",
      "LangChain chains, retrievers, prompt templates, and output parsers",
      "Served behind FastAPI with schema-validated responses",
    ],
    stack: ["Python", "LangChain", "Pinecone", "FastAPI"],
    links: [],
  },
  {
    index: "06",
    name: "LLaMA Fine-Tuning and Diffusion Work",
    kind: "Applied ML, self-directed",
    summary:
      "LLaMA-family fine-tuning via Hugging Face Transformers with LoRA adapters, plus four years of diffusion model work.",
    points: [
      "PyTorch training loops, dataset preparation, validation set evaluation",
      "LoRA adapters, DreamBooth checkpoints, textual inversion on Stable Diffusion bases",
      "Programmatic pipelines via diffusers, node graphs via ComfyUI",
    ],
    stack: ["PyTorch", "Transformers", "LoRA / PEFT", "diffusers"],
    links: [],
  },
  {
    index: "07",
    name: "NSHELL",
    kind: "Published security research",
    summary:
      "Admin-level reverse shell payload for USB Rubber Ducky, published on the official Hak5 Payload Hub under authorship.",
    points: [
      "Research on USB attack vectors and defensive countermeasures",
      "Adversarial thinking applied to trust boundaries and tool-call surfaces",
    ],
    stack: ["DuckyScript", "PowerShell"],
    links: [
      {
        label: "Payload Hub",
        href: "https://payloadhub.com/blogs/payloads/admin-reverse-shell",
      },
    ],
  },
  {
    index: "08",
    name: "Trading Zettelkasten",
    kind: "Open source knowledge system",
    summary:
      "Open source knowledge vault for traders built on Zettelkasten methodology, with interconnected graphs for market and macro analysis.",
    points: ["80+ stars, 17 forks", "Active community contributions"],
    stack: ["Obsidian", "Markdown", "Knowledge graphs"],
    links: [
      {
        label: "Repo",
        href: "https://github.com/NaitikJoshiPro/Trading-ZettleKasten",
      },
    ],
  },
  {
    index: "09",
    name: "Life OS",
    kind: "Full-stack productivity platform",
    summary:
      "Investment tracking, habit systems, and metrics-driven goal management, containerized and deployed on GCP Cloud Run with automated CI/CD.",
    points: ["Next.js and Node.js on Cloud Run", "Docker with automated CI/CD"],
    stack: ["Next.js", "Node.js", "Docker", "GCP Cloud Run"],
    links: [{ label: "Live", href: "https://life-os.naitik.online" }],
  },
];

export type Role = {
  period: string;
  title: string;
  org: string;
  meta: string;
  points: string[];
};

export const roles: Role[] = [
  {
    period: "Jul 2026 to present",
    title: "Founding Full-Stack Engineer",
    org: "DeltaWash (VendorLogic)",
    meta: "Pilot contract, 20 hrs/week, remote",
    points: [
      "Sole engineer on a multi-tenant B2B trade-credit SaaS platform: credit application intake, vendor pipeline, trade references, in-app messaging, KYC/KYB trust layer, deterministic credit scoring, and internal platform operations.",
      "Owns the full stack: Next.js 15 App Router, TypeScript strict mode, Prisma 6 against Supabase Postgres, Auth.js v5 with JWT sessions and Redis-backed revocation, Vercel Edge middleware with CSP nonce and role routing.",
      "Built a 10-role RBAC system with per-user permission overrides and a dual-mode business workspace via signed cookie overlay, letting one organization operate both vendor and customer flows without a second tenant.",
    ],
  },
  {
    period: "2025 to Aug 2026",
    title: "Risk Analyst, scope AI automation and systems",
    org: "Etech, Fortune 500 Partner",
    meta: "Vadodara, embedded with the AI and automation team",
    points: [
      "Embedded with the AI and automation teams reporting directly to the SVP: prompt engineering, LLM workflow design, RAG architecture, and production deployment across four enterprise platforms shipped in 60 days.",
      "Built a GPT-4o root cause analysis system handling 15,000+ cases per month with a 60% reduction in resolution time.",
      "Recovered $2M+ in disputed chargebacks across 86,000+ cases through AI-assisted pattern detection and automated evidence compilation. Deployed to GCP Cloud Run with Docker and automated CI/CD.",
    ],
  },
  {
    period: "Feb 2025 to Dec 2025",
    title: "Portfolio Manager and Markets Strategist",
    org: "Five Percent Online Ltd (The5ers)",
    meta: "Independent contractor via Rise Works, remote",
    points: [
      "Built an AI-integrated XAU/USD strategy: AI-generated signals paired with an MQL5 execution layer for automated order management across 4 to 5 FX pairs.",
      "Engineered sentiment-analysis scrapers ingesting financial news and macro feeds with LLM-based sentiment scoring feeding the signal generation layer.",
      "Compensation structured on success commission against positive net P&L. Engagement sustained for the full contracted term.",
    ],
  },
];

export const education = {
  degree: "B.Tech, Computer Science and Information Technology",
  org: "ITM SLS Baroda University, Vadodara",
  period: "2023 to 2027 (expected)",
};

export const stack = [
  {
    group: "Full-stack",
    items: [
      "Next.js 15 App Router",
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "FastAPI",
      "Prisma 6",
      "Supabase",
      "PostgreSQL",
      "Auth.js v5",
    ],
  },
  {
    group: "AI and ML",
    items: [
      "GPT-4o",
      "Anthropic Claude",
      "CopilotKit",
      "LangChain",
      "Pinecone",
      "LLaMA via Hugging Face",
      "PyTorch",
      "LoRA / PEFT",
      "RAG pipelines",
      "Multi-stage agent orchestration",
    ],
  },
  {
    group: "Automation",
    items: [
      "n8n (self-hosted)",
      "MQL5",
      "Webhook pipelines",
      "Google Apps Script",
      "AI workflow design",
    ],
  },
  {
    group: "Cloud and deployment",
    items: [
      "GCP Cloud Run",
      "BigQuery",
      "Compute Engine",
      "Vercel",
      "Docker",
      "Cloudflare",
      "Upstash Redis",
      "CI/CD",
    ],
  },
  {
    group: "Security",
    items: [
      "RBAC",
      "JWT session management",
      "AES-256-GCM",
      "bcrypt",
      "Rate limiting",
      "Audit logging",
      "Penetration testing",
      "Hak5 payload development",
    ],
  },
  {
    group: "Fintech",
    items: [
      "Multi-tenant SaaS",
      "KYC / KYB",
      "Credit scoring",
      "Chargeback analysis",
      "FX signal generation",
      "AI-assisted trading",
    ],
  },
];

export const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", value: "github.com/naitikjoshipro", href: profile.github },
  { label: "LinkedIn", value: "linkedin.com/in/joshinaitik", href: profile.linkedin },
  { label: "Resume", value: "PDF, one page brief", href: profile.resume },
];
