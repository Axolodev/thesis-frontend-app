import { Box } from '@mui/material';
import { DiamondIcon } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

import LevelStatusPill, { LevelStatus } from './LevelStatusPill';

interface TaskDetailRowProps {
  title: string;
  status: LevelStatus;
  statusLabel: string;
  durationLabel?: string;
  duration?: string;
  taskType?: string;
  href?: string;
}

const TaskDetailRow: React.FC<TaskDetailRowProps> = ({
  title,
  status,
  statusLabel,
  durationLabel,
  duration,
  taskType,
  href,
}) => {
  const row = (
    <Box
      display="flex"
      flexDirection="column"
      gap={2}
      width="100%"
      bgcolor="greyscale.50"
      borderRadius={1}
      px={3}
      py={2}
    >
      <TitleTypography
        variant="title2"
        fontWeight="bold"
        color="greyscale.black"
        sx={{ textDecoration: 'underline' }}
      >
        {title}
      </TitleTypography>
      <Box display="flex" alignItems="center" gap={1.5}>
        <LevelStatusPill status={status} label={statusLabel} />
        {duration && (
          <>
            <Box color="greyscale.700">
              <DiamondIcon size={8} strokeWidth={4} />
            </Box>
            <Box display="flex" alignItems="center" gap={0.5}>
              <ContentTypography variant="body" color="greyscale.700">
                {durationLabel}
              </ContentTypography>
              <ContentTypography variant="body" color="greyscale.700">
                {duration}
              </ContentTypography>
            </Box>
          </>
        )}
        {taskType && (
          <>
            <Box color="greyscale.700">
              <DiamondIcon size={8} strokeWidth={4} />
            </Box>
            <ContentTypography variant="body" color="greyscale.700">
              {taskType}
            </ContentTypography>
          </>
        )}
      </Box>
    </Box>
  );

  if (href) {
    return (
      <Link href={href} style={{ textDecoration: 'none', width: '100%' }}>
        {row}
      </Link>
    );
  }

  return row;
};

export default TaskDetailRow;
