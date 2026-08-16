'use client';

import { Box, Button, Tooltip } from '@mui/material';
import { CircleArrowLeft, CircleArrowRight, Goal } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import useTaskProgressStore, {
  useAreAllTasksComplete,
  useIsTaskComplete,
} from '@/store/useTaskProgressStore';
import type { TaskIndexEntry } from '@/types/digitalisation';

import MarkAsCompleteButton from '../MarkAsCompleteButton';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

interface TaskNavigationButtonsProps {
  pathSlug: string;
  levelSlug: string;
  currentSlug: string;
  taskIndex: TaskIndexEntry[];
  previousTaskLabel: string;
  nextTaskLabel: string;
  goToSummaryLabel: string;
  finishLevelLabel: string;
  finishLevelDisabledTooltipLabel: string;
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
  pathSlug,
  levelSlug,
  currentSlug,
  taskIndex,
  previousTaskLabel,
  nextTaskLabel,
  goToSummaryLabel,
  finishLevelLabel,
  finishLevelDisabledTooltipLabel,
  markAsCompleteLabel,
  markedAsCompleteLabel,
  markingAsCompleteLabel,
  removeCompletedLabel,
  removingCompleteLabel,
}) => {
  const completed = useIsTaskComplete(currentSlug);
  const markComplete = useTaskProgressStore((state) => state.markComplete);
  const markIncomplete = useTaskProgressStore((state) => state.markIncomplete);
  const allTasksComplete = useAreAllTasksComplete(
    taskIndex.map((task) => task.slug),
  );

  const currentPos = taskIndex.findIndex((task) => task.slug === currentSlug);
  const previousTask = currentPos > 0 ? taskIndex[currentPos - 1] : undefined;
  const nextTask =
    currentPos >= 0 && currentPos < taskIndex.length - 1
      ? taskIndex[currentPos + 1]
      : undefined;
  // Only the level's last task offers a way onward from here — everywhere
  // else falls back to "next task" navigation.
  const isLastTask = !nextTask;

  const levelHref = `/digitalisation/${pathSlug}/${levelSlug}`;
  const nextHref = nextTask ? `${levelHref}/${nextTask.slug}` : undefined;
  const nextLabel =
    nextTask?.slug === 'summary' ? goToSummaryLabel : nextTaskLabel;
  const finishLevelHref = `${levelHref}/congratulations`;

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
        href={previousTask ? `${levelHref}/${previousTask.slug}` : undefined}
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

      {isLastTask ? (
        <Tooltip
          title={allTasksComplete ? '' : finishLevelDisabledTooltipLabel}
        >
          <span>
            <Button
              disabled={!allTasksComplete}
              component={allTasksComplete ? Link : 'button'}
              href={allTasksComplete ? finishLevelHref : undefined}
              endIcon={<Goal size={16} />}
              sx={buttonSx}
            >
              {finishLevelLabel}
            </Button>
          </span>
        </Tooltip>
      ) : (
        <Button
          component={Link}
          href={nextHref}
          endIcon={<CircleArrowRight size={16} />}
          sx={buttonSx}
        >
          {nextLabel}
        </Button>
      )}
    </Box>
  );
};

export default TaskNavigationButtons;
