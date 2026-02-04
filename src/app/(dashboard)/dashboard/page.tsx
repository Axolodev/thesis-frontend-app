'use client';

import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import {
  CurrentLevelCard,
  ImpactCard,
  KeyInsightCard,
  ProgressRadarCard,
  QuickActionsCard,
  StatusBadge,
  UpcomingTasksCard,
} from '@/components/Dashboard';

export default function DashboardPage() {
  const t = useTranslations('dashboard');

  return (
    <Box
      component="main"
      px={{ xs: 3, md: 6 }}
      py={4}
      maxWidth={1200}
      display="flex"
      flexDirection="column"
      gap={2.5}
    >
      <TitleTypography variant="h3" fontWeight="bold" color="greyscale.black">
        {t('title')}
      </TitleTypography>
      <Box
        display="grid"
        sx={{
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          rowGap: 6,
          columnGap: 4,
          gridTemplateAreas: {
            xs: `
            "statusBadge"
            "currentLevel"
            "progressRadar"
            "keyInsights1"
            "keyInsights2"
            "performance"
            "quickActions"
            "upcomingTasks"
          `,
            md: `
            "statusBadge progressRadar"
            "currentLevel progressRadar"
            "keyInsights1 keyInsights2"
            "performance ."
            "quickActions upcomingTasks"
          `,
          },
        }}
      >
        <Box gridArea="statusBadge">
          <StatusBadge level={t('currentLevel.currentLevelName')} stars={2} />
        </Box>

        <Box gridArea="currentLevel">
          <CurrentLevelCard currentLevel="beginner" />
        </Box>

        <Box gridArea="progressRadar">
          <ProgressRadarCard />
        </Box>

        <Box gridArea="keyInsights1">
          <KeyInsightCard
            title={t('keyInsights.billing.title')}
            description={
              <>
                {t.rich('keyInsights.billing.description', {
                  bold: (chunks) => (
                    <ContentTypography
                      component="span"
                      fontWeight="bold"
                      color="greyscale.800"
                    >
                      {chunks}
                    </ContentTypography>
                  ),
                })}
              </>
            }
            primaryAction={{
              label: t('keyInsights.billing.primaryAction'),
              href: '/assessment?phase=billing',
            }}
            secondaryAction={{
              label: t('keyInsights.viewDetails'),
              href: '/assessment?phase=billing',
            }}
          />
        </Box>

        <Box gridArea="keyInsights2">
          <KeyInsightCard
            title={t('keyInsights.aftercare.title')}
            description={
              <>
                {t.rich('keyInsights.aftercare.description', {
                  bold: (chunks) => (
                    <ContentTypography
                      component="span"
                      fontWeight="bold"
                      color="greyscale.800"
                    >
                      {chunks}
                    </ContentTypography>
                  ),
                })}
              </>
            }
            primaryAction={{
              label: t('keyInsights.aftercare.primaryAction'),
              href: '/assessment?phase=aftercare',
            }}
            secondaryAction={{
              label: t('keyInsights.viewDetails'),
              href: '/assessment?phase=aftercare',
            }}
          />
        </Box>

        <Box gridArea="performance">
          <TitleTypography
            variant="h4"
            fontWeight="bold"
            color="greyscale.black"
          >
            {t('performanceTitle')}
          </TitleTypography>
          <ImpactCard />
        </Box>

        <Box gridArea="quickActions">
          <QuickActionsCard />
        </Box>

        <Box gridArea="upcomingTasks">
          <UpcomingTasksCard />
        </Box>
      </Box>
    </Box>
  );
}
