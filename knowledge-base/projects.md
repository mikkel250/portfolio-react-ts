# Technical Projects

**Last Updated:** July 21, 2026  
**Version:** 2.1

## Overview
This is a list of projects that Mikkel built outside of work, aka side projects, aka personal projects, a common practice in software development. Mikkel builds side projects for two purposes, with his favorites covering both: learning new technologies and solving specific problems. These projects demonstrate hands-on experience with diverse tech stacks and his ability to ship complete, functional applications.

---

## AI Recruiting Assistant (This Project!)
**Type:** Personal Project (Professional Application)  
**Status:** Live in Production (Launched October 2025)  
**Integration:** Built into portfolio website (see Portfolio Website project)

### Description
AI-powered recruiting assistant that analyzes job descriptions and answers questions about professional background. **Integrated into portfolio site as expandable chat widget**, serving dual purpose: demonstrates LLM skills and streamlines recruiter vetting.


### Technologies
Next.js 15, React 18, TypeScript 5, Next.js API Routes (Node.js runtime), multiple LLM APIs (Google, DeepSeek, Anthropic, OpenAI), Tailwind CSS, Framer Motion, Aceternity UI

### Key Features
- Three-state expandable chat widget (minimized, compact, maximized)
- Job description analysis with automated requirement matching
- RAG-based knowledge retrieval from structured markdown knowledge base
- In-memory rate limiting: 15 messages per hour per IP and per session, plus a burst of 3 per second. Resets on serverless cold start.
- Prompt guardrails for appropriate information sharing and marketing tone
- Meta-awareness: can explain its own technical implementation and design decisions

### Technical Highlights
- **MVP-first approach:** Google's free tier is the primary, with DeepSeek and Anthropic as the code-default fallbacks and OpenAI only when it is configured. Model ids live in code so this writeup does not pin a version. The point is the judgment: ship on the free tier, keep a fallback path, and switch models without a rewrite.
- **Simple RAG implementation:** Keyword-based retrieval without vector database for faster MVP iteration
- **Marketing-focused prompt engineering:** System prompts designed to effectively sell candidate using benefit-focused language
- **Modern UI with Aceternity:** Professional, polished interface using Framer Motion animations

### Business Impact
Demonstrates full-stack + AI integration capabilities to potential employers while providing a unique differentiator in a competitive job market. Shows pragmatic technical decision-making through MVP strategy and cost optimization. Serves as live portfolio piece that recruiter can interact with. Directly led to paid freelance work: a client saw this assistant, recognized a similar natural-language query (NL-query) use case, and hired Mikkel on contract to build a natural-language analytics proof of concept (see NL-to-SQL Analytics Proof of Concept below).

---

## NL-to-SQL Analytics Proof of Concept
**Type:** Paid Contract  
**Status:** Proof of concept, delivered on scope and on contract; ran on a staging server

### Description
His CV calls this the "plain-English analytics agent". A proof of concept Mikkel built as sole engineer, on contract, for a profitable, bootstrapped startup. A business user asks a question about sales data in plain English and gets a table, a short written answer and, on request, a chart. It ran on a staging server, inside the client's existing React Router app.

### Technologies
Python, FastAPI, Vanna (an open-source agent framework), ClickHouse, Claude models, React, TypeScript, Pytest

### What Mikkel Built
Vanna supplied the agent loop and chat endpoints. Mikkel built:
- The schema and prompt layer (the "semantic layer" on his CV) that maps business terms to ClickHouse SQL, for two organizations, each routed to its own database. The schema reaches the model through the prompt.
- Checks that run before each query (ClickHouse EXPLAIN, row limits, automatic syntax repair), with read-only execution
- Error recovery: a failed query goes back to the model with the error and a hint
- A multi-tier model router that starts on the cheapest model and moves to a stronger model after an error
- A chart tool with 10 chart types
- Usage logging
- Automated tests
- The chat panel, plus the authenticated server-side proxy and role permissions in the client's app

### Results
- **Model cost:** Estimated at about 73% lower than running everything on Opus, based on 1,685 logged development calls. About 12% of those calls ran above the cheapest tier.
- **Error recovery:** Of 48 development questions that hit a SQL error, 37 ended with a query that ran.
- **How answers were checked:** The client's team had no questions with validated answers. So Mikkel ran the questions on the strongest model, reviewed its SQL and used those answers as the reference for cheaper models. Automated Pytest cases checked that queries ran and used the right table and columns, which isn't the same as checking that answers were right. He also fixed queries that ran but misled, such as comparing a partial month with a full one. Proper handling of incomplete dates rose from 30% to 97% of queries after a prompt change.
- **Model evaluation:** Evaluated 15+ open-source and commercial models on SQL quality, instruction following, latency and hosting, and recommended managed APIs over self-hosting.

