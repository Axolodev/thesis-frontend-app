'use client';

import React from 'react';

import Field, { FieldProps } from './Field';

const TextField: React.FC<FieldProps> = ({
  label,
  id,
  validationError,
  inputProps,
}) => {
  return (
    <Field
      label={label}
      id={id}
      validationError={validationError}
      inputProps={inputProps}
    />
  );
};

export default TextField;
