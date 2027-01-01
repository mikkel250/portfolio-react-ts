# Professional Experience

**Last Updated:** July 21, 2026  
**Version:** 2.1

## Overview

Software engineer with about six years of experience: Shopify at Kul, Jekyll and React at Dental Game Plan, Shopify and React at Jefferson Health, Angular at Intrinsic, ASP.NET at SFMOMA, and contract work in Python and React since. He has learned several of these stacks on the job.

## ✅ FACT-CHECK GUIDE (For AI Responses)

### Companies & Tenure (Cite These Exactly)
1. **SFMOMA** (September 2023 - May 2025) = 1 year 8 months
2. **Intrinsic (Google/Alphabet)** (January 2023 - May 2023) = 5 months  
3. **Jefferson Health** (November 2021 - January 2023) = 1 year 2 months
4. **Dental Game Plan** (April 2021 - December 2021) = 8 months
5. **Kul Inc.** (May 2020 - March 2021) = 10 months

### Key Metrics (Use Exact Numbers)
- **Performance improvements:** 18% (Kul), 25% (Jefferson Health)
- **Jefferson Health IT system:** 72 hours → 24 hours (3X improvement), 40,000 employees impacted
- **Angular learning:** ~3 weeks to working proficiency at Intrinsic/Google
- **SFMOMA:** $3 million annual online ticket sales, 1 year 8 months tenure, expanded museum accessibility to visitors with disabilities through WCAG 2.1 AA compliance. The effect on audience size was not measured.
- **Dental Game Plan:** Built 6 sites (40+ pages each), 100% client retention, 8 months tenure

### ❌ NEVER Say
- Specific team sizes (not documented for most roles)
- Budget amounts (not documented)
- Revenue impact (unless specifically stated above)
- "Led teams of X engineers" (trained teams, but no formal lead role)
- Zero or no downtime at Kul or SFMOMA
- That he was lead developer, or was promoted, at Jefferson Health (he was in charge of the Shopify project)
- Traffic or patient numbers for Jefferson Health's sites (he was not given figures)
- A percentage for how much the SFMOMA accessibility work grew the audience
- That he has used SQL Server (his SQL work is PostgreSQL, ClickHouse and Dune)
- For the analytics project: that every answer was correct, that the client confirmed the reference answers, that it reached real users or production, or that a question set or benchmark proves accuracy

---
## Software Engineer - Freelance 
**Duration:** May 2025 - present
**Location:** San Francisco, CA

### Context
Founder projects and contract work since leaving SFMOMA. After he launched the AI Recruiting Assistant (portfolio chat) in October 2025, a profitable bootstrapped startup, then in stealth mode, hired Mikkel on contract to build a natural-language-to-SQL analytics proof of concept: a business user asks a question about sales data in plain English and gets a table, a short written answer and, on request, a chart. He took it from vague requirements to a proof of concept in under three months and handed it off on staging in 2026, before real users. He also continues multi-agent tooling and the recruiting assistant itself. See `projects.md` for the full write-up.

