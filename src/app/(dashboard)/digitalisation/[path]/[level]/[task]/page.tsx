import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';

import { TaskPageView, mdxComponents } from '@/components/Digitalisation';
import {
  getPathTitle,
  getTaskDetail,
  getTaskIndexForLevel,
} from '@/lib/digitalisation/content';
import { taskQueryOptions } from '@/lib/digitalisation/queries';
import { getServerQueryClient } from '@/lib/queryClient';

interface DigitalisationTaskPageProps {
  params: Promise<{ path: string; level: string; task: string }>;
}

export default async function DigitalisationTaskPage({
  params,
}: DigitalisationTaskPageProps) {
  const { path: pathSlug, level: levelSlug, task: slug } = await params;

  const [data, taskIndex, pathTitle] = await Promise.all([
    getTaskDetail(pathSlug, levelSlug, slug),
    getTaskIndexForLevel(pathSlug, levelSlug),
    getPathTitle(pathSlug),
  ]);

  if (!data || !pathTitle) {
    notFound();
  }

  // Seed the query cache with the data already fetched above so the client
  // shell's useSuspenseQuery hydrates instantly instead of re-fetching.
  const queryClient = getServerQueryClient();
  queryClient.setQueryData(taskQueryOptions(pathSlug, slug).queryKey, data);

  // Trusted, git-committed content (edited via the CMS by content authors,
  // never end-user input), so it's safe to allow the JS expressions our
  // custom MDX components rely on for array/object props (e.g. `points={[...]}`)
  // — next-mdx-remote strips those by default as an XSS precaution for
  // untrusted MDX.
  const descriptionContent = data.description ? (
    <MDXRemote
      source={data.description}
      components={mdxComponents}
      options={{ blockJS: false }}
    />
  ) : undefined;

  const bodyContent = (
    <MDXRemote
      source={data.body}
      components={mdxComponents}
      options={{ blockJS: false }}
    />
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <TaskPageView
        pathSlug={pathSlug}
        levelSlug={levelSlug}
        pathTitle={pathTitle}
        slug={slug}
        taskIndex={taskIndex}
        descriptionContent={descriptionContent}
        bodyContent={bodyContent}
      />
    </HydrationBoundary>
  );
}
