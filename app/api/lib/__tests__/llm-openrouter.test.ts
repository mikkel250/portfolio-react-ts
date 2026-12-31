import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const openrouterCreate = vi.fn();
const deepseekCreate = vi.fn();
const openaiCreate = vi.fn();
const anthropicCreate = vi.fn();

vi.mock('@anthropic-ai/sdk', () => ({
  default: class Anthropic {
    messages = { create: anthropicCreate };
  },
}));

vi.mock('openai', () => ({
  default: class OpenAI {
    chat: { completions: { create: typeof openaiCreate } };
    constructor(config?: { baseURL?: string }) {
      const url = config?.baseURL ?? '';
      const create = url.includes('openrouter.ai')
        ? openrouterCreate
        : url.includes('deepseek')
          ? deepseekCreate
          : openaiCreate;
      this.chat = { completions: { create } };
    }
  },
}));

vi.mock('../langsmith', () => ({
  traceLLMCall: vi.fn().mockResolvedValue(undefined),
  traceableChat: vi.fn(),
}));

vi.mock('../langfuse', () => ({
  traceLLMCall: vi.fn().mockResolvedValue(undefined),
}));

const reply = (content: string | null) => ({
  model: 'some-model',
  choices: [{ message: { content }, finish_reason: 'stop' }],
});

async function ask(model: string) {
  const { chat } = await import('../llm');
  return chat([{ role: 'user', content: 'Hello' }], 'Server system prompt', { model });
}

describe('chat() with OpenRouter', () => {
  beforeEach(() => {
    vi.stubEnv('OPENROUTER_API_KEY', 'test-openrouter-key');
    vi.stubEnv('DEEPSEEK_API_KEY', 'test-deepseek-key');
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-anthropic-key');
    vi.stubEnv('AI_MODEL_FALLBACKS', '["deepseek-flash"]');
    deepseekCreate.mockResolvedValue(reply('from deepseek'));
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
    for (const mock of [openrouterCreate, deepseekCreate, openaiCreate, anthropicCreate]) {
      mock.mockReset();
    }
  });

  it('strips the openrouter/ prefix and sends the server prompt', async () => {
    openrouterCreate.mockResolvedValue(reply('from openrouter'));

    const response = await ask('openrouter/anthropic/claude-test');

    expect(response.content).toBe('from openrouter');
    expect(openrouterCreate.mock.calls[0][0]).toMatchObject({
      model: 'anthropic/claude-test',
      messages: [
        { role: 'system', content: 'Server system prompt' },
        { role: 'user', content: 'Hello' },
      ],
    });
    expect(anthropicCreate).not.toHaveBeenCalled();
    expect(deepseekCreate).not.toHaveBeenCalled();
  });

  it.each([
    ['an error body with no choices', { error: { message: 'upstream down' } }],
    ['an empty reply', reply('')],
  ])('uses the fallback after %s', async (_label, body) => {
    openrouterCreate.mockResolvedValue(body);

    expect((await ask('openrouter/qwen/test')).content).toBe('from deepseek');
  });

  it.each([
    [402, 'This request requires more credits'],
    [400, 'qwen/typo is not a valid model ID'],
  ])('uses the fallback after a %i "%s"', async (status, message) => {
    openrouterCreate.mockRejectedValue(Object.assign(new Error(message), { status }));

    expect((await ask('openrouter/qwen/typo')).content).toBe('from deepseek');
  });

  it('uses the fallback when the Claude account is out of credit', async () => {
    anthropicCreate.mockRejectedValue(
      Object.assign(new Error('400 Your credit balance is too low to access the Anthropic API.'), {
        status: 400,
      })
    );

    expect((await ask('claude-haiku-4-5-20251001')).content).toBe('from deepseek');
  });
});
