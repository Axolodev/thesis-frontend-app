import { Box } from '@mui/material';
import { Goal, LockKeyhole, LucideIcon, MoveDown, Sprout } from 'lucide-react';
import React from 'react';

import { TitleTypography } from '@/components/Basic';

export type TierDividerVariant = 'startHere' | 'comingUp' | 'locked' | 'goal';

const VARIANT_CONFIG: Record<
  TierDividerVariant,
  { icon: LucideIcon; color: string }
> = {
  startHere: { icon: Sprout, color: 'success.900' },
  comingUp: { icon: MoveDown, color: 'primary.800' },
  locked: { icon: LockKeyhole, color: 'greyscale.700' },
  goal: { icon: Goal, color: 'success.900' },
};

interface TierDividerProps {
  variant: TierDividerVariant;
  label: string;
}

const TierDivider: React.FC<TierDividerProps> = ({ variant, label }) => {
  const { icon: Icon, color } = VARIANT_CONFIG[variant];

  return (
    <Box
      display="flex"
      gap={1}
      alignItems="center"
      justifyContent="center"
      width="100%"
      color={color}
    >
      <TitleTypography variant="title1" fontWeight="bold" color={color}>
        {label}
      </TitleTypography>
      <Icon size={24} strokeWidth={2} />
    </Box>
  );
};

export default TierDivider;
