import { Box } from '@mui/material';
import { Check, PencilLine, Star } from 'lucide-react';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import useGetRelativeTimestamp from '@/lib/useGetRelativeTimestamp';

type ActivityType = 'success' | 'error' | 'primary';

export interface IndividualActivityProps {
  title: string;
  timeOfActivity: Date;
  status: ActivityType;
}

const iconColorsMap: Record<
  ActivityType,
  { background: string; foreground: string; Icon: React.FC }
> = {
  success: {
    background: 'success.100',
    foreground: 'success.500',
    Icon: () => <Check strokeWidth={2} />,
  },
  error: {
    background: 'error.100',
    foreground: 'error.500',
    Icon: () => <Star fill="currentColor" strokeWidth={1} />,
  },
  primary: {
    background: 'primary.50',
    foreground: 'primary.500',
    Icon: () => <PencilLine strokeWidth={1.5} />,
  },
};

const IndividualActivity: React.FC<IndividualActivityProps> = ({
  status,
  title,
  timeOfActivity,
}) => {
  const getRelativeTimestamp = useGetRelativeTimestamp();
  const timeOfActivityString = getRelativeTimestamp(timeOfActivity);
  const Icon = iconColorsMap[status].Icon;

  return (
    <Box
      borderRadius={1}
      bgcolor={'greyscale.50'}
      display="flex"
      alignItems="center"
      gap={2}
      padding={2}
    >
      <Box
        width={40}
        height={40}
        borderRadius="50%"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bgcolor={iconColorsMap[status].background}
        color={iconColorsMap[status].foreground}
      >
        <Icon />
      </Box>
      <Box display="flex" flexDirection="column" gap={0.5}>
        <TitleTypography variant="title2" fontWeight={'bold'}>
          {title}
        </TitleTypography>
        <ContentTypography variant="body" color="greyscale.700">
          {timeOfActivityString}
        </ContentTypography>
      </Box>
    </Box>
  );
};

export default IndividualActivity;
