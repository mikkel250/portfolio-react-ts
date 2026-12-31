export type WorkExperienceSubrole = {
  heading: string;
  bullets: string[];
};

export type WorkExperienceEntry = {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  logo: string;
  description?: string[];
  blurb?: string;
  subroles?: WorkExperienceSubrole[];
};

export const workExperience: WorkExperienceEntry[] = [
  {
    company: "Stealth Startups",
    role: "Software Engineer (Contract)",
    startDate: "2025-05-01",
    endDate: "present",
    location: "Remote",
    logo: "/images/logos/stealth.png",
    blurb:
      "Contract engineering for early-stage, bootstrapped startups while building an independent founder project; work below is organized by engagement.",
    subroles: [
      {
        heading: "AI Assistant — Founder Project",
        bullets: [
          "Built an AI résumé assistant on portfolio site (Next.js/React, serverless API routes, multi-provider LLM fallback across Anthropic, OpenAI, and Gemini, LangSmith/Langfuse observability) as a live founder project; the architecture caught the attention of a bootstrapped startup CEO, who contracted a more sophisticated version for their BI use case — becoming the proof of concept below.",
        ],
      },
      {
        heading:
          "NL-to-SQL Analytics Proof of Concept — contracted engagement for a profitable stealth startup client",
        bullets: [
          "Built a natural-language-to-SQL analytics proof of concept end to end as sole engineer (Python, FastAPI, Vanna, ClickHouse, React), turning vague, incomplete requirements into working software for a stealth client serving customers with $10M-$100M+ in annual revenue.",
          "Designed a schema and prompt layer that maps each organization's business terms to ClickHouse SQL, for two organizations, each routed to its own database.",
          "Built pre-execution SQL checks (ClickHouse EXPLAIN, row limits, automatic syntax repair) with read-only execution. Failed queries go back to the model with the error and a hint.",
          "Built a multi-tier LLM router that starts on the cheapest model and moves to a stronger one after an error, for an estimated 73% lower model cost than running everything on Opus (1,685 logged development calls).",
          "The client had no validated answers to test against, so reviewed the strongest model's SQL and used its answers as the reference for cheaper models. Also fixed queries that ran but misled, such as comparing a partial month with a full one: proper handling of incomplete dates rose from 30% to 97% of queries.",
          "Evaluated 15+ open-source and commercial LLMs on SQL quality, instruction following, latency and hosting, and recommended managed APIs over self-hosting.",
          "Integrated the proof of concept into the client's existing React Router app on staging: chat panel, authenticated server-side proxy, role-based permissions and a chart tool with 10 chart types.",
          "Delivered it on scope and on contract, with a documented architecture for the client's engineering team.",
          "Ran Lighthouse and Axe accessibility checks as standard practice throughout frontend development.",
        ],
      },
      {
        heading: "DeFi Analytics Dashboards — delivered to a stealth startup",
        bullets: [
          "Shipped 4 Dune Analytics dashboards for a second client: complex SQL pipelines over large on-chain datasets supporting real-time financial analysis.",
        ],
      },
    ],
  },
  {
    company: "San Francisco Museum of Modern Art",
    role: "Software Engineer - Full Stack",
    startDate: "2023-09-01",
    endDate: "2025-05-01",
    description: [
      "Built ticketing platform features (ASP.NET, JavaScript, HTML/SCSS) integrating with Tessitura CRM APIs; maintained existing architecture while adding new functionality",
      "Led WCAG 2.1 AA compliance sprint: zero critical defects in pre-audit QA across entire platform",
      "Supported front end through major infrastructure upgrades (.NET Core, CRM migrations) with minimal disruption",
      "Introduced Jest testing for JavaScript components and readied it for CI/CD pipeline",
    ],
    location: "San Francisco, CA",
    logo: "/images/logos/sfmoma.png",
  },
  {
    company: "Intrinsic (Alphabet/Google X)",
    role: "UI/UX Developer (Contract)",
    startDate: "2023-01-01",
    endDate: "2023-05-01",
    description: [
      "Built production Angular/TypeScript components in Google's monorepo (Piper/Bazel) consuming internal APIs",
      "Delivered scalable UI features through automated builds and multi-stage testing in cloud infrastructure",
      "Translated Figma designs to functional interfaces; maintained 100% test coverage standards in large-scale environment",
      "Collaborated with engineering teams on API integration requirements; communicated technical constraints and solutions",
    ],
    location: "Mountain View, CA",
    logo: "/images/logos/google.png",
  },
  {
    company: "Jefferson Health",
    role: "Software Engineer - Front End (Contract)",
    startDate: "2021-11-01",
    endDate: "2023-01-01",
    description: [
      "Built React/TypeScript/Next.js IT support ticket routing tool; improved support ticket response times 3X",
      "Modernized entire Shopify development workflow: migrated to GitHub integration with protected branches, Shopify CLI for local dev, and automatic deployments—creating a proper dev-to-test-to-prod pipeline; trained the team on new practices",
      "Migrated Shopify 1.x to 2.0: converted all Liquid templates to JSON schema, doubling admin panel speed",
      "Reduced storefront load time ~25% through performance optimization (code-splitting, lazy loading, deferral)",
    ],
    location: "Philadelphia, PA",
    logo: "/images/logos/jefferson.png",
  },
  {
    company: "Dental Game Plan",
    role: "Software Engineer - Front End",
    startDate: "2021-04-01",
    endDate: "2021-12-01",
    description: [
      "Regularly shipped React/TypeScript/Next.js landing pages for various clients during tenure",
      "Shipped 6 Jekyll Static Site Generator sites for healthcare clients; updated and optimized existing client sites",
      "Extended custom SSG framework architecture with reusable templates, cutting a typical site build from about 2 weeks to about 2 days",
    ],
    location: "Remote",
    logo: "/images/logos/dgp.png",
  },
  {
    company: "Kul Inc.",
    role: "Software Engineer - Front End",
    startDate: "2020-05-01",
    endDate: "2021-03-01",
    description: [
      "Second technical hire; owned the entire Shopify storefront (Liquid, HTML, SCSS and JavaScript) while the company explored multiple revenue models",
      "Led a full rebranding and migration over 3 weeks, with only a few minutes of downtime at cutover, during a strategic pivot",
      "Built front end for rewards system with data visualization and charts (c3.js, d3.js, Three.js)",
      "Experienced startup reality: rapid experimentation, trying multiple business models, competing priorities and rapid strategy shifts",
      "Optimized performance of the storefront, cutting load times by ~18% (code-splitting, lazy loading, deferral)",
    ],
    location: "San Francisco, CA",
    logo: "/images/logos/kul.png",
  },
  {
    company: "Marathon Products",
    role: "Manager",
    startDate: "2015-01-01",
    endDate: "2020-01-01",
    description: [
      "Managed production team, improved efficiency 15%, reduced processing errors 10%",
      "Implemented Help Desk system: ~50% faster response, zero lost tickets after launch",
      "Spearheaded Bug Tracking system adoption, increasing bug fix speed by 25%",
      "Achieved 30% fewer support tickets and a 75% drop in repetitive issues through documentation overhaul",
      "Administered and streamlined ISO 9001 compliance program",
      "Process improvements listed above saved company 100+ hours annually",
      "Transitioned to software engineering for continuous technical challenges",
    ],
    location: "San Francisco, CA",
    logo: "/images/logos/marathon.png",
  },
];
