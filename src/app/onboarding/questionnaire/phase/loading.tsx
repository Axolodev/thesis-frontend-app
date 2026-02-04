import { Box, Skeleton, Snackbar } from '@mui/material';

import {
  ProgressBarSkeleton,
  SelectionQuestionSkeleton,
} from '@/components/Onboarding';

const Loading = () => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      width="100%"
      maxWidth={742}
      mx={'auto'}
      py={6}
      px={2}
      gap={4.5}
    >
      <Box mx={'auto'} width="100%" maxWidth={540}>
        <ProgressBarSkeleton />
      </Box>
      <Box
        height={'1px'}
        maxWidth="626px"
        width="100%"
        bgcolor={'greyscale.200'}
      />

      <Box display="flex" flexDirection="column" gap={3} width="100%">
        <SelectionQuestionSkeleton />
        <SelectionQuestionSkeleton />
      </Box>

      <Box width="100%">
        <Skeleton variant="text" height={46 + 19} width="100%" />
      </Box>

      <Snackbar
        open
        message="We're actually not loading anything!"
        // TODO: Remove this snackbar
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      />
    </Box>
  );
};

export default Loading;