### Key Accomplishments 
-	Designed a multi-agent orchestration system for routing coding tasks across frontier models based on task shape, risk, and cost/output tradeoffs (personal project, informed by daily use of coding agents).
-	Built a natural-language-to-SQL analytics proof of concept (the "plain-English analytics agent" on his CV) as sole engineer (Python, FastAPI, Vanna, ClickHouse, Claude models, React, TypeScript). It ran on a staging server, inside the client's existing React Router app.
-	Built its schema and prompt layer (the "semantic layer" on his CV) for two organizations (each routed to its own database), checks that run before each query, error recovery, a chart tool with 10 chart types, usage logging, the chat panel, and the server-side proxy and role permissions in the client's app. Vanna supplied the agent loop and chat endpoints. He wrote the semantic layer after the model kept inventing columns. It lives in the prompt and maps business terms and metrics, such as profit, to real columns: one main table each for the two organizations, with no joins. Enforcing it outside the prompt went on the roadmap. Of 48 development questions that hit a SQL error, 37 ended with a query that ran.
-	Built a multi-tier model router that starts on the cheapest model and moves to a stronger model after an error. Estimated model cost was about 73% lower than running everything on Opus, based on 1,685 logged development calls.
-	Evaluated 15+ open-source and commercial models on SQL quality, instruction following, latency and hosting, and recommended managed APIs over self-hosting. About a dozen were open source. The CEO had wanted to buy hardware and self-host. The largest open source models wrote SQL that ran, but only about a third of their answers were right. He recommended Claude's API, at about 3 cents a call, over an estimated $50K to $100K in hardware, and the CEO agreed.
-	The client's team had no questions with validated answers, so he reviewed the strongest model's SQL and used those answers as the reference for cheaper models. Automated Pytest cases checked that queries ran and used the right table and columns, which isn't the same as checking that answers were right. He also fixed queries that ran but misled, such as comparing a partial month with a full one: proper handling of incomplete dates rose from 30% to 97% of queries after a prompt change.
-	Personal project, not client work: built the AI resume assistant on his portfolio site, with multi-provider fallback (Gemini, Claude, OpenAI and others) and LangSmith and Langfuse tracing. It is live on Vercel.

### Technologies and Skills
Python (FastAPI), TypeScript, JavaScript, React, React Router, Vanna, Anthropic, OpenAI, Gemini, and open source LLMs, prompt design, context engineering, RAG, LangSmith, model/tool evaluation, Pytest, automated validation, regression testing, failure analysis, ClickHouse, Vercel, REST APIs

### Delivery
The analytics proof of concept was delivered on scope and on contract, with a documented architecture for the client's engineering team.

### Technical Challenges & Solutions
For the analytics proof of concept, a query that runs can still return the wrong answer. The client's team had no questions with validated answers. So Mikkel ran the questions on the strongest model, reviewed its SQL and used those answers as the reference for cheaper models. Automated Pytest cases checked that queries ran and used the right table and columns, which isn't the same as checking that answers were right. He also fixed queries that ran but misled, such as comparing a partial month with a full one. Proper handling of incomplete dates rose from 30% to 97% of queries after a prompt change.
Designed a multi-agent orchestration workflow that routes work across models based on task type, cost, and capability fit — specifically to compensate for where frontier coding agents fail. For example, most agents skip proper codebase orientation before starting large tasks. Built a dedicated agent using Gemini's 1M context window to scan first and hand structured findings downstream. Every implementation step also runs through a reviewer subagent that surfaces areas needing human attention — downstream dependencies, affected modules, edge cases — so his review effort goes where it's actually needed. 

---

## Software Engineer - Full Stack | San Francisco Museum of Modern Art
**Duration:** September 2023 - May 2025  
**Location:** San Francisco, CA

### Context
SFMOMA, one of the largest modern art museums in the US, needed to modernize their ticketing platform while maintaining complex integrations with Tessitura CRM. He was the sole engineer responsible for the entire front end of the ticketing system, serving thousands of daily visitors and managing millions in annual revenue.

### Key Accomplishments

- **Led WCAG 2.1 AA Compliance Initiative:** Spearheaded accessibility overhaul across entire ticketing platform using Axe DevTools and manual screen reader testing. Achieved zero critical defects in pre-audit QA, ensuring legal compliance and expanding access to diverse audiences including visitors with disabilities.

- **Streamlined Checkout Integration:** Implemented third-party payment widget to replace custom credit card form, adapting fonts and colors to match SFMOMA's design system for visual consistency. Ensured smooth integration with existing ticketing flow while maintaining PCI compliance through vendor-managed payment processing.

- **Pioneered Testing Infrastructure:** Introduced Jest testing framework to legacy codebase with zero prior test coverage. Created initial test suite and documented testing patterns for team adoption. Set foundation for future CI/CD integration.

