'use client';

import { Box } from '@mui/material';
import { CalendarCheckIcon, StarIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React from 'react';

import { TitleTypography } from '@/components/Basic';
import CardLayout from '@/components/Shared/CardLayout';

import TaskItem from './TaskItem';

const UpcomingTasksCard: React.FC = () => {
  const t = useTranslations('dashboard.upcomingTasks');

  const tasks = [
    {
      icon: <CalendarCheckIcon size={20} />,
      title: t('tasks.completePlanning.title'),
      subtitle: t('tasks.completePlanning.subtitle'),
    },
    {
      icon: <StarIcon size={20} />,
      title: t('tasks.levelUp.title'),
      subtitle: t('tasks.levelUp.subtitle'),
    },
  ];

  return (
    <CardLayout>
      <TitleTypography
        variant="h6"
        fontWeight="bold"
        color="greyscale.black"
        mb={2.5}
      >
        {t('title')}
      </TitleTypography>

      <Box display="flex" flexDirection="column" gap={1}>
        {tasks.map((task) => (
          <TaskItem
            key={task.title}
            icon={task.icon}
            title={task.title}
            subtitle={task.subtitle}
          />
        ))}
      </Box>
    </CardLayout>
  );
};

export default UpcomingTasksCard;
