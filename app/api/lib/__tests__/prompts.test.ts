import { describe, expect, it } from "vitest";
import {
  isAIQuery,
  isProfessionalExperienceQuery,
  isSkillQuery,
} from "../prompts";

describe("prompt intent classifiers", () => {
  describe("isProfessionalExperienceQuery", () => {
    it("matches on-the-job experience phrasing", () => {
      expect(
        isProfessionalExperienceQuery("Tell me about his professional experience"),
      ).toBe(true);
      expect(isProfessionalExperienceQuery("What did he do in production?")).toBe(
        true,
      );
    });

    it("does not match casual project questions", () => {
      expect(isProfessionalExperienceQuery("What side projects has he built?")).toBe(
        false,
      );
    });
  });

  describe("isSkillQuery", () => {
    it("matches skill and familiarity asks", () => {
      expect(isSkillQuery("Do you have experience with TypeScript?")).toBe(true);
      expect(isSkillQuery("Are you familiar with Next.js?")).toBe(true);
    });

    it("ignores unrelated career narrative", () => {
      expect(isSkillQuery("Walk me through his career story")).toBe(false);
    });
  });

  describe("isAIQuery", () => {
    it("detects AI / LLM vocabulary as whole terms", () => {
      expect(isAIQuery("How does this agentic assistant work?")).toBe(true);
      expect(isAIQuery("Any LangChain or prompt engineering here?")).toBe(true);
    });

    it('does not false-positive on unrelated words containing "ai" substrings', () => {
      expect(isAIQuery("Tell me about airline ticketing work")).toBe(false);
      expect(isAIQuery("Details on paid consulting engagements")).toBe(false);
    });
  });
});