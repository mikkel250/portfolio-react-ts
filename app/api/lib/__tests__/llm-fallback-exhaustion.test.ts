import { afterEach, describe, expect, it, vi } from 'vitest';

const generateContent = vi.fn();
const openaiCreate = vi.fn();
const deepseekCreate = vi.fn();
const anthropicCreate = vi.fn();

vi.mock('@anthropic-ai/sdk', () => ({
  default: class Anthropic {
    messages = { create: anthropicCreate };
  },
}));

vi.mock('@google/genai', () => ({
  GoogleGenAI: class GoogleGenAI {
    models = { generateContent };
  },
}));

vi.mock('openai', () => ({
  default: class OpenAI {
    chat: {
      completions: {
        create: typeof openaiCreate;
      };
    };
    constructor(config?: { baseURL?: string }) {
      this.chat = {
        completions: {
          create: config?.baseURL?.includes('deepseek')
            ? deepseekCreate
            : openaiCreate,
        },
      };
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

describe('chat() fallback exhaustion', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
    generateContent.mockReset();
    openaiCreate.mockReset();
    deepseekCreate.mockReset();
  });

  it('throws when every configured provider fails with a retryable error', async () => {
    vi.stubEnv('GOOGLE_API_KEY', 'test-google-key');
    vi.stubEnv('DEEPSEEK_API_KEY', 'test-deepseek-key');
    vi.stubEnv('AI_MODEL', 'gemini-2.5-flash');
    vi.stubEnv('AI_MODEL_FALLBACKS', '["deepseek-v4-pro"]');

    const provider429 = Object.assign(new Error('rate limit'), { status: 429 });
    generateContent.mockRejectedValue(provider429);
    deepseekCreate.mockRejectedValue(provider429);

    const { chat } = await import('../llm');

    await expect(
      chat([{ role: 'user', content: 'Hello' }], 'Server system prompt', {
        model: 'gemini-2.5-flash',
      })
    ).rejects.toThrow(/All LLM providers failed/);

    expect(generateContent).toHaveBeenCalledOnce();
    expect(deepseekCreate).toHaveBeenCalledOnce();
    expect(openaiCreate).not.toHaveBeenCalled();
  });

  it('aborts on a plain 400 and does not call the fallback', async () => {
    vi.stubEnv('GOOGLE_API_KEY', 'test-google-key');
    vi.stubEnv('DEEPSEEK_API_KEY', 'test-deepseek-key');
    vi.stubEnv('AI_MODEL', 'gemini-2.5-flash');
    vi.stubEnv('AI_MODEL_FALLBACKS', '["deepseek-v4-pro"]');

    generateContent.mockRejectedValue(
      Object.assign(new Error('Invalid JSON payload'), { status: 400 })
    );

    const { chat } = await import('../llm');

    await expect(
      chat([{ role: 'user', content: 'Hello' }], 'Server system prompt', {
        model: 'gemini-2.5-flash',
      })
    ).rejects.toMatchObject({
      status: 400,
      message: 'Invalid JSON payload',
    });

    expect(generateContent).toHaveBeenCalledOnce();
    expect(deepseekCreate).not.toHaveBeenCalled();
    expect(openaiCreate).not.toHaveBeenCalled();
  });

  it('exhausts the chain when a Gemini API-key 400 is retryable and the fallback fails', async () => {
    vi.stubEnv('GOOGLE_API_KEY', 'test-google-key');
    vi.stubEnv('DEEPSEEK_API_KEY', 'test-deepseek-key');
    vi.stubEnv('AI_MODEL', 'gemini-2.5-flash');
    vi.stubEnv('AI_MODEL_FALLBACKS', '["deepseek-v4-pro"]');

    generateContent.mockRejectedValue(
      Object.assign(new Error('API key not valid. Please pass a valid API key.'), {
        status: 400,
      })
    );
    deepseekCreate.mockRejectedValue(Object.assign(new Error('rate limit'), { status: 429 }));

    const { chat } = await import('../llm');

    await expect(
      chat([{ role: 'user', content: 'Hello' }], 'Server system prompt', {
        model: 'gemini-2.5-flash',
      })
    ).rejects.toThrow('All LLM providers failed. Last error: rate limit');

    expect(generateContent).toHaveBeenCalledOnce();
    expect(deepseekCreate).toHaveBeenCalledOnce();
    expect(openaiCreate).not.toHaveBeenCalled();
  });
});

describe('chat() provider time limit', () => {
  const hang = () => new Promise<never>(() => {});

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
    vi.resetModules();
    generateContent.mockReset();
    openaiCreate.mockReset();
    deepseekCreate.mockReset();
    anthropicCreate.mockReset();
  });

  it('aborts a provider that never responds and returns the next answer', async () => {
    vi.stubEnv('GOOGLE_API_KEY', 'test-google-key');
    vi.stubEnv('DEEPSEEK_API_KEY', 'test-deepseek-key');
    vi.stubEnv('AI_MODEL_FALLBACKS', '["deepseek-v4-pro"]');
    generateContent.mockImplementation(hang);
    deepseekCreate.mockResolvedValue({
      choices: [{ message: { content: 'fallback answer' }, finish_reason: 'stop' }],
      model: 'deepseek-v4-pro',
    });
    const { chat, PROVIDER_TIMEOUT_MS } = await import('../llm');
    vi.useFakeTimers();

    const result = chat([{ role: 'user', content: 'Hello' }], 'Server system prompt', {
      model: 'gemini-2.5-flash',
    });

    await vi.advanceTimersByTimeAsync(PROVIDER_TIMEOUT_MS - 1);
    const signal: AbortSignal = generateContent.mock.calls[0][0].config.abortSignal;
    expect(signal.aborted).toBe(false);
    expect(deepseekCreate).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);
    await expect(result).resolves.toMatchObject({ content: 'fallback answer' });
    expect(signal.aborted).toBe(true);
    expect(deepseekCreate.mock.calls[0][1].signal.aborted).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('rejects when no provider responds, aborting every SDK request', async () => {
    vi.stubEnv('GOOGLE_API_KEY', 'test-google-key');
    vi.stubEnv('DEEPSEEK_API_KEY', 'test-deepseek-key');
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-anthropic-key');
    vi.stubEnv('OPENAI_API_KEY', 'test-openai-key');
    vi.stubEnv(
      'AI_MODEL_FALLBACKS',
      '["deepseek-v4-pro","claude-haiku-4-5-20251001","gpt-4o-mini"]'
    );
    generateContent.mockImplementation(hang);
    // An SDK rejects late, after the abort; this must not go unhandled.
    deepseekCreate.mockImplementation(
      (_body: unknown, { signal }: { signal: AbortSignal }) =>
        new Promise((_, reject) => {
          signal.addEventListener('abort', () => reject(new Error('Request was aborted.')));
        })
    );
    anthropicCreate.mockImplementation(hang);
    openaiCreate.mockImplementation(hang);
    const { chat, PROVIDER_TIMEOUT_MS } = await import('../llm');
    vi.useFakeTimers();

    const rejected = expect(
      chat([{ role: 'user', content: 'Hello' }], 'Server system prompt', {
        model: 'gemini-2.5-flash',
      })
    ).rejects.toThrow(
      `All LLM providers failed. Last error: openai (gpt-4o-mini) did not respond within ${PROVIDER_TIMEOUT_MS} ms`
    );
    await vi.advanceTimersByTimeAsync(PROVIDER_TIMEOUT_MS * 4);
    await rejected;

    const signals: AbortSignal[] = [
      generateContent.mock.calls[0][0].config.abortSignal,
      deepseekCreate.mock.calls[0][1].signal,
      anthropicCreate.mock.calls[0][1].signal,
      openaiCreate.mock.calls[0][1].signal,
    ];
    expect(signals.map((signal) => signal.aborted)).toEqual([true, true, true, true]);
    expect(new Set(signals).size).toBe(4);
  });
});