- **Built Internal Admin Tools:** Created GUI interface allowing non-technical staff to update CRM database fields without editing raw JSON. Eliminated bottleneck where all updates had to go through head of CRM, democratizing database updates across marketing and operations teams. Reduced errors from manual JSON editing while maintaining data integrity with Tessitura CRM.

- **Enhanced Interactive Gallery Visualization Tool:** Took initiative beyond primary responsibilities to revive dormant 3D museum model sitting unused on AWS EC2. Partnered with Senior Technical Program Manager to augment model with gallery restriction overlays, implementing text annotations and color-coding system in collaboration with legal and exhibition design teams. Transformed forgotten asset into practical planning tool, eliminating need to search document archives for space constraints.

- **Managed Critical System Upgrades:** Oversaw all front end preparation and post-upgrade QA for .NET Core migration and Tessitura platform upgrade, with minimal downtime for a system processing millions in annual transactions.

### Technologies & Skills
ASP.NET Core, Razor Pages, JavaScript ES6+, HTML5, SCSS, Tessitura CRM API, Jest, Axe DevTools, Azure DevOps, Git, Jira, Bitbucket, Gulp, Node.js, NPM, JQuery

### Business Impact
Expanded museum accessibility to visitors with disabilities through WCAG 2.1 AA compliance. Revived dormant technology investment into practical tool routinely used by legal and exhibition teams. Improved internal efficiency by eliminating CRM bottlenecks and reducing JSON-related data errors. Maintained stability of ticketing platform processing ~$3 million in annual online ticket sales with zero critical incidents during tenure.

### Technical Challenges & Solutions
**Challenge:** Inherited legacy system, with 400+ item backlog, while simultaneously managing critical upgrades (.NET/Tessitura migration, payment provider transition). Tessitura backend - designed for performing arts venues - required constant adaptation for museum use cases, handling ticketing, CRM, donations, and memberships through one tightly-coupled system.
**Solution:** Balanced sprint work between backlog reduction and strategic improvements. Learned Tessitura's niche architecture to work effectively within its constraints. Prioritized high-impact items while maintaining system stability during major transitions. Successfully completed payment provider migration and .NET/Tessitura upgrade with minimal downtime despite system complexity.

---

## UI/UX Developer | Intrinsic (Alphabet/Google X)
**Duration:** January 2023 - May 2023  
**Location:** San Francisco, CA (Contract via Nelson Connects)

### Context
Intrinsic, an Alphabet company democratizing industrial robotics, needed to build enterprise-grade workflow tools for robotics engineers. Joined a team of 6 working in Google's massive monorepo to deliver UI components for their custom robotics platform.

### Key Accomplishments

- **Shipped in Google's Monorepo:** Shipped production Angular/TypeScript components through Google's rigorous engineering process - Piper version control, Bazel builds, multi-stage code reviews. Maintained 100% test coverage and zero P1 incidents across all features.

- **Translated Design to Production:** Partnered with product designers to convert Figma prototypes into pixel-perfect, responsive UI components using Material Design system. Components processed real-time robotics telemetry data, displaying complex workflows for non-technical operators managing $1M+ equipment.

- **Accelerated Team Velocity:** Contributed to 2-week sprint cycles with clear technical documentation and proactive communication. Worked with product managers and designers to turn prototypes into features.

### Technologies & Skills
Angular 15, TypeScript 5, Material UI, RxJS, Google Piper/Bazel, Kubernetes, Jasmine/Karma, Figma

### Business Impact
Contributed to enterprise robotics platform. Delivered Angular/TypeScript components that passed Google's rigorous code review standards and maintained zero P1 incidents throughout engagement.

