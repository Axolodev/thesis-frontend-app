import { QueryClient } from '@tanstack/react-query';
import { cache } from 'react';

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
      },
    },
  });
}

/**
 * Server-only: memoized per-request via React's cache() so a single
 * request reuses the same QueryClient across prefetches.
 */
export const getServerQueryClient = cache(makeQueryClient);
