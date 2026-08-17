import { promises as fs } from 'fs';
import matter from 'gray-matter';
import { getLocale } from 'next-intl/server';
import path from 'path';

import type { LevelStatus } from '@/components/Digitalisation/LevelStatusPill';
import type { appLocalesType } from '@/i18n/config';
import type {
  LevelCongratulations,
  LevelDetail,
  LevelSummary,
  MediaType,
  PathDetail,
  PathStatus,
  PathSummary,
  Phase,
  TaskContent,
  TaskIndexEntry,
  TaskType,
  TierDetail,
  TierId,
  Visibility,
} from '@/types/digitalisation';

const CONTENT_ROOT = path.join(process.cwd(), 'content', 'digitalisation');

const TIER_IDS: TierId[] = ['apprentice', 'journeyist', 'master'];

/** A single relation-list item: a relation value plus a sort `order`. */
interface OrderedRef {
  order: number;
}

interface LevelRef extends OrderedRef {
  level: string;
}

interface TaskRef extends OrderedRef {
  task: string;
}

interface RawTierData {
  description?: string;
  levels?: LevelRef[];
}

/** A loaded content entry: `fileSlug` is the CMS-generated filename slug
 * (used as the relation `value_field` — see `public/admin/config.yml`),
 * distinct from any `slug` frontmatter field the entity itself defines
 * (which drives the app's routes). */
interface RawEntry {
  fileSlug: string;
  data: Record<string, unknown>;
  content: string;
}

async function readMdxDir(relDir: string): Promise<RawEntry[]> {
  const dirPath = path.join(CONTENT_ROOT, relDir);
  let entries: string[];
  try {
    entries = await fs.readdir(dirPath);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw err;
  }

  const mdxFiles = entries.filter((name) => name.endsWith('.mdx'));
  return Promise.all(
    mdxFiles.map(async (name) => {
      const raw = await fs.readFile(path.join(dirPath, name), 'utf-8');
      const { data, content } = matter(raw);
      return {
        fileSlug: name.replace(/\.mdx$/, ''),
        data,
        content: content.trim(),
      };
    }),
  );
}

async function resolveLocale(): Promise<appLocalesType> {
  return (await getLocale()) as appLocalesType;
}

/** Reads every entry of a collection for the current locale, filtered down
 * to `visibility: public` — the "filter every listing/page to only show
 * public items" rule applies uniformly to phases, paths, levels and tasks. */
async function loadPublicEntries(
  collection: 'phases' | 'paths' | 'levels' | 'tasks',
  locale: appLocalesType,
): Promise<RawEntry[]> {
  const entries = await readMdxDir(`${collection}/${locale}`);
  return entries.filter(
    (entry) => (entry.data.visibility as Visibility | undefined) === 'public',
  );
}

async function findPathEntry(
  pathSlug: string,
  locale: appLocalesType,
): Promise<RawEntry | null> {
  const paths = await loadPublicEntries('paths', locale);
  return paths.find((p) => p.data.slug === pathSlug) ?? null;
}

/** All Level relation values (CMS filename slugs) referenced by any of a
 * path's three tiers, used to scope level lookups to the levels that
 * actually belong to this path. */
function collectReferencedLevelFileSlugs(tiersData: unknown): Set<string> {
  const result = new Set<string>();
  if (!tiersData || typeof tiersData !== 'object') return result;
  for (const tierId of TIER_IDS) {
    const tier = (tiersData as Record<string, RawTierData>)[tierId];
    for (const ref of tier?.levels ?? []) {
      if (ref?.level) result.add(ref.level);
    }
  }
  return result;
}

async function resolveScopedLevelEntry(
  pathEntry: RawEntry,
  levelSlug: string,
  levelEntries: RawEntry[],
): Promise<RawEntry | null> {
  const referenced = collectReferencedLevelFileSlugs(pathEntry.data.tiers);
  return (
    levelEntries.find(
      (l) => referenced.has(l.fileSlug) && l.data.slug === levelSlug,
    ) ?? null
  );
}

function toTaskIndexEntry(entry: RawEntry, order: number): TaskIndexEntry {
  return {
    slug: entry.data.slug as string,
    title: entry.data.title as string,
    duration: entry.data.duration as string | undefined,
    mediaType: entry.data.media_type as MediaType | undefined,
    status: entry.data.status as LevelStatus,
    order,
  };
}

function buildTaskIndex(
  levelEntry: RawEntry,
  taskEntries: RawEntry[],
): TaskIndexEntry[] {
  const tasksByFileSlug = new Map(taskEntries.map((t) => [t.fileSlug, t]));
  const taskRefs = (levelEntry.data.tasks as TaskRef[] | undefined) ?? [];
  return taskRefs
    .map((ref) => {
      const entry = tasksByFileSlug.get(ref.task);
      return entry ? toTaskIndexEntry(entry, ref.order) : null;
    })
    .filter((t): t is TaskIndexEntry => Boolean(t))
    .sort((a, b) => a.order - b.order);
}

