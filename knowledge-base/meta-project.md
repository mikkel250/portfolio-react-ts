# About This AI Recruiting Assistant

**Last Updated:** January 1, 2027  
**Version:** 3.0

## What it is

An AI assistant Mikkel built for his portfolio site so recruiters can ask about his background. It is a personal project, live in production since October 2025, and took about 3-4 weeks part-time to build. The code is public: https://github.com/mikkel250/portfolio-react-ts

A startup CEO saw it and hired Mikkel on contract for the analytics proof of concept described in `projects.md`. That is a separate project.

## How it works

**Front end**
- Next.js, React and TypeScript, with Tailwind CSS, Framer Motion and Aceternity UI
- A chat widget with three states: minimized, compact and maximized. It works on mobile.

**Back end**
- Next.js API routes running as Vercel serverless functions (Node.js runtime). It doesn't run on AWS.
- Replies are returned whole, not streamed.
- Rate limits are held in memory, per IP address and per session: 15 messages an hour by default, with a burst limit of 3 per second. They reset on a cold start.

**Models and fallback**
- One interface covers several providers: Google Gemini, DeepSeek, Anthropic Claude, OpenAI and OpenRouter.
- The models and their order are configuration, and Mikkel changes them often, so this page doesn't name the current one.
- If a model times out after 25 seconds, hits a rate limit, runs out of credit or returns a server error, the next one is tried. A request the provider rejects as invalid stops the chain, because another provider would most likely reject it too.

**Retrieval**
- His background is stored in five markdown files: experience, projects, skills, career story and this page.
- Keyword matching on the recruiter's messages picks which files go into the prompt. Job descriptions load all of them. This is a simple form of retrieval-augmented generation (RAG).
- There are no embeddings and no vector database. He planned one (Pinecone or Supabase), then decided the knowledge base was too small to need it.

**Guardrails**
- An input filter answers some messages, such as salary questions, without calling a model.
- The system prompt limits answers to the background files and lists claims the assistant must not make.

**Tracing and tests**
- LangSmith records model calls. Langfuse records the timing of each step and stores versions of the system prompt. Traces are sent after the reply, so the visitor doesn't wait for them.
- Vitest unit tests and Playwright browser tests run in CI.
- A set of trap questions checks for made-up claims when the model or prompt changes.

## Why he built it this way

- **Several providers:** one provider's outage or rate limit shouldn't take the chat down, and he can change models without rewriting code.
- **Keyword retrieval:** it was quicker to ship and has no extra running cost. Embeddings can be added if real questions show that keyword matching misses things.
- **In-memory rate limits:** good enough for a personal site, with no extra service to run. The trade-off is that limits reset on a cold start.

## What it doesn't do

It doesn't score candidates, remember visitors between sessions, accept file uploads, run tools or act as an autonomous agent.
