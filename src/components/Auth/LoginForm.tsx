'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import { Alert, Box, Button, CircularProgress, Link } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { signIn } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import NextLink from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import * as yup from 'yup';

import {
  AuthLayout,
  LeftPanelTitle,
  SocialLoginButtons,
} from '@/components/Auth';
import { ContentTypography, TitleTypography } from '@/components/Basic';
import Field from '@/components/Input/Field';
import PasswordField from '@/components/Input/PasswordField';
import { LanguageSelector } from '@/components/Navigation';

interface LoginFormInput {
  email: string;
  password: string;
}

interface LoginFormProps {
  redirectPath: string;
}

function makeValidationSchema(t_ui: ReturnType<typeof useTranslations>) {
  return yup.object({
    email: yup
      .string()
      .email(t_ui('input.validation.invalidEmail'))
      .required(t_ui('input.validation.required')),
    password: yup.string().required(t_ui('input.validation.required')),
  });
}

const LoginForm = ({ redirectPath }: LoginFormProps) => {
  const router = useRouter();
  const t = useTranslations('auth');
  const t_ui = useTranslations('ui');
  const t_error = useTranslations('errors');

  const validationSchema = useMemo(() => makeValidationSchema(t_ui), [t_ui]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInput>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginFormInput) => {
      const result = await signIn('credentials', {
        email: credentials.email,
        password: credentials.password,
        redirect: false,
      });

      if (result?.error) {
        throw new Error(
          t_error.has(result.error)
            ? t_error(result.error)
            : t_error('UNEXPECTED_ERROR'),
        );
      }

      if (!result?.ok) {
        throw new Error(t_error('UNEXPECTED_ERROR'));
      }

      return result;
    },
    onSuccess: () => {
      router.push(redirectPath);
      router.refresh();
    },
  });

  const onSubmit: SubmitHandler<LoginFormInput> = (data) => {
    loginMutation.mutate(data);
  };

  const isLoading = loginMutation.isPending;
  const errorMessage = loginMutation.error?.message;

  return (
    <AuthLayout>
      <AuthLayout.LeftPanel>
        <LeftPanelTitle lines={t('login.leftPanelTitle').split('[br]')} />
      </AuthLayout.LeftPanel>

      <AuthLayout.RightPanel>
        <Box textAlign="center" width="100%">
          <TitleTypography
            variant="h4"
            fontWeight="bold"
            color="greyscale.black"
          >
            {t('login.title')}
          </TitleTypography>
          <ContentTypography variant="title1" color="greyscale.600" mt={1}>
            {t('login.subtitle')}
          </ContentTypography>
        </Box>

        {errorMessage && (
          <Alert severity="error" sx={{ width: '100%', mt: 2 }}>
            {errorMessage}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          width="100%"
          mt={2}
        >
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
              placeholder: t('form.passwordPlaceholderEnter'),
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
              t('login.submitButton')
            )}
          </Button>
        </Box>

        <LanguageSelector />

        <SocialLoginButtons disabled={isLoading} callbackUrl={redirectPath} />

        <ContentTypography variant="body" color="greyscale.600">
          {t('login.noAccount')}{' '}
          <Link
            component={NextLink}
            href="/signup"
            underline="hover"
            sx={{ color: 'primary.400', fontWeight: 500 }}
          >
            {t('login.signUpLink')}
          </Link>
        </ContentTypography>
      </AuthLayout.RightPanel>
    </AuthLayout>
  );
};

export default LoginForm;
