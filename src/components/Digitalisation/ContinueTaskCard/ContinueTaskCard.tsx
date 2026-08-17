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
 * The CTA's displayed text always names whatever it actually links to, but
 * the button and the inline status link next to it use different formats
 * for a task target, per design: the button shows the task's 1-based
 * position within `tasks` (e.g. "Task 3", or "Level 2 Task 3" when
 * `levelNumber` is given), while the inline link spells out the task's
 * full title (e.g. "Task 3: Attaching Files & Formatting Emails"). Once
 * every task is done, both use the same text — the next level's title, or
 * the path's title as a final fallback.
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

  // The button always names its target by the short form: while a task is
  // next, that's just its order of appearance in the level (never its full
  // title) — the next level's title once every task here is done, or
  // (once the whole path is done) the path's title. The inline status link
  // next to it uses the same fallback wording, but spells out a task's
  // full title instead of shortening it, per design.
  const nextTaskShortLabel =
    levelNumber != null
      ? t('continueWithLevelTaskLabel', {
          level: levelNumber,
          task: nextTaskIndex + 1,
        })
      : t('continueWithTaskLabel', { task: nextTaskIndex + 1 });

  const [ctaPrefixLabel, linkTargetLabel, buttonTargetLabel] = nextTask
    ? [t('continueWithLabel'), nextTask.title, nextTaskShortLabel]
    : nextLevelTitle
      ? [t('continueToLabel'), nextLevelTitle, nextLevelTitle]
      : [t('continueToLabel'), pathTitle, pathTitle];

  return (
    <PathContinueCard
      statusLabel={statusLabel}
      ctaPrefixLabel={ctaPrefixLabel}
      linkTargetLabel={linkTargetLabel}
      buttonTargetLabel={buttonTargetLabel}
      ctaHref={ctaHref}
    />
  );
};

export default ContinueTaskCard;
