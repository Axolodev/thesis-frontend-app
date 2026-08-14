import { Box } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import {
  CategoryList,
  CourseCard,
  DigitalisationBanner,
} from '@/components/Digitalisation';
import { getPhases } from '@/lib/digitalisation/content';
import type { PathStatus } from '@/types/digitalisation';

const cardPresentationByStatus: Record<
  PathStatus,
  { captionKey: string; ctaKey: string }
> = {
  inProgress: {
    captionKey: 'captions.resumeTasks',
    ctaKey: 'cta.improveArea',
  },
  notStarted: {
    captionKey: 'captions.startDigitalisingArea',
    ctaKey: 'cta.startDigitalising',
  },
  completed: {
    captionKey: 'captions.completed',
    ctaKey: 'cta.reviewArea',
  },
};

export default async function DigitalisationPage() {
  const t = await getTranslations('digitalisation');
  const phases = await getPhases();

  return (
    <Box component="main" display="flex" flexDirection="column">
      <DigitalisationBanner title={t('title')} description={t('description')} />

      <Box
        display="flex"
        flexDirection="column"
        maxWidth={1200}
        gap={4}
        p={{ xs: 3, md: 6 }}
      >
        {phases.map((phase) => (
          <CategoryList key={phase.title} title={phase.title}>
            {phase.paths.map((path) => {
              const presentation = cardPresentationByStatus[path.status];
              return (
                <CourseCard
                  key={path.slug}
                  icon={path.icon}
                  title={path.title}
                  description={path.description}
                  progress={path.progress}
                  progressLabel={t('progressLabel')}
                  status={path.status}
                  ctaLabel={t(presentation.ctaKey)}
                  captionLabel={t(presentation.captionKey)}
                  ctaHref={path.ctaHref}
                />
              );
            })}
          </CategoryList>
        ))}
      </Box>
    </Box>
  );
}
