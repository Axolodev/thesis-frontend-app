import { Box } from '@mui/material';
import React from 'react';

import { TitleTypography } from '@/components/Basic';

interface CategoryListProps {
  title: string;
  children: React.ReactNode;
}

const CategoryList: React.FC<CategoryListProps> = ({ title, children }) => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      gap={2}
      width="100%"
      sx={{
        filter:
          'drop-shadow(0 0 0.5px rgba(23, 23, 23, 0.02)) drop-shadow(0 4px 6px rgba(23, 23, 23, 0.02))',
      }}
    >
      <TitleTypography variant="h5" fontWeight="bold" color="greyscale.black">
        {title}
      </TitleTypography>
      <Box
        display="flex"
        flexWrap="wrap"
        gap={3}
        width="100%"
        alignItems={'start'}
      >
        {children}
      </Box>
    </Box>
  );
};

export default CategoryList;
