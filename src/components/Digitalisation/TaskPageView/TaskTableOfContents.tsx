'use client';

import React from 'react';

import useTaskProgressStore from '@/store/useTaskProgressStore';
import type { TaskIndexEntry } from '@/types/digitalisation';

import type { LevelStatus } from '../LevelStatusPill';
import TableOfContents, { TaskListStatus } from '../TableOfContents';

interface TaskTableOfContentsProps {
  pathSlug: string;
  levelSlug: string;
  title: string;
  taskIndex: TaskIndexEntry[];
  currentSlug: string;
}

const LEVEL_TO_LIST_STATUS: Record<LevelStatus, TaskListStatus> = {
  completed: TaskListStatus.Completed,
  currentlyDoing: TaskListStatus.Incomplete,
  comingNext: TaskListStatus.Incomplete,
  unlocked: TaskListStatus.Incomplete,
  locked: TaskListStatus.Locked,
  summary: TaskListStatus.Summary,
  inDevelopment: TaskListStatus.InDevelopment,
};

const TaskTableOfContents: React.FC<TaskTableOfContentsProps> = ({
  pathSlug,
  levelSlug,
  title,
  taskIndex,
  currentSlug,
}) => {
  const completedMap = useTaskProgressStore((state) => state.completed);

  const tasks = taskIndex.map((entry) => {
    const isCompleted = Boolean(completedMap[entry.slug]);
    const status = isCompleted
      ? TaskListStatus.Completed
      : LEVEL_TO_LIST_STATUS[entry.status];

    return {
      title: entry.title,
      status,
      href: `/digitalisation/${pathSlug}/${levelSlug}/${entry.slug}`,
      current: entry.slug === currentSlug,
    };
  });

  return <TableOfContents title={title} tasks={tasks} />;
};

export default TaskTableOfContents;