### Technical Challenges & Solutions
**Challenge:** Learn Angular and Google's proprietary internal frameworks (custom Material UI and testing libraries) with no prior Angular experience.
**Solution:** Demonstrated exceptional self-directed learning by analyzing existing codebases and extracting patterns from similar projects in the monorepo, often with little or no documentation. Within ~3 weeks, reached independent working proficiency and was shipping production components that passed Google's rigorous multi-stage review process. Proved ability to quickly master new technologies through code comprehension and pattern recognition rather than formal documentation.
---

## Software Engineer - Front End | Jefferson Health
**Duration:** November 2021 - January 2023  
**Location:** Remote (Contract via TekSystems)

### Context
Jefferson Health, a 40,000-employee healthcare system and university, needed to modernize their branding. Initially contracted for 4 months as part of a 3-developer team, he was retained for 14 months total. He was in charge of all the work on the Shopify project, but was not the lead developer of the whole team. Primary focus was the Shopify storefront, with additional contributions to the Marcus Institute website and development of an internal React-based ticket routing system.

### Key Accomplishments

- **Built React-Based IT Routing System:** Developed internal support ticket routing application using React, TypeScript, and Next.js that intelligently directed requests across departments. Reduced average ticket response time from 72 hours to 24 hours (3X improvement), directly impacting 40,000 employees' productivity.

- **Modernized Development Workflow:** Single-handedly transformed direct-to-production edits into professional CI/CD pipeline. Migrated from GitLab to GitHub integration, implemented protected branches, established PR review process, and trained entire team on Shopify CLI. Zero deployment failures after implementation.

- **Led Shopify 2.0 Migration:** Architected and executed complete platform migration from Shopify 1.x to 2.0. Converted 50+ Liquid templates to JSON schema, refactored legacy code into modular sections, and optimized data loading. Admin panel responsiveness doubled.

- **Implemented Design System:** Collaborated with design team to implement company-wide visual identity on specific digital properties. Delivered pixel-perfect components matching new brand guidelines, keeping the Jefferson Health web properties consistent.

- **Performance Optimization Success:** Reduced storefront load time by 25% using Lighthouse and PageSpeed insights. Implemented critical CSS inlining, tree shaking, image lazy loading, and JavaScript deferral strategies that improved Core Web Vitals scores from "Needs Improvement" to "Good" across all metrics.

- **Contract extended due to outstanding Performance:** Originally contracted for 4 months, contract was extended an additional 10 months due to outstanding performance during original tenure, for a total of a 14 month contract.

### Technologies & Skills
React 18, TypeScript 4, Next.js 13, Shopify Liquid, JavaScript ES6+, SCSS, GitHub Actions, Shopify CLI, GraphQL, Webpack, Lighthouse

### Business Impact
IT routing system improved employee productivity across the 40,000-person organization by eliminating manual ticket routing between departments, reducing average response time from 72 to 24 hours. Shopify performance improvements (25% faster load times) enhanced user experience for customers purchasing wellness products and booking services. Development workflow transformation enabled parallel development for 3-person team and eliminated production incidents that previously occurred regularly, establishing a professional SDLC where none existed before.

### Technical Challenges & Solutions

**Challenge:** Jefferson Health's Shopify team was editing production code directly with no version control, code review, or testing. While Shopify offered basic rollback functionality (restore by date), there was no commit history or context about what changed, making it nearly impossible to understand or safely revert changes. Multiple developers couldn't work simultaneously, and deployment failures were accepted as normal.

**Solution:** Architected and implemented complete SDLC transformation:

- **Version Control:** Migrated codebase to Shopify's GitHub integration with proper branching strategy (main, staging, feature branches). Now had meaningful commit messages and full change history instead of just timestamps.
- **Parallel Development:** Multiple developers could work on separate feature branches simultaneously, then merge to main through PR process - impossible in previous direct-edit workflow.
- **Code Review:** Established required PR review process with protected branches, ensuring all changes were reviewed before reaching production.
- **Staging Environment:** Set up proper staging/testing phase using Shopify CLI for local development and staging environment for validation before production deployment.
- **Smart Rollback:** Git history meant reverting changes was now surgical - could identify exactly what changed and why, rather than blindly restoring to a date and hoping for the best.
- **Team Training:** Created comprehensive documentation and conducted training sessions to ensure team adoption of new workflow.

