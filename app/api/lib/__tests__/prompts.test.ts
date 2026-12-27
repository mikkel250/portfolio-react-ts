import { describe, expect, it } from 'vitest';
import {
  isAIQuery,
  isProfessionalExperienceQuery,
  isSkillQuery,
} from '../prompts';

describe('prompt intent classifiers', () => {
  describe('isProfessionalExperienceQuery', () => {
    it('matches on-the-job experience phrasing', () => {
      expect(isProfessionalExperienceQuery('What is his professional experience?')).toBe(true);
      expect(isProfessionalExperienceQuery('Tell me about his background at work')).toBe(true);
      expect(isProfessionalExperienceQuery('What has he shipped in production?')).toBe(true);
    });

    it('does not fire on personal projects or generic chat', () => {
      expect(isProfessionalExperienceQuery('What side projects has he built?')).toBe(false);
      expect(isProfessionalExperienceQuery('Hello')).toBe(false);
    });
  });

  describe('isSkillQuery', () => {
    it('matches technology proficiency questions', () => {
      expect(isSkillQuery('Do you have experience with TypeScript?')).toBe(true);
      expect(isSkillQuery('Are you familiar with React?')).toBe(true);
      expect(isSkillQuery('What skills in Node.js does he have?')).toBe(true);
    });

    it('ignores unrelated recruiter outreach', () => {
      expect(isSkillQuery('We are hiring a senior engineer in SF')).toBe(false);
    });
  });

  describe('isAIQuery', () => {
    it('detects AI and LLM topics', () => {
      expect(isAIQuery('How does this LLM assistant work?')).toBe(true);
      expect(isAIQuery('Experience with LangChain and prompt engineering')).toBe(true);
    });

    it('avoids substring false positives on unrelated words', () => {
      expect(isAIQuery('frameworks for web development')).toBe(false);
      expect(isAIQuery('managing a team of engineers')).toBe(false);
    });
  });
});