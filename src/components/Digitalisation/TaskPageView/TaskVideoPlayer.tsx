import { Box } from '@mui/material';
import React from 'react';

interface TaskVideoPlayerProps {
  videoUrl: string;
}

const TaskVideoPlayer: React.FC<TaskVideoPlayerProps> = ({ videoUrl }) => {
  return (
    <Box
      component="video"
      controls
      src={videoUrl}
      width="100%"
      sx={{
        display: 'block',
        aspectRatio: '16 / 9',
        borderRadius: 1,
        bgcolor: 'greyscale.950',
      }}
    />
  );
};

export default TaskVideoPlayer;
