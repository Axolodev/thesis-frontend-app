'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import { Box, Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useMemo } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import * as yup from 'yup';

import PasswordField from '@/components/Input/PasswordField';

interface PasswordChangeFormInput {
  password: string;
  newPassword: string;
  confirmNewPassword: string;
}

interface PasswordChangeFormProps {
  onPasswordChange?: (data: PasswordChangeFormInput) => Promise<void>;
}

function makeValidationSchema(t_ui: ReturnType<typeof useTranslations>) {
  return yup
    .object({
      password: yup.string().required(t_ui('input.validation.required')),
      newPassword: yup
        .string()
        .min(8, t_ui('input.validation.passwordMinLength', { length: 8 }))
        .required(t_ui('input.validation.required')),
      confirmNewPassword: yup
        .string()
        .oneOf(
          [yup.ref('newPassword')],
          t_ui('input.validation.passwordsMustMatch'),
        )
        .required(t_ui('input.validation.required')),
    })
    .required();
}

const PasswordChangeForm: React.FC<PasswordChangeFormProps> = ({
  onPasswordChange,
}) => {
  const t_ui = useTranslations('ui');
  const t = useTranslations('settings.security.password');
  const validationSchema = useMemo(() => makeValidationSchema(t_ui), [t_ui]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordChangeFormInput>({
    resolver: yupResolver(validationSchema),
  });

  const onSubmit: SubmitHandler<PasswordChangeFormInput> = async (data) => {
    try {
      await onPasswordChange?.(data);
    } catch (exception) {
      // TODO: Implement proper error handling once API is ready
      console.error(exception);
    }
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      gap={2}
      component="form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Box
        display="grid"
        sx={{
          gridTemplateColumns: {
            xs: '1fr',
            md: '1fr 1fr',
          },
          gridTemplateAreas: {
            xs: `
              "currentPassword"
              "newPassword"
              "confirmNewPassword"
            `,
            md: `
              "currentPassword ."
              "newPassword confirmNewPassword"
            `,
          },
        }}
        gap={3}
      >
        <Box sx={{ gridArea: 'currentPassword' }}>
          <PasswordField
            id="current-password"
            label={t('currentPassword')}
            validationError={errors.password?.message}
            inputProps={{
              placeholder: t('currentPasswordPlaceholder'),
              ...register('password'),
            }}
          />
        </Box>

        <Box sx={{ gridArea: 'newPassword' }}>
          <PasswordField
            id="new-password"
            label={t('newPassword')}
            validationError={errors.newPassword?.message}
            inputProps={{
              placeholder: t('newPasswordPlaceholder'),
              ...register('newPassword'),
            }}
          />
        </Box>
        <Box sx={{ gridArea: 'confirmNewPassword' }}>
          <PasswordField
            id="confirm-new-password"
            label={t('confirmNewPassword')}
            validationError={errors.confirmNewPassword?.message}
            inputProps={{
              placeholder: t('confirmNewPasswordPlaceholder'),
              ...register('confirmNewPassword'),
            }}
          />
        </Box>
      </Box>
      <Box display="flex" justifyContent="flex-end" mt={2}>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="medium"
          sx={{
            textTransform: 'none',
            px: 2,
            py: 1.5,
          }}
        >
          {t('button')}
        </Button>
      </Box>
    </Box>
  );
};

export default PasswordChangeForm;
