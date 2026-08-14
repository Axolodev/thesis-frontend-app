'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import { Alert, Box, Button, CircularProgress, Link } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import NextLink from 'next/link';
import { useMemo } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import * as yup from 'yup';

import { fetchClient } from '@/api/client';
import {
  AuthLayout,
  LeftPanelTitle,
  RoleSelector,
  SocialLoginButtons,
} from '@/components/Auth';
import { ContentTypography, TitleTypography } from '@/components/Basic';
import Field from '@/components/Input/Field';
import PasswordField from '@/components/Input/PasswordField';
import { LanguageSelector } from '@/components/Navigation';

type Role = 'consultant' | 'craftsman';

interface SignupFormInput {
  email: string;
  password: string;
  role: Role;
}

interface SignupRegistrationFormProps {
  onSuccess: (email: string) => void;
}

function makeValidationSchema(t_ui: ReturnType<typeof useTranslations>) {
  return yup.object({
    email: yup
      .string()
      .email(t_ui('input.validation.invalidEmail'))
      .required(t_ui('input.validation.required')),
    password: yup
      .string()
      .min(8, t_ui('input.validation.passwordMinLength', { length: 8 }))
      .required(t_ui('input.validation.required')),
    role: yup
      .string()
      .oneOf(['consultant', 'craftsman'])
      .required(t_ui('input.validation.required')),
  });
}

const SignupRegistrationForm = ({ onSuccess }: SignupRegistrationFormProps) => {
  const t = useTranslations('auth');
  const t_ui = useTranslations('ui');

  const validationSchema = useMemo(() => makeValidationSchema(t_ui), [t_ui]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<SignupFormInput>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      email: '',
      password: '',
      role: 'craftsman',
    },
  });

  const role = watch('role');

  const registerMutation = useMutation({
    mutationFn: async (credentials: SignupFormInput) => {
      const { data, error } = await fetchClient.POST('/auth/register', {
        body: {
          name: credentials.email.split('@')[0],
          email: credentials.email,
          password: credentials.password,
          role: credentials.role,
        },
      });

      if (error) {
        const errorMessage =
          (error as unknown as { message?: string })?.message ||
          t('errors.registrationFailed');
        throw new Error(errorMessage);
      }

      return data;
    },
    onSuccess: () => {
      const { email } = getValues();
      onSuccess(email);
    },
  });

  const onSubmit: SubmitHandler<SignupFormInput> = (data) => {
    registerMutation.mutate(data);
  };

  const isLoading = registerMutation.isPending;
  const errorMessage = registerMutation.error?.message;

  return (
    <AuthLayout>
      <AuthLayout.LeftPanel>
        <LeftPanelTitle lines={t('signup.leftPanelTitle').split('[br]')} />
      </AuthLayout.LeftPanel>

      <AuthLayout.RightPanel>
        <Box textAlign="center" width="100%">
          <TitleTypography
            variant="h4"
            fontWeight="bold"
            color="greyscale.black"
          >
            {t('signup.title')}
          </TitleTypography>
          <ContentTypography variant="title1" color="greyscale.600" mt={1}>
            {t('signup.subtitle')}
          </ContentTypography>
        </Box>

        <Box width="100%" mt={2}>
          <ContentTypography variant="title1" color="greyscale.800" mb={1}>
            {t('roleSelector.label')}
          </ContentTypography>
          <RoleSelector
            value={role}
            onChange={(newRole) => setValue('role', newRole)}
            disabled={isLoading}
          />
        </Box>

        {errorMessage && (
          <Alert severity="error" sx={{ width: '100%' }}>
            {errorMessage}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)} width="100%">
          <Field
            id="email"
            label={t('form.emailLabel')}
            validationError={errors.email?.message}
            inputProps={{
              type: 'email',
              placeholder: t('form.emailPlaceholder'),
              autoFocus: true,
              disabled: isLoading,
              ...register('email'),
            }}
            layoutSx={{ mb: 2 }}
          />

          <PasswordField
            id="password"
            label={t('form.passwordLabel')}
            validationError={errors.password?.message}
            inputProps={{
              placeholder: t('form.passwordPlaceholderCreate'),
              disabled: isLoading,
              ...register('password'),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            disabled={isLoading}
            sx={{
              mt: 3,
              height: 48,
              borderRadius: 1,
              textTransform: 'none',
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            {isLoading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              t('signup.submitButton')
            )}
          </Button>
        </Box>

        <LanguageSelector />

        <SocialLoginButtons disabled={isLoading} />

        <ContentTypography variant="body" color="greyscale.600">
          {t('signup.alreadyHaveAccount')}{' '}
          <Link
            component={NextLink}
            href="/login"
            underline="hover"
            sx={{ color: 'primary.400', fontWeight: 500 }}
          >
            {t('signup.signInLink')}
          </Link>
        </ContentTypography>
      </AuthLayout.RightPanel>
    </AuthLayout>
  );
};

export default SignupRegistrationForm;
