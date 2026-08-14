'use client';

import { Fab } from '@mui/material';
import { ListIcon } from 'lucide-react';
import React from 'react';

interface TocToggleButtonProps {
  label: string;
  onClick: () => void;
}

/**
 * Floating action button that opens the Table of Contents drawer on
 * viewports below the `lg` breakpoint, where the ToC is no longer shown
 * inline alongside the task content.
 */
const TocToggleButton: React.FC<TocToggleButtonProps> = ({
  label,
  onClick,
}) => {
  return (
    <Fab
      color="primary"
      aria-label={label}
      onClick={onClick}
      sx={{
        position: 'fixed',
        bottom: { xs: 16, sm: 24 },
        right: { xs: 16, sm: 24 },
        zIndex: (theme) => theme.zIndex.speedDial,
      }}
    >
      <ListIcon />
    </Fab>
  );
};

export default TocToggleButton;
