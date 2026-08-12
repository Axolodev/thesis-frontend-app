import { Box } from '@mui/material';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

interface TaskKeyTakeawaysProps {
  title: string;
  points: string[];
}

const TaskKeyTakeaways: React.FC<TaskKeyTakeawaysProps> = ({
  title,
  points,
}) => {
  return (
    <Box display="flex" flexDirection="column" gap={0.5}>
      <TitleTypography
        variant="title1"
        fontWeight="bold"
        color="greyscale.black"
      >
        {title}
      </TitleTypography>
      {points.map((point) => (
        <ContentTypography key={point} variant="body" color="greyscale.900">
          {point}
        </ContentTypography>
      ))}
    </Box>
  );
};

export default TaskKeyTakeaways;
