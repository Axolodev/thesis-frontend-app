'use client';

import React from 'react';

import useTaskProgressStore from '@/store/useTaskProgressStore';
import type { TaskIndexEntry } from '@/types/digitalisation';

import PathContinueCard from '../PathContinueCard';

interface ContinueTaskCardProps {
  pathSlug: string;
  levelSlug: string;
  /** This level's tasks, already ordered (as returned by
   * `getLevelDetail`/`getTaskIndexForLevel`). */
  tasks: TaskIndexEntry[];
  /** Where to send the user once every task in `tasks` is complete (or
   * there are none to do) — typically the next level's page, or a
   * path-level fallback when this is the last level in the path. */
  onCompleteHref: string;
  statusLabel: string;
  lastSessionLabel: string;
  lastFinishedTask: string;
  ctaLabel: string;
}

/**
 * Wraps `PathContinueCard` with the "resume where you left off" routing
 * logic: reads per-task completion from `useTaskProgressStore` (client-only,
 * so this has to be a Client Component) and points the CTA at the lowest
 * ordered task in `tasks` that isn't complete. Once every task is complete,
 * it falls back to `onCompleteHref`.
 */
const ContinueTaskCard: React.FC<ContinueTaskCardProps> = ({
  pathSlug,
  levelSlug,
  tasks,
  onCompleteHref,
  statusLabel,
  lastSessionLabel,
  lastFinishedTask,
  ctaLabel,
}) => {
  const completed = useTaskProgressStore((state) => state.completed);

  const nextTask = tasks.find((task) => !completed[task.slug]);
  const ctaHref = nextTask
    ? `/digitalisation/${pathSlug}/${levelSlug}/${nextTask.slug}`
    : onCompleteHref;

  return (
    <PathContinueCard
      statusLabel={statusLabel}
      lastSessionLabel={lastSessionLabel}
      lastFinishedTask={lastFinishedTask}
      ctaLabel={ctaLabel}
      ctaHref={ctaHref}
    />
  );
};

export default ContinueTaskCard;
