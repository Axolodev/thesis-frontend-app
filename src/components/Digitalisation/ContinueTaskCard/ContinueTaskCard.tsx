'use client';

import { useTranslations } from 'next-intl';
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
  /** Title of the level `onCompleteHref` points to, when every task in
   * `tasks` is complete and there is a next level — `null` when this is
   * the last level in the path (so `onCompleteHref` falls back to the
   * path page instead). */
  nextLevelTitle: string | null;
  /** The current path's title, used as the CTA's target name once neither
   * a next task nor a next level remain. */
  pathTitle: string;
  /** 1-based number of the level `tasks` belongs to, used to prefix the
   * task reference (e.g. "Level 2 Task 1") on the Path page, where the
   * user isn't already on that level's page. Omit on the Level page,
   * where the level is already implied by context. */
  levelNumber?: number;
  statusLabel: string;
}

/**
 * Wraps `PathContinueCard` with the "resume where you left off" routing
 * logic: reads per-task completion from `useTaskProgressStore` (client-only,
 * so this has to be a Client Component) and points the CTA at the lowest
 * ordered task in `tasks` that isn't complete. Once every task is complete,
 * it falls back to `onCompleteHref` (the next level, or the path page).
 *
 * The CTA's displayed text always names whatever it actually links to.
 * While a task is next, that's its 1-based position within `tasks` (e.g.
 * "Task 3", or "Level 2 Task 3" when `levelNumber` is given) rather than
 * the task's own title — once every task is done, it's the next level's
 * title, or the path's title as a final fallback.
 */
const ContinueTaskCard: React.FC<ContinueTaskCardProps> = ({
  pathSlug,
  levelSlug,
  tasks,
  onCompleteHref,
  nextLevelTitle,
  pathTitle,
  levelNumber,
  statusLabel,
}) => {
  const t = useTranslations('digitalisation.pathDetail');
  const completed = useTaskProgressStore((state) => state.completed);

  const nextTaskIndex = tasks.findIndex((task) => !completed[task.slug]);
  const nextTask = nextTaskIndex === -1 ? undefined : tasks[nextTaskIndex];
  const ctaHref = nextTask
    ? `/digitalisation/${pathSlug}/${levelSlug}/${nextTask.slug}`
    : onCompleteHref;

  // The CTA always names its actual target: while a task is next, that's
  // just its order of appearance in the level (never its full title) — the
  // next level's title once every task here is done, or (once the whole
  // path is done) the path's title.
  const nextTaskLabel =
    levelNumber != null
      ? t('continueWithLevelTaskLabel', {
          level: levelNumber,
          task: nextTaskIndex + 1,
        })
      : t('continueWithTaskLabel', { task: nextTaskIndex + 1 });

  const [ctaPrefixLabel, nextTargetLabel] = nextTask
    ? [t('continueWithLabel'), nextTaskLabel]
    : nextLevelTitle
      ? [t('continueToLabel'), nextLevelTitle]
      : [t('continueToLabel'), pathTitle];

  return (
    <PathContinueCard
      statusLabel={statusLabel}
      ctaPrefixLabel={ctaPrefixLabel}
      nextTargetLabel={nextTargetLabel}
      ctaHref={ctaHref}
    />
  );
};

export default ContinueTaskCard;