**Impact:** Zero deployment failures post-implementation. Team velocity increased as developers could work in parallel without conflicts. When issues arose, rollbacks went from "restore to a date and cross fingers" to "revert specific commit with full context."

---

## Software Engineer - Front End | Dental Game Plan
**Duration:** April 2021 - December 2021  
**Location:** Remote

### Context

Dental Game Plan, a specialized web agency serving dental practices nationwide, operated with a custom Jekyll static site generator framework. As the sole front end developer, he owned the complete front end pipeline: receiving designer mockups approved by clients, building custom templates in the Jekyll SSG system, generating static sites, and collaborating with non-technical team members who handled client data population while he completed technical implementation.

### Key Accomplishments

- **Built 6 Large-Scale Client Sites:** Delivered 6 major client websites (40+ pages each) from designer mockups to production deployment. Translated Adobe XD designs into Jekyll templates using HTML, SCSS, Liquid, and YAML, then collaborated with team to populate client-specific content and launch sites on AWS infrastructure.

- **Created Reusable Template System:** Architected templates that could be reused across multiple clients with the same design. The templates cut a typical site build from about 2 weeks to about 2 days.

- **Landing Pages:** Also shipped landing pages in React, Next.js and TypeScript. The large client sites were Jekyll, not React.

- **Enhanced Jekyll SSG Framework:** Made continuous improvements to the custom static site generator based on feedback from CEO, CTO, designers, and support staff. Increased framework flexibility and stability, making it easier to implement client customizations and new features.

- **Enabled Non-Technical Team Contributions:** Built content management workflow that allowed non-developers to populate client data independently, with Mikkel handling technical implementation. This division of labor accelerated overall delivery and freed developers to focus on template creation rather than data entry.

- **Achieved 100% Client Retention:** All 6 large-scale sites he built remain active in production years after deployment, demonstrating high-quality implementation and client satisfaction. Each site continues serving dental practices with 40+ pages of content, consistent performance, and zero critical issues requiring rebuilds.

### Technologies & Skills
React 17, TypeScript, Next.js, Jekyll, Liquid, YAML, HTML5, SCSS, AWS EC2, Git, Adobe XD

### Business Impact

Reusable template system transformed economics of site delivery - the templates cut a typical site build from about 2 weeks to about 2 days. This enabled company to offer "proven designs" at lower cost/faster delivery, becoming competitive advantage for client acquisition. **100% of clients he built sites for remain active customers** - all 6 sites are still running in production years later, demonstrating quality and client satisfaction with deliverables.

### Technical Challenges & Solutions
**Challenge:** Building reusable Jekyll templates that could accommodate diverse client needs while maintaining code quality and avoiding technical debt as template library grew.

**Solution:** Established modular component architecture with clear separation between core template structure and customizable elements. Created comprehensive documentation of template patterns and YAML configuration options. This enabled non-developers to safely make content changes while he maintained the technical foundation, scaling to 6 production sites without architectural refactoring.

---

## Software Engineer - Front End | Kul Inc.
**Duration:** May 2020 - March 2021  
**Location:** Remote

### Context
Early-stage startup in the health and beauty space exploring multiple business models. As the second technical hire, he owned the entire customer-facing Shopify platform while the company pivoted through different strategies, requiring extreme agility and rapid iteration.

### Key Accomplishments

- **Led Complete Rebrand Migration:** Executed full platform rebrand from in 3 weeks with only a few minutes of downtime at cutover. Migrated inventory, customer data, and order history while updating all visual assets and copy.

- **Built Data Visualization System:** Developed customer rewards dashboard using JavaScript with c3.js, d3.js, and Three.js, showing data from PostgreSQL.

