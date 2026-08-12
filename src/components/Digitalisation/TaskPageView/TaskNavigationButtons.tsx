'use client';

import { Box, Button } from '@mui/material';
import { CircleArrowLeft, CircleArrowRight } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import useTaskProgressStore, {
  useIsTaskComplete,
} from '@/store/useTaskProgressStore';
import type { TaskIndexEntry } from '@/types/digitalisation';

import MarkAsCompleteButton from '../MarkAsCompleteButton';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

interface TaskNavigationButtonsProps {
  currentSlug: string;
  taskIndex: TaskIndexEntry[];
  previousTaskLabel: string;
  nextTaskLabel: string;
  goToSummaryLabel: string;
  goToMainLevelPageLabel: string;
  markAsCompleteLabel: string;
  markedAsCompleteLabel: string;
  markingAsCompleteLabel: string;
  removeCompletedLabel: string;
  removingCompleteLabel: string;
}

const buttonSx = {
  px: 2,
  py: 1,
  borderRadius: 0.5,
  border: 1,
  borderColor: 'primary.500',
  color: 'primary.500',
  fontFamily: 'Inter, sans-serif',
  fontWeight: 'bold',
  fontSize: 14,
  textTransform: 'none',
  '&:hover': { bgcolor: 'primary.50' },
} as const;

const TaskNavigationButtons: React.FC<TaskNavigationButtonsProps> = ({
  currentSlug,
  taskIndex,
  previousTaskLabel,
  nextTaskLabel,
  goToSummaryLabel,
  goToMainLevelPageLabel,
  markAsCompleteLabel,
  markedAsCompleteLabel,
  markingAsCompleteLabel,
  removeCompletedLabel,
  removingCompleteLabel,
}) => {
  const completed = useIsTaskComplete(currentSlug);
  const markComplete = useTaskProgressStore((state) => state.markComplete);
  const markIncomplete = useTaskProgressStore((state) => state.markIncomplete);

  const linkableTasks = taskIndex.filter(
    (task): task is TaskIndexEntry & { slug: string } => task.slug !== null,
  );
  const currentPos = linkableTasks.findIndex(
    (task) => task.slug === currentSlug,
  );
  const previousTask =
    currentPos > 0 ? linkableTasks[currentPos - 1] : undefined;
  const nextTask =
    currentPos >= 0 && currentPos < linkableTasks.length - 1
      ? linkableTasks[currentPos + 1]
      : undefined;

  const nextHref = nextTask
    ? `/digitalisation/path/level/${nextTask.slug}`
    : '/digitalisation/path/level';
  const nextLabel = nextTask
    ? nextTask.slug === 'summary'
      ? goToSummaryLabel
      : nextTaskLabel
    : goToMainLevelPageLabel;

  const handleMarkComplete = async () => {
    await wait(400);
    markComplete(currentSlug);
  };

  const handleMarkIncomplete = async () => {
    await wait(400);
    markIncomplete(currentSlug);
  };

  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      width="100%"
    >
      <Button
        disabled={!previousTask}
        startIcon={<CircleArrowLeft size={16} />}
        component={previousTask ? Link : 'button'}
        href={
          previousTask
            ? `/digitalisation/path/level/${previousTask.slug}`
            : undefined
        }
        sx={{
          ...buttonSx,
          visibility: previousTask ? 'visible' : 'hidden',
        }}
      >
        {previousTaskLabel}
      </Button>

      <MarkAsCompleteButton
        completed={completed}
        onMarkComplete={handleMarkComplete}
        onMarkIncomplete={handleMarkIncomplete}
        markAsCompleteLabel={markAsCompleteLabel}
        markedAsCompleteLabel={markedAsCompleteLabel}
        markingAsCompleteLabel={markingAsCompleteLabel}
        removeCompletedLabel={removeCompletedLabel}
        removingCompleteLabel={removingCompleteLabel}
      />

      <Button
        component={Link}
        href={nextHref}
        endIcon={<CircleArrowRight size={16} />}
        sx={buttonSx}
      >
        {nextLabel}
      </Button>
    </Box>
  );
};

export default TaskNavigationButtons;
