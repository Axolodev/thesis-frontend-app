import { Box } from '@mui/material';
import {
  Check,
  Circle,
  Construction,
  Lightbulb,
  LockKeyhole,
  LockKeyholeOpen,
  LucideIcon,
  Play,
} from 'lucide-react';
import React from 'react';

import { ContentTypography } from '@/components/Basic';

export type LevelStatus =
  | 'completed'
  | 'currentlyDoing'
  | 'locked'
  | 'unlocked'
  | 'summary'
  | 'inDevelopment'
  | 'incomplete';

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
  incomplete: {
    icon: Circle,
    bgcolor: 'greyscale.100',
    color: 'greyscale.700',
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
