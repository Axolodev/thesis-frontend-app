import { Box } from '@mui/material';
import { getTranslations } from 'next-intl/server';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import {
  ContinueTaskCard,
  LevelDetailRow,
  PathBreadcrumb,
  TierDivider,
  TierSection,
  mdxComponents,
} from '@/components/Digitalisation';
import {
  getNextLevelSlug,
  getPathDetail,
  getTaskIndexForLevel,
  pathSlugToTranslationKey,
} from '@/lib/digitalisation/content';
import type { LevelSummary, TierId } from '@/types/digitalisation';

interface DigitalisationPathPageProps {
  params: Promise<{ path: string }>;
}

export default async function DigitalisationPathPage({
  params,
}: DigitalisationPathPageProps) {
  const { path: pathSlug } = await params;

  const pathDetail = await getPathDetail(pathSlug);
  if (!pathDetail) {
    notFound();
  }

  const t = await getTranslations('digitalisation.pathDetail');
  const p = await getTranslations(
    `digitalisation.paths.${pathSlugToTranslationKey(pathSlug)}`,
  );

  const currentLevel = 2;
  const currentLevelSlug = `level${currentLevel}`;
  const [currentLevelTasks, nextLevelSlug] = await Promise.all([
    getTaskIndexForLevel(pathSlug, currentLevelSlug),
    getNextLevelSlug(pathSlug, currentLevelSlug),
  ]);
  // Once every task in the current level is complete, send the user to the
  // next level in the path's tier ordering. If there's no next level (this
  // is the last one), there's nowhere further to "continue" to — fall back
  // to the path page itself.
  const onLevelCompleteHref = nextLevelSlug
    ? `/digitalisation/${pathSlug}/${nextLevelSlug}`
    : `/digitalisation/${pathSlug}`;
  const continueTask = p('continueTask');
  const seeMoreLabel = t('seeMore');
  const seeLevelLabel = t('seeLevel');
  const seeMoreContent = t('whatYoullLearn');
  const durationLabel = t('durationLabel');

  // Learning-outcome markdown is rendered once, up front, so the (client)
  // LevelDetailRow list below can just drop in the already-rendered nodes.
  const allLevels: LevelSummary[] = (
    ['apprentice', 'journeyist', 'master'] as TierId[]
  ).flatMap((tierId) => pathDetail.tiers[tierId].levels);
  const outcomesEntries = await Promise.all(
    allLevels.map(
      async (level) =>
        [
          level.slug,
          <MDXRemote
            key={level.slug}
            source={level.learningOutcomes}
            components={mdxComponents}
            options={{ blockJS: false }}
          />,
        ] as const,
    ),
  );
  const outcomesBySlug = new Map(outcomesEntries);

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
          { label: pathDetail.title },
        ]}
      />

      <Box display="flex" flexDirection="column" gap={1} maxWidth={800}>
        <TitleTypography variant="h4" fontWeight="bold" color="greyscale.black">
          {pathDetail.title}
        </TitleTypography>
        <ContentTypography variant="title1" color="greyscale.700">
          {pathDetail.fullDescription}
        </ContentTypography>
      </Box>

      <Box display="flex" flexDirection="column" gap={3} width="100%" pt={2}>
        <ContinueTaskCard
          pathSlug={pathSlug}
          levelSlug={currentLevelSlug}
          tasks={currentLevelTasks}
          onCompleteHref={onLevelCompleteHref}
          statusLabel={t('currentLevelLabel', { level: currentLevel })}
          lastSessionLabel={t('lastSessionLabel')}
          lastFinishedTask={p('lastFinishedTask')}
          ctaLabel={t('continueLabel', {
            level: currentLevel,
            task: continueTask,
          })}
        />

        <TierDivider variant="startHere" label={t('dividers.startHere')} />

        <TierSection
          title={t('tiers.apprentice')}
          description={pathDetail.tiers.apprentice.description}
        >
          {pathDetail.tiers.apprentice.levels.map((level) => (
            <LevelDetailRow
              key={level.slug}
              levelHref={`/digitalisation/${pathSlug}/${level.slug}`}
              title={level.title}
              status={level.status}
              statusLabel={t(`status.${level.status}`)}
              durationLabel={durationLabel}
              duration={level.duration}
              image={level.image}
              seeMoreLabel={seeMoreLabel}
              seeLevelLabel={seeLevelLabel}
              seeMoreContent={seeMoreContent}
              learningOutcomes={outcomesBySlug.get(level.slug)}
            />
          ))}
        </TierSection>

        <TierDivider variant="comingUp" label={t('dividers.comingUp')} />

        <TierSection
          title={t('tiers.journeyist')}
          description={pathDetail.tiers.journeyist.description}
        >
          {pathDetail.tiers.journeyist.levels.map((level) => (
            <LevelDetailRow
              key={level.slug}
              levelHref={`/digitalisation/${pathSlug}/${level.slug}`}
              title={level.title}
              status={level.status}
              statusLabel={t(`status.${level.status}`)}
              durationLabel={durationLabel}
              duration={level.duration}
              image={level.image}
              seeMoreLabel={seeMoreLabel}
              seeLevelLabel={seeLevelLabel}
              seeMoreContent={seeMoreContent}
              learningOutcomes={outcomesBySlug.get(level.slug)}
            />
          ))}
        </TierSection>

        <TierDivider variant="locked" label={t('dividers.locked')} />

        <TierSection
          title={t('tiers.master')}
          description={pathDetail.tiers.master.description}
        >
          {pathDetail.tiers.master.levels.map((level) => (
            <LevelDetailRow
              key={level.slug}
              levelHref={`/digitalisation/${pathSlug}/${level.slug}`}
              title={level.title}
              status={level.status}
              statusLabel={t(`status.${level.status}`)}
              durationLabel={durationLabel}
              duration={level.duration}
              image={level.image}
              seeMoreLabel={seeMoreLabel}
              seeLevelLabel={seeLevelLabel}
              seeMoreContent={seeMoreContent}
              learningOutcomes={outcomesBySlug.get(level.slug)}
            />
          ))}
        </TierSection>

        <TierDivider variant="goal" label={t('dividers.goal')} />
      </Box>
    </Box>
  );
}
