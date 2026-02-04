import { Box } from '@mui/material';

import { TitleTypography } from '@/components/Basic';

interface TaskItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

const TaskItem: React.FC<TaskItemProps> = ({ icon, title, subtitle }) => (
  <Box
    display="flex"
    flexDirection="column"
    gap={0.5}
    bgcolor="primary.50"
    px={1.5}
    py={1.5}
    borderRadius={0.5}
  >
    <Box display="flex" alignItems="center" gap={1}>
      <Box color="primary.500" display="flex" alignItems="center">
        {icon}
      </Box>
      <TitleTypography variant="body" fontWeight="bold" color="greyscale.black">
        {title}
      </TitleTypography>
    </Box>
    <TitleTypography
      variant="caption"
      fontSize={12}
      color="greyscale.600"
      pl={3.5}
    >
      {subtitle}
    </TitleTypography>
  </Box>
);

export default TaskItem;
