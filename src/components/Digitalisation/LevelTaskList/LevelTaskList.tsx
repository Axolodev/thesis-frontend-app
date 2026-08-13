'use client';

import { useTranslations } from 'next-intl';
import React from 'react';

import useTaskProgressStore from '@/store/useTaskProgressStore';
import type { TaskIndexEntry } from '@/types/digitalisation';

import TaskDetailRow from '../TaskDetailRow';
import TierSection from '../TierSection';

interface LevelTaskListProps {
  pathSlug: string;
  levelSlug: string;
  tasks: TaskIndexEntry[];
}

const LevelTaskList: React.FC<LevelTaskListProps> = ({
  pathSlug,
  levelSlug,
  tasks,
}) => {
  const t = useTranslations('digitalisation.pathDetail');
  const completed = useTaskProgressStore((state) => state.completed);

  return (
    <TierSection title={t('tableOfTasks')}>
      {tasks.map((task) => {
        const isCompleted = task.slug ? Boolean(completed[task.slug]) : false;
        const status = isCompleted ? 'completed' : task.status;

        return (
          <TaskDetailRow
            key={task.title}
            href={
              task.slug
                ? `/digitalisation/${pathSlug}/${levelSlug}/${task.slug}`
                : undefined
            }
            title={task.title}
            status={status}
            statusLabel={t(`status.${status}`)}
            durationLabel={task.duration ? t('durationLabel') : undefined}
            duration={task.duration}
            taskType={
              task.taskType ? t(`taskTypes.${task.taskType}`) : undefined
            }
          />
        );
      })}
    </TierSection>
  );
};

export default LevelTaskList;
