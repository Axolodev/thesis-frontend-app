'use client';

import { Box, ButtonBase, Divider } from '@mui/material';
import { signIn } from 'next-auth/react';
import { useTranslations } from 'next-intl';

import { ContentTypography } from '@/components/Basic';

interface SocialLoginButtonsProps {
  disabled?: boolean;
  callbackUrl?: string;
}

interface SocialButtonProps {
  icon: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  bgColor?: string;
}

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      d="M19.99 10.187c0-.82-.069-1.417-.216-2.037H10.2v3.698h5.62c-.113.92-.725 2.303-2.084 3.233l-.02.124 3.028 2.292.21.02c1.926-1.738 3.037-4.296 3.037-7.33z"
      fill="white"
    />
    <path
      d="M10.2 19.931c2.753 0 5.064-.886 6.753-2.414l-3.218-2.436c-.862.587-2.017.997-3.536.997a6.126 6.126 0 01-5.801-4.141l-.12.01-3.148 2.38-.041.112c1.677 3.256 5.122 5.492 9.11 5.492z"
      fill="white"
    />
    <path
      d="M4.398 11.937a6.008 6.008 0 01-.34-1.971c0-.687.125-1.351.329-1.971l-.006-.132-3.188-2.42-.104.048A9.79 9.79 0 000 9.965a9.79 9.79 0 001.088 4.473l3.31-2.502z"
      fill="white"
    />
    <path
      d="M10.2 3.853c1.914 0 3.206.808 3.943 1.484l2.878-2.746C15.253.985 12.953 0 10.199 0 6.211 0 2.766 2.237 1.09 5.492l3.297 2.503A6.152 6.152 0 0110.2 3.853z"
      fill="white"
    />
  </svg>
);

const MicrosoftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <rect x="1" y="1" width="8" height="8" fill="white" />
    <rect x="11" y="1" width="8" height="8" fill="white" />
    <rect x="1" y="11" width="8" height="8" fill="white" />
    <rect x="11" y="11" width="8" height="8" fill="white" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      d="M17.04 17.043h-2.962v-4.64c0-1.107-.02-2.532-1.542-2.532-1.545 0-1.782 1.206-1.782 2.452v4.72H7.793V7.498h2.845v1.304h.04c.396-.75 1.364-1.541 2.807-1.541 3.003 0 3.556 1.976 3.556 4.546v5.236zM4.448 6.193a1.72 1.72 0 11-.001-3.44 1.72 1.72 0 010 3.44zm1.484 10.85H2.963V7.498h2.97v9.545zM18.521 0H1.476C.66 0 0 .645 0 1.44v17.12C0 19.355.66 20 1.476 20h17.042c.815 0 1.482-.645 1.482-1.44V1.44C20 .645 19.333 0 18.518 0h.003z"
      fill="#fff"
    />
  </svg>
);

const SocialButton = ({
  icon,
  onClick,
  disabled,
  bgColor = '#212121',
}: SocialButtonProps) => {
  return (
    <ButtonBase
      onClick={onClick}
      disabled={disabled}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        height: 48,
        borderRadius: 1,
        bgcolor: bgColor,
        border: 'none',
        borderColor: 'greyscale.200',
        transition: 'all 0.2s ease',
        '&:hover': {
          opacity: 0.9,
        },
        '&:disabled': {
          opacity: 0.6,
        },
      }}
    >
      {icon}
    </ButtonBase>
  );
};

// TODO: Add A11Y features like aria-labels to the social buttons. ASAP.
const SocialLoginButtons = ({
  disabled,
  callbackUrl = '/digitalisation',
}: SocialLoginButtonsProps) => {
  const t = useTranslations('auth.social');

  const handleSocialLogin = (provider: 'google' | 'microsoft' | 'linkedin') => {
    // TODO: Map provider names to NextAuth provider IDs. This is just temporary
    // while we decide on the final set of providers and their IDs in NextAuth.
    const providerMap: Record<string, string> = {
      google: 'google',
      microsoft: 'azure-ad',
      linkedin: 'linkedin',
    };

    signIn(providerMap[provider], { callbackUrl });
  };

  return (
    <Box width="100%" display="flex" flexDirection="column" gap={2}>
      <Box display="flex" alignItems="center" gap={1}>
        <Divider sx={{ flex: 1 }} />
        <ContentTypography variant="body" color="greyscale.600">
          {t('dividerText')}
        </ContentTypography>
        <Divider sx={{ flex: 1 }} />
      </Box>

      <Box display="flex" gap={1}>
        <SocialButton
          icon={<GoogleIcon />}
          onClick={() => handleSocialLogin('google')}
          disabled={disabled}
        />
        <SocialButton
          icon={<MicrosoftIcon />}
          onClick={() => handleSocialLogin('microsoft')}
          disabled={disabled}
        />
        <SocialButton
          icon={<LinkedInIcon />}
          onClick={() => handleSocialLogin('linkedin')}
          disabled={disabled}
        />
      </Box>
    </Box>
  );
};

export default SocialLoginButtons;
