'use client';

import {
  FormControl,
  InputLabel,
  OutlinedInput,
  OutlinedInputProps,
  SxProps,
} from '@mui/material';
import React from 'react';

import { ContentTypography } from '../Basic';

export interface FieldProps {
  label: string;
  id: string;
  validationError?: string;
  layoutSx?: SxProps;
  inputType?: string;
  inputProps?: OutlinedInputProps;
}

const Field: React.FC<FieldProps> = ({
  label,
  id,
  layoutSx,
  validationError,
  inputProps,
  inputType = 'text',
}) => {
  return (
    <FormControl variant="outlined" fullWidth sx={layoutSx}>
      <InputLabel
        shrink
        htmlFor={id}
        sx={{
          position: 'relative',
          transform: 'none',
          marginBottom: 0.5,
          fontSize: '1rem',
          color: 'greyscale.800',
        }}
      >
        {label}
      </InputLabel>
      <OutlinedInput
        id={id}
        type={inputType}
        notched={false}
        aria-errormessage={validationError ? `${id}-error` : undefined}
        error={Boolean(validationError)}
        {...inputProps}
        aria-invalid={Boolean(validationError)}
      />
      <ContentTypography
        variant="body2"
        color="error"
        mt={0.5}
        id={`${id}-error`}
        role={validationError ? 'alert' : undefined}
      >
        {validationError}
      </ContentTypography>
    </FormControl>
  );
};

export default Field;
