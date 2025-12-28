'use client';

import { Play } from 'lucide-react';
import { useTranslations } from 'next-intl';

import ShortcutCard from './ShortcutCard';

const ContinueAssessmentCard = () => {
  const t = useTranslations('assessment.shortcutCard.continueAssessment');
  return (
    <ShortcutCard
      title={t('title')}
      subtitle={t('subtitle')}
      description={t('description')}
      Icon={Play}
      buttonText={t('buttonText')}
      href="#"
    />
  );
};

export default ContinueAssessmentCard;
