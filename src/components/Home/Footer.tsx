'use client';

import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

import { ContentTypography } from '../Basic';
import Logo from '../Basic/Logo';

const links = [
  { href: '/', labelKey: 'home' },
  { href: '/about', labelKey: 'about' },
  { href: '/blog', labelKey: 'blog' },
  { href: '/contact', labelKey: 'contact' },
];

const Footer: React.FC = () => {
  const pathname = usePathname();
  const t = useTranslations('homepage.footer');

  return (
    <Box py={8} width="100%" component="footer">
      <Box
        maxWidth={1158}
        px={3}
        mx="auto"
        display="flex"
        flexDirection="column"
        alignItems="center"
        gap={3}
      >
        <Box>
          <Logo />
        </Box>
        <Box
          display="flex"
          gap={4}
          flexWrap="wrap"
          justifyContent="center"
          mt={1}
        >
          {links.map((link) => (
            <Box
              key={link.href}
              component={Link}
              href={link.href}
              sx={{
                textDecoration: 'none',
                color: 'greyscale.600',
                fontWeight: pathname === link.href ? 700 : 400,
              }}
            >
              {t(`links.${link.labelKey}`)}
            </Box>
          ))}
        </Box>
        <Box
          width="100%"
          height="1px"
          sx={{
            backgroundColor: 'greyscale.300',
          }}
        />
        <ContentTypography color="greyscale.700" textAlign="center">
          Copyright ©2025 PATCH. {t('rightsReserved')}
        </ContentTypography>
      </Box>
    </Box>
  );
};

export default Footer;
