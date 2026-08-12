import { promises as fs } from 'fs';
import matter from 'gray-matter';
import { getLocale } from 'next-intl/server';
import path from 'path';

import type { appLocalesType } from '@/i18n/config';
import type {
  LandingCard,
  LandingCategory,
  LevelMeta,
  TaskContent,
  TaskIndexEntry,
  Tier,
  TiersData,
} from '@/types/digitalisation';

const CONTENT_ROOT = path.join(process.cwd(), 'content', 'digitalisation');

const TIER_IDS = ['apprentice', 'journeyist', 'master'] as const;

async function readMdxFile(
  relPath: string,
): Promise<{ data: Record<string, unknown>; content: string } | null> {
  try {
    const raw = await fs.readFile(path.join(CONTENT_ROOT, relPath), 'utf-8');
    const { data, content } = matter(raw);
    return { data, content: content.trim() };
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw err;
  }
}

async function readMdxDir(
  relDir: string,
): Promise<
  Array<{ slug: string; data: Record<string, unknown>; content: string }>
> {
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
        slug: name.replace(/\.mdx$/, ''),
        data,
        content: content.trim(),
      };
    }),
  );
}

async function resolveLocale(): Promise<appLocalesType> {
  return (await getLocale()) as appLocalesType;
}

function toTaskIndexEntry(
  fileSlug: string,
  data: Record<string, unknown>,
): TaskIndexEntry {
  return {
    slug:
      data.slug === null
        ? null
        : ((data.slug as string | undefined) ?? fileSlug),
    title: data.title as string,
    navLabel: data.navLabel as string,
    breadcrumbLabel: data.breadcrumbLabel as string,
    duration: data.duration as string | undefined,
    taskType: data.type as TaskIndexEntry['taskType'],
    status: data.status as TaskIndexEntry['status'],
    order: data.order as number,
  };
}

export async function getTaskIndex(): Promise<TaskIndexEntry[]> {
  const locale = await resolveLocale();
  const files = await readMdxDir(`material-procurement/${locale}/tasks`);
  return files
    .map(({ slug, data }) => toTaskIndexEntry(slug, data))
    .sort((a, b) => a.order - b.order);
}

export async function getTaskBySlug(slug: string): Promise<TaskContent | null> {
  const locale = await resolveLocale();
  const file = await readMdxFile(
    `material-procurement/${locale}/tasks/${slug}.mdx`,
  );
  if (!file) return null;

  const entry = toTaskIndexEntry(slug, file.data);
  if (!entry.slug) return null;

  return {
    ...entry,
    slug: entry.slug,
    body: file.content,
  };
}

export async function getTiers(): Promise<TiersData> {
  const locale = await resolveLocale();

  const tiers = await Promise.all(
    TIER_IDS.map(async (tierId) => {
      const [tierMeta, levelFiles] = await Promise.all([
        readMdxFile(`material-procurement/${locale}/tiers/${tierId}/index.mdx`),
        readMdxDir(`material-procurement/${locale}/tiers/${tierId}`),
      ]);

      const levels = levelFiles.reduce<Tier['levels']>(
        (acc, { slug, data }) => {
          if (slug === 'index') return acc;
          acc[slug] = {
            title: data.title as string,
            duration: data.duration as string,
            learningPoints: data.learningPoints as string[],
          };
          return acc;
        },
        {},
      );

      const tier: Tier = {
        title: tierMeta?.data.title as string,
        description: tierMeta?.data.description as string,
        levels,
      };

      return [tierId, tier] as const;
    }),
  );

  return Object.fromEntries(tiers) as unknown as TiersData;
}

export async function getLevelMeta(levelId: string): Promise<LevelMeta | null> {
  const locale = await resolveLocale();
  const file = await readMdxFile(
    `material-procurement/${locale}/levels/${levelId}.mdx`,
  );
  if (!file) return null;

  return {
    title: file.data.title as string,
    description: file.data.description as string,
  };
}

export async function getLandingCategories(): Promise<LandingCategory[]> {
  const locale = await resolveLocale();

  const [cardFiles, categoryFiles] = await Promise.all([
    readMdxDir(`landing/${locale}/cards`),
    readMdxDir(`landing/${locale}/categories`),
  ]);

  const cardsBySlug = new Map<string, LandingCard>(
    cardFiles.map(({ slug, data }) => [
      slug,
      {
        slug,
        icon: data.icon as string,
        title: data.title as string,
        description: data.description as string,
        progress: data.progress as number | undefined,
        status: data.status as LandingCard['status'],
        ctaHref: data.ctaHref as string,
      },
    ]),
  );

  return categoryFiles
    .map(({ data }) => ({
      title: data.title as string,
      order: data.order as number,
      cards: (data.cardSlugs as string[])
        .map((slug) => cardsBySlug.get(slug))
        .filter((card): card is LandingCard => Boolean(card)),
    }))
    .sort((a, b) => a.order - b.order);
}
