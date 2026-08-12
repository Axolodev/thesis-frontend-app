import { Box } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import {
  LevelDetailRow,
  PathBreadcrumb,
  PathContinueCard,
  TierDivider,
  TierSection,
} from '@/components/Digitalisation';
import { getTiers } from '@/lib/digitalisation/content';

export default async function DigitalisationPathPage() {
  const t = await getTranslations('digitalisation.pathDetail');
  const p = await getTranslations('digitalisation.paths.materialProcurement');
  const tiers = await getTiers();

  const currentLevel = 2;
  const continueTask = p('continueTask');
  const seeMoreLabel = t('seeMore');
  const seeLevelLabel = t('seeLevel');
  const seeMoreContent = t('whatYoullLearn');
  const durationLabel = t('durationLabel');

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
          { label: p('title') },
        ]}
      />

      <Box display="flex" flexDirection="column" gap={1} maxWidth={800}>
        <TitleTypography variant="h4" fontWeight="bold" color="greyscale.black">
          {p('title')}
        </TitleTypography>
        <ContentTypography variant="title1" color="greyscale.700">
          {p('description')}
        </ContentTypography>
      </Box>

      <Box display="flex" flexDirection="column" gap={3} width="100%" pt={2}>
        <PathContinueCard
          statusLabel={t('currentLevelLabel', { level: currentLevel })}
          lastSessionLabel={t('lastSessionLabel')}
          lastFinishedTask={p('lastFinishedTask')}
          ctaLabel={t('continueLabel', {
            level: currentLevel,
            task: continueTask,
          })}
          ctaHref="/digitalisation/path/level/task-2"
        />

        <TierDivider variant="startHere" label={t('dividers.startHere')} />

        <TierSection
          title={tiers.apprentice.title}
          description={tiers.apprentice.description}
        >
          <LevelDetailRow
            levelHref={'/digitalisation/path/level'}
            title={tiers.apprentice.levels.level1.title}
            status="completed"
            statusLabel={t('status.completed')}
            durationLabel={durationLabel}
            duration={tiers.apprentice.levels.level1.duration}
            seeMoreLabel={seeMoreLabel}
            seeLevelLabel={seeLevelLabel}
            seeMoreContent={seeMoreContent}
            learningPoints={tiers.apprentice.levels.level1.learningPoints}
          />
          <LevelDetailRow
            levelHref={'/digitalisation/path/level'}
            title={tiers.apprentice.levels.level2.title}
            status="currentlyDoing"
            statusLabel={t('status.currentlyDoing')}
            durationLabel={durationLabel}
            duration={tiers.apprentice.levels.level2.duration}
            seeMoreLabel={seeMoreLabel}
            seeLevelLabel={seeLevelLabel}
            seeMoreContent={seeMoreContent}
            learningPoints={tiers.apprentice.levels.level2.learningPoints}
          />
          <LevelDetailRow
            levelHref={'/digitalisation/path/level'}
            title={tiers.apprentice.levels.level3.title}
            status="unlocked"
            statusLabel={t('status.unlocked')}
            durationLabel={durationLabel}
            duration={tiers.apprentice.levels.level3.duration}
            seeMoreLabel={seeMoreLabel}
            seeLevelLabel={seeLevelLabel}
            seeMoreContent={seeMoreContent}
            learningPoints={tiers.apprentice.levels.level3.learningPoints}
          />
        </TierSection>

        <TierDivider variant="comingUp" label={t('dividers.comingUp')} />

        <TierSection
          title={tiers.journeyist.title}
          description={tiers.journeyist.description}
        >
          <LevelDetailRow
            levelHref={'/digitalisation/path/level'}
            title={tiers.journeyist.levels.level4.title}
            status="locked"
            statusLabel={t('status.locked')}
            durationLabel={durationLabel}
            duration={tiers.journeyist.levels.level4.duration}
            seeMoreLabel={seeMoreLabel}
            seeLevelLabel={seeLevelLabel}
            seeMoreContent={seeMoreContent}
            learningPoints={tiers.journeyist.levels.level4.learningPoints}
          />
          <LevelDetailRow
            levelHref={'/digitalisation/path/level'}
            title={tiers.journeyist.levels.level5.title}
            status="locked"
            statusLabel={t('status.locked')}
            durationLabel={durationLabel}
            duration={tiers.journeyist.levels.level5.duration}
            seeMoreLabel={seeMoreLabel}
            seeLevelLabel={seeLevelLabel}
            seeMoreContent={seeMoreContent}
            learningPoints={tiers.journeyist.levels.level5.learningPoints}
          />
        </TierSection>

        <TierDivider variant="locked" label={t('dividers.locked')} />

        <TierSection
          title={tiers.master.title}
          description={tiers.master.description}
        >
          <LevelDetailRow
            levelHref={'/digitalisation/path/level'}
            title={tiers.master.levels.level6.title}
            status="locked"
            statusLabel={t('status.locked')}
            durationLabel={durationLabel}
            duration={tiers.master.levels.level6.duration}
            seeMoreLabel={seeMoreLabel}
            seeLevelLabel={seeLevelLabel}
            seeMoreContent={seeMoreContent}
            learningPoints={tiers.master.levels.level6.learningPoints}
          />
          <LevelDetailRow
            levelHref={'/digitalisation/path/level'}
            title={tiers.master.levels.level7.title}
            status="locked"
            statusLabel={t('status.locked')}
            durationLabel={durationLabel}
            duration={tiers.master.levels.level7.duration}
            seeMoreLabel={seeMoreLabel}
            seeLevelLabel={seeLevelLabel}
            seeMoreContent={seeMoreContent}
            learningPoints={tiers.master.levels.level7.learningPoints}
          />
        </TierSection>

        <TierDivider variant="goal" label={t('dividers.goal')} />
      </Box>
    </Box>
  );
}
