'use client';

import { Box, Drawer, IconButton } from '@mui/material';
import { XIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { useCallback, useState } from 'react';

import useTaskProgressStore from '@/store/useTaskProgressStore';
import type { TaskIndexEntry } from '@/types/digitalisation';

import type { LevelStatus } from '../LevelStatusPill';
import TableOfContents, { TaskListStatus } from '../TableOfContents';
import TocToggleButton from './TocToggleButton';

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
  const t = useTranslations('ui.navigation');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleOpen = useCallback(() => setMobileOpen(true), []);
  const handleClose = useCallback(() => setMobileOpen(false), []);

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

  return (
    <>
      {/* Desktop: shown inline, alongside the task content */}
      <Box display={{ xs: 'none', lg: 'block' }}>
        <TableOfContents title={title} tasks={tasks} />
      </Box>

      {/* Below the lg breakpoint: collapsed behind a toggle button, opening
          as a drawer that floats over the content from the right instead
          of pushing/stacking below it. */}
      <Box display={{ xs: 'block', lg: 'none' }}>
        <TocToggleButton label={title} onClick={handleOpen} />
      </Box>
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleClose}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: 'block', lg: 'none' } }}
      >
        <Box
          role="presentation"
          p={2}
          maxWidth="100vw"
          height="100%"
          display="flex"
          flexDirection="column"
          gap={1}
          sx={{ overflowY: 'auto' }}
        >
          <Box display="flex" justifyContent="flex-end">
            <IconButton aria-label={t('closeMenu')} onClick={handleClose}>
              <XIcon size={20} />
            </IconButton>
          </Box>
          <TableOfContents title={title} tasks={tasks} />
        </Box>
      </Drawer>
    </>
  );
};

export default TaskTableOfContents;