/** 0 → not started, 100 → completed, anything in between → in progress. */
function derivePathStatus(progress: number | undefined): PathStatus {
  const value = progress ?? 0;
  if (value >= 100) return 'completed';
  if (value <= 0) return 'notStarted';
  return 'inProgress';
}

/** The title of a path, for breadcrumbs on the level/task pages — cheaper
 * than `getPathDetail` when the tiers/levels data isn't needed. */
export async function getPathTitle(pathSlug: string): Promise<string | null> {
  const locale = await resolveLocale();
  const entry = await findPathEntry(pathSlug, locale);
  return entry ? (entry.data.title as string) : null;
}

export async function getPhases(): Promise<Phase[]> {
  const locale = await resolveLocale();

  const [phaseEntries, pathEntries] = await Promise.all([
    loadPublicEntries('phases', locale),
    loadPublicEntries('paths', locale),
  ]);

  const pathsByFileSlug = new Map(pathEntries.map((p) => [p.fileSlug, p]));

  return phaseEntries
    .map((entry) => {
      const pathRefs = (entry.data.paths as string[] | undefined) ?? [];
      const paths: PathSummary[] = pathRefs
        .map((fileSlug) => pathsByFileSlug.get(fileSlug))
        .filter((p): p is RawEntry => Boolean(p))
        .map((p) => {
          const progress = p.data.progress as number | undefined;
          return {
            slug: p.data.slug as string,
            icon: p.data.icon as string,
            title: p.data.title as string,
            description: p.data.short_description as string,
            progress,
            status: derivePathStatus(progress),
            ctaHref: `/digitalisation/${p.data.slug}`,
          };
        });

      return {
        title: entry.data.title as string,
        order: entry.data.order as number,
        paths,
      };
    })
    .sort((a, b) => a.order - b.order);
}

export async function getPathDetail(
  pathSlug: string,
): Promise<PathDetail | null> {
  const locale = await resolveLocale();

  const [pathEntry, levelEntries] = await Promise.all([
    findPathEntry(pathSlug, locale),
    loadPublicEntries('levels', locale),
  ]);
  if (!pathEntry) return null;

  // A path only has a dedicated page once it has a full description and
  // tiers authored — otherwise it's landing-page-only content, same as
  // today, and its own route 404s.
  if (!pathEntry.data.full_description) return null;

  const levelsByFileSlug = new Map(levelEntries.map((l) => [l.fileSlug, l]));
  const tiersData = pathEntry.data.tiers as
    | Record<TierId, RawTierData>
    | undefined;

  const tiers = Object.fromEntries(
    TIER_IDS.map((tierId) => {
      const tierRaw = tiersData?.[tierId];
      const levels: LevelSummary[] = (tierRaw?.levels ?? [])
        .map((ref) => {
          const levelEntry = levelsByFileSlug.get(ref.level);
          if (!levelEntry) return null;
          const summary: LevelSummary = {
            slug: levelEntry.data.slug as string,
            title: levelEntry.data.title as string,
            status: levelEntry.data.status as LevelStatus,
            duration: levelEntry.data.duration as string,
            image: levelEntry.data.image as string | undefined,
            learningOutcomes:
              (levelEntry.data.learning_outcomes as string) ?? '',
            order: ref.order,
          };
          return summary;
        })
        .filter((l): l is LevelSummary => Boolean(l))
        .sort((a, b) => a.order - b.order);

      const detail: TierDetail = {
        description: tierRaw?.description ?? '',
        levels,
      };
      return [tierId, detail] as const;
    }),
  ) as PathDetail['tiers'];

  const progress = pathEntry.data.progress as number | undefined;

  return {
    slug: pathEntry.data.slug as string,
    title: pathEntry.data.title as string,
    fullDescription: pathEntry.data.full_description as string,
    progress,
    status: derivePathStatus(progress),
    tiers,
  };
}

export async function getLevelDetail(
  pathSlug: string,
  levelSlug: string,
): Promise<LevelDetail | null> {
  const locale = await resolveLocale();

  const [pathEntry, levelEntries, taskEntries] = await Promise.all([
    findPathEntry(pathSlug, locale),
    loadPublicEntries('levels', locale),
    loadPublicEntries('tasks', locale),
  ]);
  if (!pathEntry) return null;

  const levelEntry = await resolveScopedLevelEntry(
    pathEntry,
    levelSlug,
    levelEntries,
  );
  // A level only has a dedicated page once it has a description authored —
  // otherwise it's path-page-only content (LevelDetailRow), same as today.
  if (!levelEntry || !levelEntry.data.description) return null;

  return {
    slug: levelEntry.data.slug as string,
    title: levelEntry.data.title as string,
    description: levelEntry.data.description as string,
    tasks: buildTaskIndex(levelEntry, taskEntries),
  };
}

/** The title of a level (e.g. for the "continue to next level" CTA once
 * every task in the current level is complete) — cheaper than
 * `getLevelDetail` when the tasks/description data isn't needed, and unlike
 * `getLevelDetail` doesn't require a `description` to be authored. */
