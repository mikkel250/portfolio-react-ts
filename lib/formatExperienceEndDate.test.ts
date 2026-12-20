import { describe, expect, it } from 'vitest';
import { formatExperienceEndDate } from './formatExperienceEndDate';

describe('formatExperienceEndDate', () => {
  it('renders ongoing roles as Present regardless of casing', () => {
    expect(formatExperienceEndDate('present')).toBe('Present');
    expect(formatExperienceEndDate('Present')).toBe('Present');
    expect(formatExperienceEndDate('PRESENT')).toBe('Present');
  });

  it('formats ISO end dates as abbreviated month and year', () => {
    expect(formatExperienceEndDate('2025-05-01')).toBe('May 2025');
    expect(formatExperienceEndDate('2023-01-01')).toBe('Jan 2023');
  });
});