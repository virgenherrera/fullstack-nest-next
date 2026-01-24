import { afterEach, describe, expect, it, vi } from 'vitest';

import { buildHealthUrl, fetchHealth } from './health.service';

const createMockResponse = (body: unknown, ok = true, status = 200) => ({
  ok,
  status,
  json: vi.fn().mockResolvedValue(body),
});

describe('health.service', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('fetches and parses health payload', async () => {
    // Arrange
    const mockFetch = vi.fn().mockResolvedValue(
      createMockResponse({
        status: 'OK',
        appMeta: 'api@1.0.0',
        uptime: '1s',
      }),
    );
    const delay = vi.fn().mockResolvedValue(undefined);
    const apiUrl = 'http://localhost:3001';
    const expectedUrl = buildHealthUrl(apiUrl).href;

    // Act
    const result = await fetchHealth(apiUrl, { fetchFn: mockFetch, delay });

    // Assert
    expect(mockFetch).toHaveBeenCalledWith(expectedUrl, { cache: 'no-store' });
    expect(result.status).toBe('OK');
    expect(delay).toHaveBeenCalledWith(2000);
  });

  it('throws on non-ok responses', async () => {
    // Arrange
    const mockFetch = vi
      .fn()
      .mockResolvedValue(createMockResponse({ status: 'OK' }, false, 500));
    const delay = vi.fn().mockResolvedValue(undefined);

    // Act
    const resultPromise = fetchHealth('http://localhost:3001', {
      fetchFn: mockFetch,
      delay,
    });

    // Assert
    await expect(resultPromise).rejects.toThrow('Health request failed: 500');
  });

  it('throws when schema validation fails', async () => {
    // Arrange
    const mockFetch = vi
      .fn()
      .mockResolvedValue(createMockResponse({ status: 'NOPE' }));
    const delay = vi.fn().mockResolvedValue(undefined);

    // Act
    const resultPromise = fetchHealth('http://localhost:3001', {
      fetchFn: mockFetch,
      delay,
    });

    // Assert
    await expect(resultPromise).rejects.toThrow();
  });
});
