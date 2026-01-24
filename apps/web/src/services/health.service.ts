import { HealthResponseSchema } from '../lib/health.schema';

const defaultApiUrl = 'http://localhost:3001';

export const sleep = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

export const buildHealthUrl = (apiUrl: string) => {
  const url = new URL('/api/health', apiUrl);
  url.searchParams.set('appMeta', 'true');
  url.searchParams.set('uptime', 'true');

  return url;
};

type HealthServiceDeps = {
  fetchFn?: typeof fetch;
  delay?: (ms: number) => Promise<void>;
};

export const fetchHealth = async (
  apiUrl?: string,
  deps: HealthServiceDeps = {},
) => {
  const resolvedApiUrl = apiUrl ?? process.env.API_URL ?? defaultApiUrl;
  const url = buildHealthUrl(resolvedApiUrl);
  const fetchFn = deps.fetchFn ?? fetch;
  const delay = deps.delay ?? sleep;

  await delay(2e3);

  const response = await fetchFn(url.href, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Health request failed: ${response.status}`);
  }

  const json = await response.json();

  return HealthResponseSchema.parse(json);
};
