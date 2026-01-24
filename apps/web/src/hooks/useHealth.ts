'use client';

import { useEffect, useState } from 'react';

import type { HealthResponse } from '../lib/health.schema';
import { fetchHealth } from '../services/health.service';

type UseHealthState = {
  data: HealthResponse | null;
  error: Error | null;
  loading: boolean;
};

type UseHealthOptions = {
  apiUrl?: string;
  fetcher?: typeof fetchHealth;
};

const defaultState: UseHealthState = {
  data: null,
  error: null,
  loading: true,
};

export const useHealth = (options: UseHealthOptions = {}) => {
  const { apiUrl, fetcher = fetchHealth } = options;
  const [state, setState] = useState<UseHealthState>(defaultState);

  useEffect(() => {
    let isActive = true;

    const run = async () => {
      try {
        const data = await fetcher(apiUrl);
        if (!isActive) return;
        setState({ data, error: null, loading: false });
      } catch (error) {
        if (!isActive) return;
        const err = error instanceof Error ? error : new Error('Unknown error');
        setState({ data: null, error: err, loading: false });
      }
    };

    void run();

    return () => {
      isActive = false;
    };
  }, [apiUrl, fetcher]);

  return state;
};
