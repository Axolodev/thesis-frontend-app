'use client';

import { Button, CircularProgress } from '@mui/material';
import { Check, X } from 'lucide-react';
import React, { useState } from 'react';

interface MarkAsCompleteButtonProps {
  completed: boolean;
  onMarkComplete: () => Promise<void>;
  onMarkIncomplete: () => Promise<void>;
  markAsCompleteLabel: string;
  markedAsCompleteLabel: string;
  markingAsCompleteLabel: string;
  removeCompletedLabel: string;
  removingCompleteLabel: string;
}

const MarkAsCompleteButton: React.FC<MarkAsCompleteButtonProps> = ({
  completed,
  onMarkComplete,
  onMarkIncomplete,
  markAsCompleteLabel,
  markedAsCompleteLabel,
  markingAsCompleteLabel,
  removeCompletedLabel,
  removingCompleteLabel,
}) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = async () => {
    setIsTransitioning(true);
    try {
      if (completed) {
        await onMarkIncomplete();
      } else {
        await onMarkComplete();
      }
    } finally {
      setIsTransitioning(false);
    }
  };

  const isRemoveHovered = completed && isHovered && !isTransitioning;

  let label = markAsCompleteLabel;
  let icon: React.ReactNode = <Check size={16} />;
  let borderColor = 'primary.500';
  let bgcolor = 'transparent';
  let color = 'primary.500';
  let hoverBgcolor = 'primary.50';

  if (isTransitioning) {
    label = completed ? removingCompleteLabel : markingAsCompleteLabel;
    icon = <CircularProgress size={16} color="inherit" />;
    borderColor = 'greyscale.700';
    bgcolor = 'greyscale.100';
    color = 'greyscale.700';
    hoverBgcolor = 'greyscale.100';
  } else if (isRemoveHovered) {
    label = removeCompletedLabel;
    icon = <X size={16} />;
    borderColor = 'error.900';
    bgcolor = 'error.50';
    color = 'error.900';
    hoverBgcolor = 'error.50';
  } else if (completed) {
    label = markedAsCompleteLabel;
    icon = <Check size={16} />;
    borderColor = 'success.900';
    bgcolor = 'success.400';
    color = 'success.900';
    hoverBgcolor = 'success.400';
  }

  return (
    <Button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      disabled={isTransitioning}
      startIcon={icon}
      sx={{
        px: 2,
        py: 1,
        fontFamily: 'Inter, sans-serif',
        fontWeight: 'bold',
        fontSize: 14,
        textTransform: 'none',
        borderRadius: 0.5,
        border: 1,
        borderColor,
        bgcolor,
        color,
        '&:hover': {
          bgcolor: hoverBgcolor,
          borderColor,
        },
        '&.Mui-disabled': {
          borderColor,
          bgcolor,
          color,
          opacity: 1,
        },
      }}
    >
      {label}
    </Button>
  );
};

export default MarkAsCompleteButton;
