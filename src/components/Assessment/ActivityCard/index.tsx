'use client';

import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';

import { TitleTypography } from '@/components/Basic';

import CardLayout from '../../Shared/CardLayout';
import IndividualActivity, {
  IndividualActivityProps,
} from './IndividualActivity';

interface ActivityCardProps {
  individualActivities?: IndividualActivityProps[];
}

const placeholderIndividualActivities: IndividualActivityProps[] = [
  {
    title: 'Completed Planning & Logistics assessment',
    timeOfActivity: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    status: 'success',
  },
  {
    title: 'Updated Information Phase responses',
    timeOfActivity: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    status: 'primary',
  },
  {
    title: 'Started digital maturity assessment',
    timeOfActivity: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
    status: 'error',
  },
];

const ActivityCard: React.FC<ActivityCardProps> = ({
  individualActivities = placeholderIndividualActivities,
}) => {
  const t = useTranslations('assessment.activityCard');

  return (
    <CardLayout>
      <Box display="flex" flexDirection="column" gap={4}>
        <TitleTypography variant="title1" fontWeight="bold">
          {t('title')}
        </TitleTypography>
      </Box>

      <Box display="flex" flexDirection="column" gap={2}>
        {individualActivities?.map((activity, index) => (
          <IndividualActivity key={index} {...activity} />
        ))}
      </Box>
    </CardLayout>
  );
};

export default ActivityCard;
