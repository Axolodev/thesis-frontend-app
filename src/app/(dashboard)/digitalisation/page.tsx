import { Box } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import {
  CategoryList,
  CourseCard,
  DigitalisationBanner,
} from '@/components/Digitalisation';
import { getLandingCategories } from '@/lib/digitalisation/content';
import type { LandingCardStatus } from '@/types/digitalisation';

const cardPresentationByStatus: Record<
  LandingCardStatus,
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
  const categories = await getLandingCategories();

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
        {categories.map((category) => (
          <CategoryList key={category.title} title={category.title}>
            {category.cards.map((card) => {
              const presentation = cardPresentationByStatus[card.status];
              return (
                <CourseCard
                  key={card.slug}
                  icon={card.icon}
                  title={card.title}
                  description={card.description}
                  progress={card.progress}
                  progressLabel={t('progressLabel')}
                  status={card.status}
                  ctaLabel={t(presentation.ctaKey)}
                  captionLabel={t(presentation.captionKey)}
                  ctaHref={card.ctaHref}
                />
              );
            })}
          </CategoryList>
        ))}
      </Box>
    </Box>
  );
}