---

## React eCommerce Store
**Type:** Personal Project (Learning & Portfolio)  
**Status:** Complete  
**Links:** [GitHub](https://github.com/mikkel250/react-ecommerce) | [Live Demo](https://react-ecommerce-production-b661.up.railway.app)

### Description
Full-stack mock online clothing store demonstrating complete eCommerce workflow from product browsing to checkout with payment processing.

### Technologies
React, Redux, Node.js, Express, Firebase (database + authentication), Stripe API (payment processing), Railway (hosting)

### Key Features
- Complete shopping cart functionality with add/remove/update
- User authentication and account management via Firebase
- Stripe integration for mock payment processing
- Redux state management across application
- Responsive design for mobile and desktop

### Technical Highlights
Built complete full-stack application with authentication, database, API integration, and payment processing. Demonstrates understanding of eCommerce architecture and ability to integrate multiple third-party services. Also includes GraphQL implementation variant demonstrating API flexibility.

**Related:** [GraphQL implementation demo](https://github.com/mikkel250/react-graphql)

---

## DeFi Analytics Dashboards
**Type:** Paid Freelance Work (Professional)  
**Status:** Complete  
**Links:** [Live on Dune Analytics](https://dune.com/uniwizards/eth-alt-pool-analytics-v4)

### Description
Created 4 comprehensive Dune Analytics dashboards analyzing tens of thousands of Ethereum L1/L2 liquidity pools with real-time comparative analysis.

### Technologies
Dune Analytics SQL, PostgreSQL queries, Ethereum blockchain data, complex data pipelines

### Key Features
- 28 background queries powering real-time analytics
- Comparative analysis across multiple liquidity pools
- Visualizations of DeFi protocol performance
- On-chain data aggregation and transformation

### Technical Highlights
Demonstrates ability to work with complex data pipelines, blockchain technology understanding, and SQL expertise. Built sophisticated queries handling massive datasets for real-time financial analytics. Shows interest in emerging technologies (DeFi, blockchain) and ability to create data-driven insights.

---

## Professional Portfolio Website
**Type:** Personal Project (Professional Tool)  
**Status:** Live in Production (Updated October 2025, ongoing refinements)  

### Description
Modern, professional portfolio built with Next.js and Aceternity UI showcasing technical projects and professional experience. **Features integrated AI recruiting assistant** (see separate project entry) providing interactive way for recruiters to learn about Mikkel's background.

### Technologies
Next.js 14, React 18, TypeScript 5, Tailwind CSS, Framer Motion, Aceternity UI (DevPro template), Vercel

### Key Features
- Dark-mode-first professional aesthetic (Linear-inspired)
- **Integrated AI recruiting assistant** (expandable chat widget - see AI Recruiting Assistant project)
- Project showcase with live demos
- Professional experience timeline
- Responsive design with smooth animations

### Technical Highlights
Built on Aceternity UI's DevPro template for professional appearance while customizing content and integrating custom AI assistant feature. Demonstrates ability to work with modern component libraries while extending functionality. Shows pragmatic build-vs-buy decision making (template for foundation, custom development for differentiator).

### Business Impact
Serves as primary job search tool showcasing both technical capabilities and professional presentation. AI assistant integration provides unique differentiator in competitive market. Professional appearance and modern tech stack (Next.js, Tailwind) align with industry standards and job market demands.

---

## Face Recognition App
**Type:** Personal Project (Learning & Portfolio)  
**Status:** Complete  
**Links:** [GitHub](https://github.com/mikkel250/face-recognition)

### Description
Full-stack application enabling users to upload photos and perform real-time face recognition and detection.

### Technologies
React, Express, Node.js, PostgreSQL, Clarifai API

### Key Features
- Image upload and processing
- Real-time face detection via Clarifai API
- User accounts with authentication
- PostgreSQL database for user data
- RESTful API architecture

### Technical Highlights
Demonstrates full-stack capabilities with frontend, backend API, database, and third-party ML API integration. Shows understanding of image processing workflows and machine learning service integration.

---

## Smart Contract for Freelance Work Agreements
**Type:** Personal Project (Learning - Web3 Exploration)  
**Status:** Complete  
**Links:** [GitHub](https://github.com/mikkel250/SoftwareDevSmartContract) | [Live Demo](https://freelancersmartcontract.netlify.app)

### Description
Blockchain-based smart contract system for managing freelance work agreements and payments.

### Technologies
Solidity, Ethereum, Web3.js, React, blockchain integration

### Key Features
- Smart contract deployment and interaction
- Freelance agreement management on blockchain
- Modern React frontend for contract interaction
- Demonstrates blockchain technology implementation

### Technical Highlights
Shows exploration of Web3 technologies and blockchain development. Built smart contract logic with Solidity and integrated with React frontend, demonstrating ability to work with emerging technologies and decentralized systems.

---

## Bootstrap Store
**Type:** Personal Project (Learning - Frontend Fundamentals)  
**Status:** Complete  
**Links:** [GitHub](https://github.com/mikkel250/bootstrap-store) | [Live Demo](https://mikkel250.github.io/bootstrap-store/)

### Description
Demo online ceramics store showcasing Bootstrap 4 framework and vanilla JavaScript capabilities.

### Technologies
Bootstrap 4, JavaScript ES6+, HTML5, CSS3, Session Storage API

### Key Features
- Shopping cart with session storage persistence
- Add, edit, and delete cart functionality
- Responsive Bootstrap grid layout
- Product catalog and filtering

### Technical Highlights
Demonstrates fundamentals with vanilla JavaScript and popular CSS framework. Shows understanding of browser storage APIs and DOM manipulation without framework dependencies.

---

## Robofriends
**Type:** Personal Project (Learning - React Fundamentals)  
**Status:** Complete  
**Links:** [GitHub](https://github.com/mikkel250/robofriends) | [Live Demo](https://mikkel250.github.io/robofriends)

### Description
React application demonstrating state management and API integration with searchable user directory.

### Technologies
React, JavaScript, RoboHash API, JSON Placeholder API, GitHub Pages

### Key Features
- Real-time search filtering with React state
- API data fetching from multiple sources
- Responsive card-based layout
- Smooth user interactions

### Technical Highlights
Learning project focusing on React fundamentals: state management, component composition, API integration, and user input handling. Clean implementation of search/filter pattern.

---

## Twilio Communication Demos
**Type:** Personal Project (Learning - API Integration)  
**Status:** Complete  
**Links:** [GitHub](https://github.com/mikkel250/twilio_demos)

### Description
Collection of projects demonstrating Twilio API integration for calls and SMS messaging.

### Technologies
Twilio API, Node.js, JavaScript, communication services integration

### Key Features
- Programmatic call creation and handling
- SMS sending and receiving
- Webhook integration for inbound communications
- API orchestration with third-party services

### Technical Highlights
Shows ability to integrate with communication APIs and handle real-time events. Demonstrates understanding of webhook architecture and third-party service integration patterns.

---

## Calculator Project
**Type:** Personal Project (Learning - JavaScript Fundamentals)  
**Status:** Complete  
**Links:** [GitHub](https://github.com/mikkel250/calculator-project) | [Live Demo](https://mikkel250.github.io/calculator-project)

### Description
Interactive calculator featuring responsive design and complete mathematical operations.

### Technologies
HTML5, CSS3, JavaScript (vanilla), responsive design

### Key Features
- Full calculator functionality
- Responsive UI design
- Interactive button states
- Clean, functional interface

### Technical Highlights
Demonstrates frontend fundamentals without frameworks. Shows understanding of DOM manipulation, event handling, and mathematical logic implementation. Built with pure HTML/CSS/JS to reinforce core skills.

---

## Project Themes & Technical Breadth

**Full-Stack Development:**
- eCommerce Store (complete checkout flow)
- Face Recognition App (ML API integration)
- Transit Planner (API orchestration)

**Blockchain & Web3:**
- Smart Contract implementation
- DeFi analytics and blockchain data

**AI & ML:**
- AI Recruiting Assistant (LLM integration, production application)
- NL-to-SQL Analytics Proof of Concept (paid contract: Python, FastAPI, Vanna, ClickHouse, Claude models, React)
- Face Recognition (ML API integration)
- Early MCP adopter: Using Model Context Protocol servers for AI workflow orchestration and task management in development environments

**Frontend Fundamentals:**
- Portfolio sites (React, TypeScript)
- Bootstrap Store (framework proficiency)
- Calculator (vanilla JavaScript mastery)

**API Integration:**
- Stripe, Twilio, Google Maps, Clarifai, RoboHash
- RESTful and GraphQL architectures