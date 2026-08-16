import { Box } from '@mui/material';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import {
  ContinueTaskCard,
  LevelTaskList,
  PathBreadcrumb,
} from '@/components/Digitalisation';
import {
  getLevelDetail,
  getLevelTitle,
  getNextLevelSlug,
  getPathTitle,
} from '@/lib/digitalisation/content';

interface DigitalisationLevelPageProps {
  params: Promise<{ path: string; level: string }>;
}

export default async function DigitalisationLevelPage({
  params,
}: DigitalisationLevelPageProps) {
  const { path: pathSlug, level: levelSlug } = await params;

  const [level, pathTitle, nextLevelSlug] = await Promise.all([
    getLevelDetail(pathSlug, levelSlug),
    getPathTitle(pathSlug),
    getNextLevelSlug(pathSlug, levelSlug),
  ]);

  if (!level || !pathTitle) {
    notFound();
  }

  const t = await getTranslations('digitalisation.pathDetail');

  const currentTask = 2;
  // Once every task in this level is complete, send the user to the next
  // level in the path's tier ordering. If this is the last level, there's
  // no well-defined "next" — fall back to the path page.
  const onLevelCompleteHref = nextLevelSlug
    ? `/digitalisation/${pathSlug}/${nextLevelSlug}`
    : `/digitalisation/${pathSlug}`;
  const nextLevelTitle = nextLevelSlug
    ? await getLevelTitle(pathSlug, nextLevelSlug)
    : null;

  return (
    <Box
      component="main"
      display="flex"
      flexDirection="column"
      gap={2}
      px={{ xs: 3, md: 6 }}
      maxWidth={150 * 8}
      py={4}
    >
      <PathBreadcrumb
        items={[
          { label: t('breadcrumbRoot'), href: '/digitalisation' },
          { label: pathTitle, href: `/digitalisation/${pathSlug}` },
          { label: t('levelLabel', { level: currentTask }) },
        ]}
      />

      <Box display="flex" flexDirection="column" gap={1} maxWidth={800}>
        <TitleTypography variant="h4" fontWeight="bold" color="greyscale.black">
          {level.title}
        </TitleTypography>
        <ContentTypography variant="title1" color="greyscale.700">
          {level.description}
        </ContentTypography>
      </Box>

      <Box display="flex" flexDirection="column" gap={3} width="100%" pt={1}>
        <ContinueTaskCard
          pathSlug={pathSlug}
          levelSlug={levelSlug}
          tasks={level.tasks}
          onCompleteHref={onLevelCompleteHref}
          nextLevelTitle={nextLevelTitle}
          pathTitle={pathTitle}
          statusLabel={t('currentTaskLabel', { task: currentTask })}
        />

        <LevelTaskList
          pathSlug={pathSlug}
          levelSlug={levelSlug}
          tasks={level.tasks}
        />
      </Box>
    </Box>
  );
}
