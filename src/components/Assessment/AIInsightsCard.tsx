'use client';

import { SparkleIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import ShortcutCard from './ShortcutCard';

const AIInsightsCard = () => {
  const t = useTranslations('assessment.shortcutCard.aiInsights');

  return (
    <ShortcutCard
      title={t('title')}
      subtitle={t('subtitle')}
      description={t('description')}
      Icon={SparkleIcon}
      buttonText={t('buttonText')}
      href="#"
    />
  );
};

export default AIInsightsCard;
