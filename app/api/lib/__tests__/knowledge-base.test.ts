import { describe, expect, it } from 'vitest';
import { getRelevantContext } from '../knowledge-base';

const MARKERS = {
  experience: 'FACT-CHECK GUIDE (For AI Responses)',
  career: 'Career Transition & Background Story',
  meta: 'About This AI Recruiting Assistant',
  projects: 'Technical Projects',
  skills: 'NEVER SAY (Critical - Prevent Hallucinations)',
} as const;

const SAMPLE_JD = `Software Engineer - Full Stack
Location: San Francisco
Responsibilities:
- Build scalable web applications
- Collaborate with product team
Requirements:
- 5+ years of experience
- TypeScript, React, Node.js
Qualifications:
- BS in Computer Science preferred
- Strong communication skills`;

describe('getRelevantContext', () => {
  it('loads every KB section for a pasted job description', () => {
    const sections = getRelevantContext(SAMPLE_JD).split('\n\n--\n\n');

    expect(sections.map((section) => section.split('\n')[0])).toEqual([
      '# Professional Experience',
      '# Technical Skills & Expertise',
      '# Technical Projects',
      '# Career Transition & Background Story',
      '# About This AI Recruiting Assistant',
    ]);

    expect(sections[0]).toContain(MARKERS.experience);
    expect(sections[0]).toContain('## Core Competencies & Specializations');
    expect(sections[1]).toContain(MARKERS.skills);
    expect(sections[1]).toContain('## Guidance for Discussing Skills');
    expect(sections[2]).toContain(MARKERS.projects);
    expect(sections[2]).toContain('## Project Themes & Technical Breadth');
    expect(sections[3]).toContain(MARKERS.career);
    expect(sections[3]).toContain('## Personal Interests & Culture Fit');
    expect(sections[4]).toContain(MARKERS.meta);
    expect(sections[4]).toContain('## Why he built it this way');
  });

  it('does not treat short recruiter outreach as a full job description', () => {
    const context = getRelevantContext(
      "Hi Mikkel, I'm reaching out about a Full-Stack Engineer role. We're looking for someone with Node.js experience.",
    );

    expect(context).toContain(MARKERS.experience);
    expect(context).not.toContain(MARKERS.career);
    expect(context).not.toContain(MARKERS.meta);
  });

  it('requires two JD indicators even when the paste is long', () => {
    const longSingleIndicator = `${'x'.repeat(160)}\nRequirements:\nfoo`;
    const context = getRelevantContext(longSingleIndicator);

    expect(context).not.toContain(MARKERS.career);
    expect(context).not.toContain(MARKERS.meta);
    expect(context).toContain(MARKERS.experience);
  });

  it('does not load full KB for a long role intro without JD headers', () => {
    const roleIntro = `This is for a role described as: ${'Senior engineer building APIs. '.repeat(20)}`;
    expect(roleIntro.length).toBeGreaterThan(200);

    const context = getRelevantContext(roleIntro);

    expect(context).not.toContain(MARKERS.career);
    expect(context).not.toContain(MARKERS.meta);
    expect(context).toContain(MARKERS.experience);
  });

  it('loads meta-project content for questions about this assistant', () => {
    const context = getRelevantContext('How does this chatbot work under the hood?');

    expect(context).toContain(MARKERS.meta);
  });

  it('loads meta and projects together when one question asks for both', () => {
    const context = getRelevantContext(
      'How does this chatbot operate, and which projects has he built?',
    );

    expect(context).toContain(MARKERS.meta);
    expect(context).toContain(MARKERS.projects);
    expect(context).not.toContain(MARKERS.career);
    expect(context).not.toContain(MARKERS.skills);
    expect(context).toContain(MARKERS.experience);
  });

  it.each([
    'Tell me about the analytics agent',
    'What is the plain-English analytics agent?',
    'How did he build the text-to-SQL agent?',
    'Tell me about the semantic layer',
  ])('loads the contract project when it is named as on the CV: %s', (query) => {
    const context = getRelevantContext(query);

    expect(context).toContain(MARKERS.experience);
    expect(context).toContain(MARKERS.projects);
  });

  it('does not read "AI" inside other words as a question about this assistant', () => {
    const context = getRelevantContext('Give me more detail on his time at Kul');

    expect(context).toContain(MARKERS.experience);
    expect(context).not.toContain(MARKERS.meta);
  });

  it('loads career-story content for transition questions', () => {
    const context = getRelevantContext('Why did you switch to software engineering?');

    expect(context).toContain(MARKERS.career);
  });

  it('defaults to experience and skills when nothing else matches', () => {
    const context = getRelevantContext('Hello');

    expect(context).toContain(MARKERS.experience);
    expect(context).not.toContain(MARKERS.career);
    expect(context).not.toContain(MARKERS.meta);
    expect(/TypeScript/i.test(context)).toBe(true);
  });

  it('loads projects.md for side-project questions', () => {
    const context = getRelevantContext(
      'What side projects has he shipped outside of work?',
    );

    expect(context).toContain(MARKERS.projects);
    expect(context).not.toContain(MARKERS.career);
    expect(context).not.toContain(MARKERS.meta);
  });

  it('loads projects.md for GitHub-only questions', () => {
    const context = getRelevantContext(
      'Which repositories does he publish on GitHub?',
    );

    expect(context).toContain(MARKERS.projects);
    expect(context).not.toContain(MARKERS.career);
    expect(context).not.toContain(MARKERS.meta);
  });

  it('loads experience and skills together for mixed stack-and-history questions', () => {
    const context = getRelevantContext(
      'How much React experience does he have across his roles?',
    );

    expect(context).toContain(MARKERS.experience);
    expect(context).toContain(MARKERS.skills);
    expect(context).not.toContain(MARKERS.career);
    expect(context).not.toContain(MARKERS.meta);
  });

  it('adds only work history to skills.md for a stack proficiency question', () => {
    const context = getRelevantContext(
      'Which TypeScript frameworks is he proficient with?',
    );

    expect(context).toContain(MARKERS.skills);
    expect(context).toContain(MARKERS.experience);
    expect(context).not.toContain(MARKERS.career);
    expect(context).not.toContain(MARKERS.projects);
  });

  it('always loads work history, even when a question only matches another file', () => {
    const context = getRelevantContext('How much traffic did the Jefferson Health sites get?');

    expect(context).toContain(MARKERS.projects);
    expect(context).toContain(MARKERS.experience);
  });

  it('treats "What you will do / What you will need" postings as job descriptions', () => {
    const context = getRelevantContext(
      'Software Engineer II, Growth. What you will do: build polished React interfaces for sales teams. What you will need: 3+ years of professional software engineering experience and a high bar for UX.',
    );

    for (const marker of Object.values(MARKERS)) expect(context).toContain(marker);
  });

  it('keeps the files earlier questions needed, without repeating any', () => {
    const followUp = 'Which TypeScript frameworks is he proficient with?';
    const context = getRelevantContext(followUp, [SAMPLE_JD]);

    for (const marker of Object.values(MARKERS)) expect(context).toContain(marker);
    expect(context.split('\n\n--\n\n')).toHaveLength(5);
  });
});
