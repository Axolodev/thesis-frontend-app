import { Box } from '@mui/material';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import {
  LevelTaskList,
  PathBreadcrumb,
  PathContinueCard,
} from '@/components/Digitalisation';
import { getLevelMeta, getTaskIndex } from '@/lib/digitalisation/content';

export default async function DigitalisationLevelPage() {
  const t = await getTranslations('digitalisation.pathDetail');
  const p = await getTranslations('digitalisation.paths.materialProcurement');

  const [level, tasks] = await Promise.all([
    getLevelMeta('level2'),
    getTaskIndex(),
  ]);

  if (!level) {
    notFound();
  }

  const currentTask = 2;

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
          { label: p('title'), href: '/digitalisation/path' },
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
        <PathContinueCard
          statusLabel={t('currentTaskLabel', { task: currentTask })}
          lastSessionLabel={t('continueWithLabel')}
          lastFinishedTask={p('lastFinishedTask')}
          ctaLabel={t('continueTaskLabel', { task: currentTask })}
          ctaHref="/digitalisation/path/level/task-2"
        />

        <LevelTaskList tasks={tasks} />
      </Box>
    </Box>
  );
}
