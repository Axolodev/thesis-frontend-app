import { Box, Skeleton } from '@mui/material';
import React from 'react';

const TableOfContentsSkeleton = () => (
  <Box
    bgcolor="white"
    border={1}
    borderColor="greyscale.100"
    borderRadius={1}
    p={2}
    display="flex"
    flexDirection="column"
    gap={3}
    width={265}
    flexShrink={0}
    sx={{ display: { xs: 'none', lg: 'flex' } }}
  >
    <Skeleton variant="text" width="60%" height={28} />
    <Box display="flex" flexDirection="column" gap={2}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Box key={index} display="flex" gap={1.5} alignItems="center">
          <Skeleton variant="circular" width={22} height={22} />
          <Skeleton variant="text" width="100%" height={21} />
        </Box>
      ))}
    </Box>
  </Box>
);

const Loading = () => {
  return (
    <Box
      component="main"
      display="flex"
      flexDirection="column"
      gap={2}
      px={{ xs: 3, md: 6 }}
      py={4}
    >
      <Skeleton variant="text" width={320} height={20} />

      <Box
        display="flex"
        gap={3}
        alignItems="flex-start"
        flexWrap={{ xs: 'wrap', lg: 'nowrap' }}
      >
        <Box
          display="flex"
          flexDirection="column"
          gap={4.5}
          flex={1}
          maxWidth={1104}
        >
          <Box display="flex" flexDirection="column" gap={2}>
            <Box display="flex" flexDirection="column" gap={1}>
              <Skeleton variant="text" width="60%" height={48} />
              <Box display="flex" alignItems="center" gap={1.5}>
                <Skeleton variant="rounded" width={110} height={26} />
                <Skeleton variant="text" width={140} height={20} />
              </Box>
            </Box>

            <Box
              bgcolor="white"
              borderRadius={1}
              p={3}
              display="flex"
              flexDirection="column"
              gap={2}
              width="100%"
            >
              <Skeleton variant="text" width="100%" height={20} />
              <Skeleton variant="text" width="90%" height={20} />
              <Skeleton variant="rounded" width="100%" height={260} />
              <Skeleton variant="text" width="80%" height={20} />
              <Skeleton variant="text" width="70%" height={20} />
            </Box>
          </Box>

          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            width="100%"
          >
            <Skeleton variant="rounded" width={130} height={36} />
            <Skeleton variant="rounded" width={170} height={36} />
            <Skeleton variant="rounded" width={110} height={36} />
          </Box>
        </Box>

        <TableOfContentsSkeleton />
      </Box>
    </Box>
  );
};

export default Loading;
