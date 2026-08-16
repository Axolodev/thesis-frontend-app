import type { LevelStatus } from '@/components/Digitalisation/LevelStatusPill';

/** The three fixed learning tiers every path is organised into. */
export type TierId = 'apprentice' | 'journeyist' | 'master';

/** Sveltia CMS `visibility` field shared by all four digitalisation content types. */
export type Visibility = 'hidden' | 'unlisted' | 'public';

/** What kind of thing a task is, distinct from its `status` (progress state). */
export type TaskType = 'inSummary' | 'project' | 'task';

/** The medium a task's content is delivered in — drives the level-table row badge only. */
export type MediaType = 'video' | 'article' | 'quiz' | 'mixed';

export interface TaskIndexEntry {
  slug: string;
  title: string;
  duration?: string;
  mediaType?: MediaType;
  status: LevelStatus;
  order: number;
}

export type EvaluationQuestion =
  | { id: string; kind: 'single'; prompt: string; options: string[] }
  | { id: string; kind: 'multiple'; prompt: string; options: string[] }
  | { id: string; kind: 'text'; prompt: string };

/**
 * TaskIndexEntry metadata plus the task's short `description` and its raw
 * MDX `body`. `mediaType` only drives the level-table row badge — the task
 * detail page renders `description`/`body` unconditionally and never
 * branches on it.
 */
export type TaskContent = TaskIndexEntry & {
  description?: string;
  taskType: TaskType;
  body: string;
};

export interface LevelSummary {
  slug: string;
  title: string;
  status: LevelStatus;
  duration: string;
  image?: string;
  /** Markdown. Rendered into the path page's "What you'll learn" section. */
  learningOutcomes: string;
  order: number;
}

export interface TierDetail {
  description: string;
  levels: LevelSummary[];
}

export type PathTiers = Record<TierId, TierDetail>;

export interface LevelDetail {
  slug: string;
  title: string;
  /** Subtitle shown on this level's own page. Empty if it has none authored yet. */
  description: string;
  tasks: TaskIndexEntry[];
}

export interface LevelCongratulations {
  slug: string;
  title: string;
  /**
   * Standard markdown (no MDX components) — the "You can now..." skills list
   * on this level's congratulations page.
   */
  congratulationsLearningOutcomes: string;
}

/** Derived from `progress` (never stored): 0 → notStarted, 100 → completed, else inProgress. */
export type PathStatus = 'notStarted' | 'inProgress' | 'completed';

export interface PathSummary {
  slug: string;
  icon: string;
  title: string;
  description: string;
  progress?: number;
  status: PathStatus;
  ctaHref: string;
}

export interface PathDetail {
  slug: string;
  title: string;
  fullDescription: string;
  progress?: number;
  status: PathStatus;
  tiers: PathTiers;
}

export interface Phase {
  title: string;
  order: number;
  paths: PathSummary[];
}
