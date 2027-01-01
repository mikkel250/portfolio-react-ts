// ---------------------------------------------------------------------------
// Knowledge Base — Simple RAG Retrieval System
// ---------------------------------------------------------------------------
// The knowledge base (KB) is the "retrieval" half of our RAG pattern.
// It contains structured markdown files about the candidate, organized
// by topic (experience, projects, skills, career story, meta/about-this-app).
//
// Why keyword-matching instead of vector/embedding search?
//   1. The KB is tiny (~5 pages about one person)
//   2. Keyword matching works reliably for structured, domain-specific content
//   3. Avoids embedding API costs ($0.02/1M tokens) and vector DB hosting
//   4. Ships faster — weeks saved vs. building full semantic search infra
//   5. Can be upgraded later if usage data shows semantic search would help
//
// Architecture:
//   User query → classify with regex → load relevant MD files → inject into prompt
//
// Query classification functions use regex to detect what the user is asking
// about (experience? skills? career? etc.), then load only the relevant files
// to keep prompt size manageable.
// ---------------------------------------------------------------------------

import fs from 'fs';
import path from 'path';

/** Configuration for the knowledge base file locations */
interface KnowledgeBaseConfig {
  basePath: string;
  files: {
    experience: string;
    projects: string;
    skills: string;
    careerStory: string;
    metaProject: string;
  };
}

/** Paths to all KB markdown files — single source of truth */
const KB_CONFIG: KnowledgeBaseConfig = {
  basePath: 'knowledge-base',
  files: {
    experience: 'experience.md',
    projects: 'projects.md',
    skills: 'skills.md',
    careerStory: 'career-story.md',
    metaProject: 'meta-project.md',
  },
};

/**
 * loadKBFile: Reads a knowledge base file from disk.
 *
 * All KB files are simple markdown stored in the project.
 * Reads synchronously since this runs during the request handler
 * (serverless function — no concurrent requests on the same instance).
 * Returns empty string on failure so the rest of the pipeline
 * doesn't crash — the LLM will just have less context.
 */
function loadKBFile(fileName: string): string {
  try {
    const kbPath = path.join(process.cwd(), KB_CONFIG.basePath, fileName);
    return fs.readFileSync(kbPath, 'utf-8');
  } catch (error) {
    console.error(`Error loading KB file ${fileName}:`, error);
    return '';
  }
}

/**
 * isExperienceQuery: Detects questions about work history, companies, roles.
 * Triggers loading experience.md (professional roles, companies, metrics).
 */
function isExperienceQuery(query: string): boolean {
  // `work` is whole-word only so "frameworks" stays a skills query.
  const experienceKeywords = /experience|\bwork(?:ing|ed|s)?\b|job|role|position|company|companies|employer|career|professional|worked at|job history|background/i;
  return experienceKeywords.test(query);
}

/**
 * isProjectsQuery: Detects questions about side projects, portfolio work.
 * Triggers loading projects.md (personal projects, GitHub repos, demos).
 */
function isProjectsQuery(query: string): boolean {
  const projectKeywords = /\b(?:projects?|built|created|developed|portfolios?|github|demos?|apps?|applications?|websites?|sites?|independent)\b|outside of work|open source/i;
  return projectKeywords.test(query);
}

/**
 * isContractProjectQuery: Detects questions about the contract analytics work
 * and the multi-agent workflow, in the words the CV uses for them.
 * Triggers loading experience.md and projects.md. Without this, "analytics
 * agent" matched only isMetaQuery and loaded only the notes on this chatbot.
 */
function isContractProjectQuery(query: string): boolean {
  const contractProjectKeywords = /\b(?:agents?|analytics|dashboards?|semantic layer)\b|\bto[- ]sql\b/i;
  return contractProjectKeywords.test(query);
}

/**
 * isSkillsQuery: Detects questions about technologies, languages, frameworks.
 * Triggers loading skills.md (technical skills and proficiency levels).
 */
function isSkillsQuery(query: string): boolean {
  const skillKeywords = /skill|technology|tech stack|know|familiar|proficient|expertise|experienced with|languages?|frameworks?|tools?|libraries|typescript|javascript|react|angular|python|node/i;
  return skillKeywords.test(query);
}

/**
 * isCareerStoryQuery: Detects "why" questions about career transition/path.
 * Triggers loading career-story.md (transition narrative, philosophy).
 */
function isCareerStoryQuery(query: string): boolean {
  const careerStoryKeywords = /why|transition|switch|career change|background|story|journey|path|how did you|what led you|management|previous|before/i;
  return careerStoryKeywords.test(query);
}