export async function getLevelTitle(
  pathSlug: string,
  levelSlug: string,
): Promise<string | null> {
  const locale = await resolveLocale();

  const [pathEntry, levelEntries] = await Promise.all([
    findPathEntry(pathSlug, locale),
    loadPublicEntries('levels', locale),
  ]);
  if (!pathEntry) return null;

  const levelEntry = await resolveScopedLevelEntry(
    pathEntry,
    levelSlug,
    levelEntries,
  );
  return levelEntry ? (levelEntry.data.title as string) : null;
}

/**
 * Data for a level's congratulations page (`/digitalisation/[path]/[level]/congratulations`),
 * reached only via the last task's "Finish Level" button — not gated on
 * `description` like `getLevelDetail`, since it isn't a listed/navigable
 * level page.
 */
export async function getLevelCongratulations(
  pathSlug: string,
  levelSlug: string,
): Promise<LevelCongratulations | null> {
  const locale = await resolveLocale();

  const [pathEntry, levelEntries] = await Promise.all([
    findPathEntry(pathSlug, locale),
    loadPublicEntries('levels', locale),
  ]);
  if (!pathEntry) return null;

  const levelEntry = await resolveScopedLevelEntry(
    pathEntry,
    levelSlug,
    levelEntries,
  );
  if (!levelEntry) return null;

  return {
    slug: levelEntry.data.slug as string,
    title: levelEntry.data.title as string,
    congratulationsLearningOutcomes:
      (levelEntry.data.congratulations_learning_outcomes as string) ?? '',
  };
}

export async function getTaskIndexForLevel(
  pathSlug: string,
  levelSlug: string,
): Promise<TaskIndexEntry[]> {
  const locale = await resolveLocale();

  const [pathEntry, levelEntries, taskEntries] = await Promise.all([
    findPathEntry(pathSlug, locale),
    loadPublicEntries('levels', locale),
    loadPublicEntries('tasks', locale),
  ]);
  if (!pathEntry) return [];

  const levelEntry = await resolveScopedLevelEntry(
    pathEntry,
    levelSlug,
    levelEntries,
  );
  if (!levelEntry) return [];

  return buildTaskIndex(levelEntry, taskEntries);
}

/**
 * The slug of the level that comes right after `levelSlug` in the path's
 * tier ordering (apprentice → journeyist → master, each sorted by its
 * relation `order`), or `null` if `levelSlug` is the last level in the path
 * (or isn't found). Used by the "continue" CTAs to know where to send the
 * user once every task in the current level is complete.
 */
export async function getNextLevelSlug(
  pathSlug: string,
  levelSlug: string,
): Promise<string | null> {
  const locale = await resolveLocale();

  const [pathEntry, levelEntries] = await Promise.all([
    findPathEntry(pathSlug, locale),
    loadPublicEntries('levels', locale),
  ]);
  if (!pathEntry) return null;

  const levelsByFileSlug = new Map(levelEntries.map((l) => [l.fileSlug, l]));
  const tiersData = pathEntry.data.tiers as
    | Record<TierId, RawTierData>
    | undefined;

  const orderedSlugs = TIER_IDS.flatMap(
    (tierId) => tiersData?.[tierId]?.levels ?? [],
  )
    .sort((a, b) => a.order - b.order)
    .map(
      (ref) => levelsByFileSlug.get(ref.level)?.data.slug as string | undefined,
    )
    .filter((slug): slug is string => Boolean(slug));

  const currentIndex = orderedSlugs.indexOf(levelSlug);
  if (currentIndex === -1 || currentIndex === orderedSlugs.length - 1) {
    return null;
  }
  return orderedSlugs[currentIndex + 1];
}

export async function getTaskDetail(
  pathSlug: string,
  levelSlug: string,
  taskSlug: string,
): Promise<TaskContent | null> {
  const locale = await resolveLocale();

  const [pathEntry, levelEntries, taskEntries] = await Promise.all([
    findPathEntry(pathSlug, locale),
    loadPublicEntries('levels', locale),
    loadPublicEntries('tasks', locale),
  ]);
  if (!pathEntry) return null;

  const levelEntry = await resolveScopedLevelEntry(
    pathEntry,
    levelSlug,
    levelEntries,
  );
  if (!levelEntry) return null;

  const tasksByFileSlug = new Map(taskEntries.map((t) => [t.fileSlug, t]));
  const taskRefs = (levelEntry.data.tasks as TaskRef[] | undefined) ?? [];
  const matchingRef = taskRefs.find(
    (ref) => tasksByFileSlug.get(ref.task)?.data.slug === taskSlug,
  );
  if (!matchingRef) return null;

  const taskEntry = tasksByFileSlug.get(matchingRef.task);
  // A task only has a dedicated page once it has content authored —
  // otherwise it's a placeholder, list-only entry (e.g. "in development"),
  // same as today.
  if (!taskEntry || !taskEntry.content) return null;

  return {
    ...toTaskIndexEntry(taskEntry, matchingRef.order),
    description: taskEntry.data.description as string | undefined,
    taskType: taskEntry.data.type as TaskType,
    body: taskEntry.content,
  };
}
