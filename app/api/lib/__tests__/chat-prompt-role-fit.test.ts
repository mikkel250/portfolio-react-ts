import { describe, expect, it } from 'vitest';
import { CHAT_SYSTEM_PROMPT } from '../chat-prompt';

const roleFit = CHAT_SYSTEM_PROMPT.split('# Job descriptions and role-fit questions')[1]?.split(
  '# Compensation questions'
)[0];

describe('role-fit section of the chat prompt', () => {
  it('comes after the general rules it overrides', () => {
    expect(roleFit).toBeDefined();
    expect(CHAT_SYSTEM_PROMPT.indexOf('# Job descriptions and role-fit')).toBeGreaterThan(
      CHAT_SYSTEM_PROMPT.indexOf('{{context}}')
    );
  });

  it('leads with transferable skills but keeps the honesty rules', () => {
    expect(roleFit).toContain('Do not add a list of gaps');
    expect(roleFit).toContain('Never state or imply that he has used a tool that is not in {CONTEXT}');
    expect(roleFit).toContain('proof of concept that ran on a staging server');
    expect(roleFit).toContain('answer plainly and truthfully');
  });
});
