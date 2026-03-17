import { Box, Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

import { ContentTypography, TitleTypography } from '../Basic';

const Hero = ({ ctaURL }: { ctaURL: string }) => {
  const t = useTranslations('homepage.sections.hero');

  return (
    <Box
      alignItems="center"
      justifyContent="center"
      textAlign="center"
      display="flex"
      flexDirection="column"
      gap={3}
      px={4}
      py={11}
    >
      <Box maxWidth={640}>
        <TitleTypography variant="h1" component="h1" fontWeight={'bold'}>
          {t('title')}
        </TitleTypography>
      </Box>
      <Box maxWidth={480}>
        <ContentTypography color="greyscale.700" variant="title1">
          {t('subtitle')}
        </ContentTypography>
      </Box>

      <Link href={ctaURL} passHref>
        <Button variant="contained" color="primary" size="small">
          {t('buttonPrimary')}
        </Button>
      </Link>
    </Box>
  );
};

export default Hero;
