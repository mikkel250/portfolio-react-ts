import { describe, expect, it } from "vitest";
import {
  workExperience,
  type WorkExperienceEntry,
} from "@/constants/workExperience";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function assertRenderableEntry(entry: WorkExperienceEntry) {
  expect(entry.company.trim().length).toBeGreaterThan(0);
  expect(entry.role.trim().length).toBeGreaterThan(0);
  expect(entry.location.trim().length).toBeGreaterThan(0);
  expect(entry.logo.startsWith("/")).toBe(true);
  expect(ISO_DATE.test(entry.startDate)).toBe(true);

  const endIsPresent = entry.endDate.toLowerCase() === "present";
  expect(endIsPresent || ISO_DATE.test(entry.endDate)).toBe(true);

  const hasSubroles = (entry.subroles?.length ?? 0) > 0;
  const hasDescription = (entry.description?.length ?? 0) > 0;
  expect(hasSubroles || hasDescription).toBe(true);

  if (hasSubroles) {
    for (const subrole of entry.subroles!) {
      expect(subrole.heading.trim().length).toBeGreaterThan(0);
      expect(subrole.bullets.length).toBeGreaterThan(0);
      for (const bullet of subrole.bullets) {
        expect(bullet.trim().length).toBeGreaterThan(0);
      }
    }
  }
}

describe("workExperience data", () => {
  it("lists the stealth engagement first with subroles instead of a flat description", () => {
    const first = workExperience[0];
    expect(first.company).toBe("Stealth Startups");
    expect(first.endDate.toLowerCase()).toBe("present");
    expect((first.subroles?.length ?? 0)).toBeGreaterThan(0);
    expect(first.description).toBeUndefined();
  });

  it("keeps every entry renderable by Experience (dates, logos, and bullets)", () => {
    expect(workExperience.length).toBeGreaterThan(0);
    for (const entry of workExperience) {
      assertRenderableEntry(entry);
    }
  });
});