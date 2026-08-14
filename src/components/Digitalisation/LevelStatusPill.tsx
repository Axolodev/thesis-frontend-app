import { Box } from '@mui/material';
import {
  Check,
  Clock,
  Construction,
  Lightbulb,
  LockKeyhole,
  LockKeyholeOpen,
  LucideIcon,
  Play,
} from 'lucide-react';
import React from 'react';

import { ContentTypography } from '@/components/Basic';

// The full set of statuses either a Level or a Task can be in. Levels use
// completed/currentlyDoing/comingNext/locked/inDevelopment/unlocked; tasks
// use completed/currentlyDoing/locked/unlocked/summary/inDevelopment — the
// union covers both, since this pill renders either entity's status.
export type LevelStatus =
  | 'completed'
  | 'currentlyDoing'
  | 'comingNext'
  | 'locked'
  | 'unlocked'
  | 'summary'
  | 'inDevelopment';

interface LevelStatusPillProps {
  status: LevelStatus;
  label: string;
}

const STATUS_CONFIG: Record<
  LevelStatus,
  {
    icon: LucideIcon;
    bgcolor: string;
    color: string;
    fontWeight: 'bold' | 'normal';
  }
> = {
  completed: {
    icon: Check,
    bgcolor: 'success.100',
    color: 'success.800',
    fontWeight: 'normal',
  },
  currentlyDoing: {
    icon: Play,
    bgcolor: 'primary.50',
    color: 'primary.700',
    fontWeight: 'bold',
  },
  comingNext: {
    icon: Clock,
    bgcolor: 'greyscale.100',
    color: 'greyscale.800',
    fontWeight: 'normal',
  },
  locked: {
    icon: LockKeyhole,
    bgcolor: 'greyscale.100',
    color: 'greyscale.800',
    fontWeight: 'normal',
  },
  unlocked: {
    icon: LockKeyholeOpen,
    bgcolor: 'greyscale.100',
    color: 'greyscale.800',
    fontWeight: 'normal',
  },
  summary: {
    icon: Lightbulb,
    bgcolor: 'greyscale.100',
    color: 'greyscale.800',
    fontWeight: 'normal',
  },
  inDevelopment: {
    icon: Construction,
    bgcolor: 'greyscale.100',
    color: 'greyscale.800',
    fontWeight: 'normal',
  },
};

const LevelStatusPill: React.FC<LevelStatusPillProps> = ({ status, label }) => {
  const { icon: Icon, bgcolor, color, fontWeight } = STATUS_CONFIG[status];

  return (
    <Box
      display="flex"
      alignItems="center"
      gap={1}
      bgcolor={bgcolor}
      color={color}
      px={1.5}
      py={0.5}
      borderRadius={6}
      width="fit-content"
      flexShrink={0}
    >
      <Icon size={14} strokeWidth={2} />
      <ContentTypography
        variant="caption"
        fontSize={14}
        fontWeight={fontWeight}
        color={color}
        lineHeight="14px"
      >
        {label}
      </ContentTypography>
    </Box>
  );
};

export default LevelStatusPill;
