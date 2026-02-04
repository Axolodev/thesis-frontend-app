'use client';

import { Box, Button, Paper, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

import Logo from '@/components/Basic/Logo';
import TitleTypography from '@/components/Basic/TitleTypography';

const links = [
  { label: 'Onboarding', path: '/onboarding/welcome' },
  { label: 'Login (Just visual)', path: '/login' },
  { label: 'Questionnaire', path: '/onboarding/questionnaire' },
  { label: 'Assessment', path: '/assessment' },
];

export default function Home() {
  const t = useTranslations('homepage');

  return (
    <Box
      minHeight="100vh"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      bgcolor="background.default"
    >
      <Paper elevation={3} sx={{ p: 4, minWidth: 340, maxWidth: 400 }}>
        <Box display="flex" flexDirection="column" alignItems="center" mb={2}>
          <Logo />
          <TitleTypography variant="h3" mb={2}>
            {t('meta.title')}
          </TitleTypography>
          <Typography variant="body1" mb={3} sx={{ textAlign: 'center' }}>
            Welcome to PATCH! Select a page to navigate:
          </Typography>
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.path}
              passHref
              style={{ width: '100%' }}
            >
              <Button
                color="primary"
                fullWidth
                variant="outlined"
                sx={{ mt: 2 }}
              >
                {link.label}
              </Button>
            </Link>
          ))}
        </Box>
      </Paper>
      <footer>
        <Typography variant="caption" color="text.secondary" mt={4}>
          &copy; {new Date().getFullYear()} PATCH
        </Typography>
      </footer>
    </Box>
  );
}
