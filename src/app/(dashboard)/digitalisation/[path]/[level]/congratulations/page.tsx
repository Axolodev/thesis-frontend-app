import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';

import {
  CongratulationsPageView,
  congratulationsMarkdownComponents,
} from '@/components/Digitalisation';
import {
  getLevelCongratulations,
  getPathTitle,
} from '@/lib/digitalisation/content';

interface DigitalisationCongratulationsPageProps {
  params: Promise<{ path: string; level: string }>;
}

export default async function DigitalisationCongratulationsPage({
  params,
}: DigitalisationCongratulationsPageProps) {
  const { path: pathSlug, level: levelSlug } = await params;

  const [level, pathTitle] = await Promise.all([
    getLevelCongratulations(pathSlug, levelSlug),
    getPathTitle(pathSlug),
  ]);

  if (!level || !pathTitle) {
    notFound();
  }

  const t = await getTranslations('digitalisation.pathDetail');
  const levelNumber = Number(levelSlug.replace(/\D/g, '')) || levelSlug;

  // Standard markdown only, rendered with `react-markdown` — NOT
  // `MDXRemote`/`mdxComponents`. This field is deliberately scoped to plain
  // markdown (see `public/admin/config.yml`), unlike `learning_outcomes`
  // elsewhere, which renders full MDX.
  const outcomesContent = level.congratulationsLearningOutcomes ? (
    <ReactMarkdown components={congratulationsMarkdownComponents}>
      {level.congratulationsLearningOutcomes}
    </ReactMarkdown>
  ) : undefined;

  return (
    <CongratulationsPageView
      title={t('congratulationsTitle')}
      subtitle={t('congratulationsSubtitle', {
        path: pathTitle,
        level: levelNumber,
      })}
      celebrationImageAriaLabel={t('congratulationsImageAlt')}
      youCanNowLabel={t('congratulationsYouCanNow')}
      outcomesContent={outcomesContent}
      backToPathLabel={t('congratulationsBackToPath', { path: pathTitle })}
      backToPathHref={`/digitalisation/${pathSlug}`}
    />
  );
}
