import { queryOptions } from '@tanstack/react-query';

import type { TaskContent } from '@/types/digitalisation';

/**
 * The task detail page (`[task]/page.tsx`) always fetches the task
 * server-side and seeds this query's cache before the client shell reads
 * it via `useSuspenseQuery`, so this `queryFn` never actually runs. Keeping
 * it a stub (rather than importing `content.ts`, which uses `fs`) keeps
 * filesystem access out of the client bundle.
 */
export const taskQueryOptions = (pathSlug: string, slug: string) =>
  queryOptions<TaskContent | null>({
    queryKey: ['digitalisation', pathSlug, 'task', slug],
    queryFn: () => {
      throw new Error(
        'taskQueryOptions queryFn should never run on the client — data must be hydrated from the server.',
      );
    },
  });
