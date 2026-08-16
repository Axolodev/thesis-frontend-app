'use client';

import { Box } from '@mui/material';
import { useSuspenseQuery } from '@tanstack/react-query';
import { DiamondIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import { taskQueryOptions } from '@/lib/digitalisation/queries';
import { useIsTaskComplete } from '@/store/useTaskProgressStore';
import type { TaskIndexEntry } from '@/types/digitalisation';

import LevelStatusPill, { LevelStatus } from '../LevelStatusPill';
import PathBreadcrumb from '../PathBreadcrumb';
import TaskNavigationButtons from './TaskNavigationButtons';
import TaskTableOfContents from './TaskTableOfContents';

interface TaskPageViewProps {
  pathSlug: string;
  levelSlug: string;
  pathTitle: string;
  slug: string;
  taskIndex: TaskIndexEntry[];
  descriptionContent?: React.ReactNode;
  bodyContent?: React.ReactNode;
}

const TaskPageView: React.FC<TaskPageViewProps> = ({
  pathSlug,
  levelSlug,
  pathTitle,
  slug,
  taskIndex,
  descriptionContent,
  bodyContent,
}) => {
  const { data } = useSuspenseQuery(taskQueryOptions(pathSlug, slug));
  const t = useTranslations('digitalisation.pathDetail');
  const completed = useIsTaskComplete(slug);

  if (!data) {
    return null;
  }

  const effectiveStatus: LevelStatus = completed ? 'completed' : data.status;
  const levelNumber = Number(levelSlug.replace(/\D/g, '')) || levelSlug;

  return (
    <Box
      component="main"
      display="flex"
      flexDirection="column"
      gap={2}
      px={{ xs: 3, md: 6 }}
      py={4}
    >
      <PathBreadcrumb
        items={[
          { label: t('breadcrumbRoot'), href: '/digitalisation' },
          { label: pathTitle, href: `/digitalisation/${pathSlug}` },
          {
            label: t('levelLabel', { level: levelNumber }),
            href: `/digitalisation/${pathSlug}/${levelSlug}`,
          },
          { label: data.title },
        ]}
      />

      <Box
        display="flex"
        gap={3}
        alignItems="flex-start"
        flexWrap={{ xs: 'wrap', lg: 'nowrap' }}
      >
        <Box
          display="flex"
          flexDirection="column"
          gap={4.5}
          flex={1}
          maxWidth={1104}
        >
          <Box display="flex" flexDirection="column" gap={2}>
            <Box display="flex" flexDirection="column" gap={1}>
              <TitleTypography
                variant="h4"
                fontWeight="bold"
                color="greyscale.black"
              >
                {data.title}
              </TitleTypography>
              <Box display="flex" alignItems="center" gap={1.5}>
                <LevelStatusPill
                  status={effectiveStatus}
                  label={t(`status.${effectiveStatus}`)}
                />
                {data.duration && (
                  <>
                    <DiamondIcon size={8} strokeWidth={4} />
                    <Box display="flex" alignItems="center" gap={0.5}>
                      <ContentTypography variant="body" color="greyscale.700">
                        {t('durationLabel')}
                      </ContentTypography>
                      <ContentTypography variant="body" color="greyscale.700">
                        {data.duration}
                      </ContentTypography>
                    </Box>
                  </>
                )}
              </Box>
              {descriptionContent && (
                <Box color="greyscale.700" fontSize={18}>
                  {descriptionContent}
                </Box>
              )}
            </Box>

            <Box
              bgcolor="white"
              borderRadius={1}
              p={3}
              display="flex"
              flexDirection="column"
              gap={2.5}
              width="100%"
              boxShadow="0 0 0.5px 0 rgba(23, 23, 23, 0.02), 0 4px 6px 0 rgba(23, 23, 23, 0.02)"
            >
              {bodyContent}
            </Box>
          </Box>

          <TaskNavigationButtons
            pathSlug={pathSlug}
            levelSlug={levelSlug}
            currentSlug={slug}
            taskIndex={taskIndex}
            previousTaskLabel={t('previousTask')}
            nextTaskLabel={t('nextTask')}
            goToSummaryLabel={t('goToSummary')}
            finishLevelLabel={t('finishLevel')}
            finishLevelDisabledTooltipLabel={t('finishLevelDisabledTooltip')}
            markAsCompleteLabel={t('markAsCompleted')}
            markedAsCompleteLabel={t('markedAsComplete')}
            markingAsCompleteLabel={t('markingAsComplete')}
            removeCompletedLabel={t('removeCompleted')}
            removingCompleteLabel={t('removingComplete')}
          />
        </Box>

        <TaskTableOfContents
          pathSlug={pathSlug}
          levelSlug={levelSlug}
          title={t('tableOfTasks')}
          taskIndex={taskIndex}
          currentSlug={slug}
        />
      </Box>
    </Box>
  );
};

export default TaskPageView;
