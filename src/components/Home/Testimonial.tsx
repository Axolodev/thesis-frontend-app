import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';

import { ContentTypography, TitleTypography } from '../Basic';

const Testimonial = () => {
  const t = useTranslations('homepage.sections.testimonial');
  return (
    <Box
      py={11}
      px={2}
      mx="auto"
      maxWidth="700px"
      display="flex"
      flexDirection="column"
      alignItems="center"
      rowGap={6}
    >
      <Box maxWidth="660px">
        <TitleTypography
          align="center"
          variant="h3"
          component="h3"
          fontWeight={700}
        >
          {t('title')}
        </TitleTypography>
      </Box>
      <Box
        display="flex"
        flexDirection="column"
        gap={2}
        alignItems="center"
        justifyContent="center"
      >
        <Box
          width={48}
          height={48}
          sx={{ borderRadius: '50%', backgroundColor: 'teal' }}
        />
        <ContentTypography variant="h6" align="center">
          {t('quote.text')}
        </ContentTypography>
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          rowGap={0.5}
          mt={1}
        >
          <ContentTypography variant="title2" align="center" fontWeight={700}>
            {t('quote.author')}
          </ContentTypography>
          <ContentTypography
            variant="body"
            align="center"
            color="greyscale.600"
          >
            {t('quote.role')}
          </ContentTypography>
        </Box>
      </Box>
    </Box>
  );
};

export default Testimonial;
