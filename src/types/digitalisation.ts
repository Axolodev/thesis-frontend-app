import type { LevelStatus } from '@/components/Digitalisation/LevelStatusPill';

export type TaskType = 'text' | 'video' | 'textAndQuestionnaire' | 'multimedia';

export interface TaskIndexEntry {
  slug: string | null;
  title: string;
  navLabel: string;
  breadcrumbLabel: string;
  duration?: string;
  taskType?: TaskType;
  status: LevelStatus;
  order: number;
}

export type EvaluationQuestion =
  | { id: string; kind: 'single'; prompt: string; options: string[] }
  | { id: string; kind: 'multiple'; prompt: string; options: string[] }
  | { id: string; kind: 'text'; prompt: string };

/**
 * TaskIndexEntry metadata plus the task's raw MDX body. `taskType` only
 * drives the level-table row badge — the task detail page renders `body`
 * unconditionally and never branches on it.
 */
export type TaskContent = Omit<TaskIndexEntry, 'slug'> & {
  slug: string;
  body: string;
};

export interface TierLevel {
  title: string;
  duration: string;
  image: string;
  learningPoints: string[];
}

export interface Tier {
  title: string;
  description: string;
  levels: Record<string, TierLevel>;
}

export interface TiersData {
  apprentice: Tier;
  journeyist: Tier;
  master: Tier;
}

export interface LevelMeta {
  title: string;
  description: string;
}

export type LandingCardStatus = 'inProgress' | 'notStarted' | 'completed';

export interface LandingCard {
  slug: string;
  icon: string;
  title: string;
  description: string;
  progress?: number;
  status: LandingCardStatus;
  ctaHref: string;
}

export interface LandingCategory {
  title: string;
  order: number;
  cards: LandingCard[];
}