/**
 * isMetaQuery: Detects questions about THIS app itself — how it works,
 * its architecture, its AI/LLM stack. This is the "meta-awareness" trigger.
 * Triggers loading meta-project.md (self-referential documentation).
 */
function isMetaQuery(query: string): boolean {
  // `AI` is whole-word only so "plain" and "detail" do not match.
  const metaKeywords = /\bAI\b|assistant|chatbot|this (app|tool|bot|system)|how (does this|do you) work|built this|created this|tech stack|architecture|GPT|OpenAI|how are you|agentic|agent|autonomous|LLM|machine learning|prompt engineering/i;
  return metaKeywords.test(query);
}

/**
 * isJobDescriptionQuery: Detects whether the user pasted a full job description.
 *
 * Uses a two-layer approach to avoid false positives:
 *   1. Length check: query must be > 150 chars (JDs are long, casual messages aren't)
 *   2. Pattern check: must match at least 2 JD indicator patterns
 *
 * JD indicators include common headers like "Responsibilities:", "Requirements:",
 * "Qualifications:", "Must Have:", etc. Requiring ≥2 matches prevents triggering
 * on messages that casually mention one of these terms.
 *
 * When detected: loads ALL KB context files (need full background for matching).
 */
function isJobDescriptionQuery(query: string): boolean {
  // Only the most obvious JD structural indicators
  const obviousJD = [
    /responsibilities:/i,
    /requirements:/i,
    /qualifications:/i,
    /required skills/i,
    /must have:/i,
    /preferred skills/i,
    /years of experience/i,
    /bonus points/i,
    /preferred qualifications/i,
    /nice to have/i,
    /minimum qualifications:/i,
    /you'll be working on/i,
    /about the role/i,
    /what you(?:'|’| wi)ll (?:do|need|bring)/i,
    /years of (?:\w+ ){1,4}experience/i,
    /who you are/i,
    /experience with the following technologies/i,
    /JD/i,
    /job description/i,
    /opportunity/i,
  ];

  const matchCount = obviousJD.filter(pattern => pattern.test(query)).length;

  // Require at least 2 JD indicators to reduce false positives from casual outreach
  return query.length > 150 && matchCount >= 2;
}

type KBFile = keyof KnowledgeBaseConfig['files'];

/** Every KB file, in the order they are placed in the prompt. */
const KB_FILE_ORDER: KBFile[] = [
  'experience',
  'skills',
  'projects',
  'careerStory',
  'metaProject',
];

/** Which KB files one user message calls for. Empty when nothing matches. */
function selectKBFiles(query: string): KBFile[] {
  // Job descriptions get everything: matching needs the full background
  if (isJobDescriptionQuery(query)) {
    return KB_FILE_ORDER;
  }

  // Several categories can match: "React experience" loads skills and experience
  const files: KBFile[] = [];
  const isContractProject = isContractProjectQuery(query);
  if (isExperienceQuery(query) || isContractProject) files.push('experience');
  if (isProjectsQuery(query) || isContractProject) files.push('projects');
  if (isSkillsQuery(query)) files.push('skills');
  if (isCareerStoryQuery(query)) files.push('careerStory');
  if (isMetaQuery(query)) files.push('metaProject');
  return files;
}

/**
 * getRelevantContext: The main RAG retrieval function.
 *
 * Classifies the latest user message and loads the matching KB files:
 *   - Job descriptions → ALL files
 *   - Everything else → experience, plus every matching category
 *   - No match → experience + skills (safest general fallback)
 *
 * Files matched by earlier user messages stay loaded. Without them, a follow-up
 * loses the facts behind the previous answer and the model wrongly retracts them.
 *
 * Sections are joined with "\n\n--\n\n" so the LLM can tell them apart.
 */
export function getRelevantContext(
  query: string,
  earlierUserMessages: string[] = []
): string {
  const selected = new Set([query, ...earlierUserMessages].flatMap(selectKBFiles));
  const load = (files: KBFile[]) =>
    files.map((file) => loadKBFile(KB_CONFIG.files[file])).filter((text) => text.length > 0);

  // No match: add skills as the general fallback
  if (selected.size === 0) selected.add('skills');
  // Work history is always loaded. Keywords can't spot every question about a
  // job ("How much traffic did their sites get?"), and without it the model
  // says it knows nothing or guesses.
  selected.add('experience');

  return load(KB_FILE_ORDER.filter((file) => selected.has(file))).join('\n\n--\n\n');
}

// Job filtering functions moved to lib/input-filter.ts to avoid fs import issues on client side