- **Production Incident:** Took the 6 a.m. call when a contractor's push knocked the store offline, found the problem and got it back up.

- **Optimized for Conversion:** Reduced page load time by 18% through aggressive optimization including deferral, code-splitting, tree-shaking, and lazy loading.

- **Startup Agility:** Successfully navigated 4 major pivots in business model, rapidly prototyping new features including subscription service, loyalty program, and B2B portal. Each pivot delivered within 2-3 week sprints, demonstrating exceptional adaptability.

### Technologies & Skills
Shopify, Liquid, HTML, SCSS, JavaScript ES6+, Three.js, d3.js, c3.js, Git, Bitbucket, ThemeKit, webpack

### Business Impact

Enabled company to rapidly test multiple business models through fast 2-3 week development cycles for each major pivot. Rebrand migration executed with only a few minutes of downtime at cutover during critical transition period. Performance optimization (18% load time reduction) and flexible platform architecture supported business exploration across subscription service, loyalty program, and B2B portal strategies. Demonstrated ability to deliver high-quality technical work in fast-paced, high-ambiguity startup environment.

### Technical Challenges & Solutions
**Challenge:** Delivering 4 major business model pivots in under a year while maintaining code quality and avoiding technical debt from rushed implementations.

**Solution:** Built flexible component architecture that could be reconfigured rather than rebuilt for each pivot. Prioritized modularity and clean interfaces that allowed rapid feature swapping. Despite fast iteration cycles (2-3 weeks per pivot), platform remained stable with zero critical incidents throughout tenure.

---

## Career Transition & Background

### Pre-Engineering Experience (Brief)

Before transitioning to software engineering, Mikkel spent about five years at Marathon Products (2015-2020), a small manufacturer of data-logging hardware and software. He handled all technical customer support, from setup and calibration to getting data out of the devices, and was promoted to manager. He rewrote the documentation and support process, cutting support tickets 30% and repeat issues 75%. He set up a help desk system (about 50% faster response, zero lost tickets after launch) and a bug tracking system (bugs fixed 25% faster). He managed the production team, improving efficiency 15% and cutting processing errors 10%, and administered the ISO 9001 compliance program. Together the process improvements saved the company 100+ hours a year. He measured these figures.

What carries over: working with non-technical people, writing clear documentation and improving processes.

**Why he moved to engineering:** The intellectual challenge and creative problem-solving of software development appealed to him, along with continuous learning and building things.

---

## Core Competencies & Specializations

### Technical Expertise

- **Front End:** Strongest area. Web fundamentals (HTML5, CSS3, SCSS, JavaScript ES6+), with experience in the React ecosystem (React, TypeScript, Next.js), Angular, Jekyll, Shopify (Liquid), and ASP.NET Razor Pages. Cut load time by 18% at Kul and about 25% at Jefferson Health.

- **Full-Stack:** Comfortable across the stack with Python, Node.js, ASP.NET, Next.js, and various databases. Can own features end-to-end and understand backend constraints when designing front end solutions.

- **AI/ML:** Early adopter integrating LLMs and generative AI into applications. Experience with prompt engineering and MCP servers. Built this AI assistant, a personal project that is live in production. Also built an NL-to-SQL analytics proof of concept on contract, as sole engineer, which ran on a staging server. Designed a multi-agent orchestration workflow that routes work across models based on task type, cost, and capability fit — specifically to compensate for where frontier coding agents fail. For the analytics proof of concept, evaluated 15+ open-source and commercial LLMs.

- **DevOps/Infrastructure:** Built the CI/CD pipeline at Jefferson Health. Has used AWS (EC2, S3), Azure DevOps and Docker. Kubernetes is limited exposure at Intrinsic only. He is not a DevOps specialist.

### Working With Others

Clear communication with non-technical people, from his support and management background. Trained the Jefferson Health team on a new workflow. Comfortable with async, remote collaboration.
