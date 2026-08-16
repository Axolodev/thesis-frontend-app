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
  statusLabel: string;
}

/**
 * Wraps `PathContinueCard` with the "resume where you left off" routing
 * logic: reads per-task completion from `useTaskProgressStore` (client-only,
 * so this has to be a Client Component) and points the CTA at the lowest
 * ordered task in `tasks` that isn't complete. Once every task is complete,
 * it falls back to `onCompleteHref` (the next level, or the path page).
 *
 * The CTA's displayed text always names whatever it actually links to — the
 * next task's title, the next level's title, or the path's title — rather
 * than a fixed label.
 */
const ContinueTaskCard: React.FC<ContinueTaskCardProps> = ({
  pathSlug,
  levelSlug,
  tasks,
  onCompleteHref,
  nextLevelTitle,
  pathTitle,
  statusLabel,
}) => {
  const t = useTranslations('digitalisation.pathDetail');
  const completed = useTaskProgressStore((state) => state.completed);

  const nextTask = tasks.find((task) => !completed[task.slug]);
  const ctaHref = nextTask
    ? `/digitalisation/${pathSlug}/${levelSlug}/${nextTask.slug}`
    : onCompleteHref;

  // The CTA always names its actual target: the next incomplete task, the
  // next level once every task here is done, or (once the whole path is
  // done) the path itself.
  const [ctaPrefixLabel, nextTargetLabel] = nextTask
    ? [t('continueWithLabel'), nextTask.title]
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
