import { describe, expect, it } from 'vitest';
import { workExperience, type WorkExperienceEntry } from '@/constants/workExperience';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function assertEntryShape(entry: WorkExperienceEntry, index: number) {
  expect(entry.company, `entry ${index} company`).toBeTruthy();
  expect(entry.role, `entry ${index} role`).toBeTruthy();
  expect(entry.location, `entry ${index} location`).toBeTruthy();
  expect(entry.logo, `entry ${index} logo`).toMatch(/^\//);
  expect(entry.startDate, `entry ${index} startDate`).toMatch(ISO_DATE);

  const end = entry.endDate;
  expect(
    ISO_DATE.test(end) || end.toLowerCase() === 'present',
    `entry ${index} endDate must be ISO or present`,
  ).toBe(true);

  const hasDescription = (entry.description?.length ?? 0) > 0;
  const hasSubroles = (entry.subroles?.length ?? 0) > 0;
  expect(
    hasDescription || hasSubroles,
    `entry ${index} must expose description bullets or subroles`,
  ).toBe(true);

  if (entry.subroles?.length) {
    for (const [subIdx, subrole] of entry.subroles.entries()) {
      expect(subrole.heading, `entry ${index} subrole ${subIdx} heading`).toBeTruthy();
      expect(subrole.bullets.length, `entry ${index} subrole ${subIdx} bullets`).toBeGreaterThan(0);
      for (const bullet of subrole.bullets) {
        expect(bullet.trim(), `entry ${index} subrole ${subIdx} empty bullet`).not.toBe('');
      }
    }
    expect(
      entry.description?.length ?? 0,
      `entry ${index} should not mix subroles with flat description`,
    ).toBe(0);
  }
}

describe('workExperience data invariants', () => {
  it('keeps every timeline entry structurally valid for the Experience UI', () => {
    workExperience.forEach(assertEntryShape);
  });

  it('uses unique company names for the sidebar selector', () => {
    const companies = workExperience.map((e) => e.company);
    expect(new Set(companies).size).toBe(companies.length);
  });

  it('lists the stealth contract engagement first with grouped subroles', () => {
    const first = workExperience[0];
    expect(first.company).toBe('Stealth Startups');
    expect(first.endDate.toLowerCase()).toBe('present');
    expect(first.subroles?.length ?? 0).toBeGreaterThanOrEqual(3);
  });
});