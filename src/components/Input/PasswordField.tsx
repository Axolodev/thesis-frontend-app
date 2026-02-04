'use client';

import { IconButton, InputAdornment } from '@mui/material';
import { EyeClosedIcon, EyeIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { useCallback } from 'react';

import Field, { FieldProps } from './Field';

const PasswordField: React.FC<FieldProps> = ({
  label,
  id,
  validationError,
  inputProps,
}) => {
  const [showPassword, setShowPassword] = React.useState(false);
  const t = useTranslations('ui.input.passwordField');

  const handleClickShowPassword = useCallback(
    () => setShowPassword((show) => !show),
    [setShowPassword],
  );

  const handleMouseDownPassword = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
    },
    [],
  );

  const handleMouseUpPassword = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
    },
    [],
  );

  return (
    <Field
      label={label}
      id={id}
      validationError={validationError}
      inputProps={{
        type: showPassword ? 'text' : 'password',
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              aria-label={showPassword ? t('hidePassword') : t('showPassword')}
              onClick={handleClickShowPassword}
              onMouseDown={handleMouseDownPassword}
              onMouseUp={handleMouseUpPassword}
              edge="end"
            >
              {showPassword ? <EyeClosedIcon /> : <EyeIcon />}
            </IconButton>
          </InputAdornment>
        ),
        ...inputProps,
      }}
    />
  );
};

export default PasswordField;
