import { Box, Card } from '@mui/material';
import React from 'react';

/**
 * A component that provides a card layout with consistent styling. Used all
 * over the app to wrap content.
 */
const CardLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <Card
      variant="outlined"
      sx={{
        boxShadow:
          '0 0 1px 0 rgba(23, 23, 23, 0.02), 0 4px 12px 0 rgba(23, 23, 23, 0.02)',
        borderColor: 'greyscale.100',
      }}
    >
      <Box p={{ xs: 3, sm: 4 }} gap={3} display="flex" flexDirection="column">
        {children}
      </Box>
    </Card>
  );
};

export default CardLayout;
