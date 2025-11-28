import { Box, Paper } from '@mui/material';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { ContentTypography, TitleTypography } from '../Basic';
import Layout from './Components/layout';

interface HowItWorksStepProps {
  title: string;
  description: string;
  number: number;
}

const HowItWorksStep: React.FC<HowItWorksStepProps> = ({
  title,
  description,
  number,
}) => {
  return (
    <Box
      width="100%"
      display="grid"
      sx={{
        gridTemplateAreas: `
      "number title"
      ". description"
    `,
      }}
      alignItems="center"
      gridTemplateColumns="40px 1fr"
      gridTemplateRows="auto auto"
      columnGap={2}
    >
      <Box gridArea="number">
        <TitleTypography
          sx={{
            backgroundColor: 'primary.main',
            color: 'white',
            aspectRatio: '1 / 1',
            width: { xs: 30, sm: 40 },
          }}
          display="flex"
          alignItems="center"
          justifyContent="center"
          borderRadius={10}
          textAlign="center"
          fontWeight="bold"
          lineHeight={1}
          fontSize={{ xs: 20, sm: 24 }}
        >
          {number}
        </TitleTypography>
      </Box>
      <Box gridArea="title">
        <TitleTypography
          variant="title1"
          fontWeight={600}
          color="greyscale.800"
        >
          {title}
        </TitleTypography>
      </Box>
      <Box gridArea="description">
        <ContentTypography color="greyscale.700" variant="body1">
          {description}
        </ContentTypography>
      </Box>
    </Box>
  );
};

const HowItWorks = () => {
  const t = useTranslations('homepage.sections.howItWorks');
  return (
    <Layout title={t('title')} subtitle={t('subtitle')}>
      <Box
        display="flex"
        flexDirection={{ xs: 'column', md: 'row' }}
        gap={4}
        mt={3}
        justifyContent="space-between"
        alignItems="center"
        width="100%"
        maxWidth={1080}
      >
        <Paper
          component="div"
          sx={{
            maxHeight: '440px',
            maxWidth: { sm: '475px', xs: '100%' },
            overflow: 'hidden',
            aspectRatio: '475 / 440',
          }}
        >
          <Image
            src={'/how-it-works_graph.webp'}
            alt="A graph illustrating 6 different fields in which a craft business can digitally transform"
            width={475}
            height={440}
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              width: '100%',
              aspectRatio: '475 / 440',
            }}
          />
        </Paper>
        <Box
          maxWidth={{ xs: 'none', sm: '400px' }}
          gap={{ xs: 5, md: 7 }}
          display="flex"
          flexDirection="column"
        >
          {[1, 2, 3].map((index) => (
            <HowItWorksStep
              key={t(`step${index}.title`)}
              number={index}
              title={t(`step${index}.title`)}
              description={t(`step${index}.description`)}
            />
          ))}
        </Box>
      </Box>
    </Layout>
  );
};

export default HowItWorks;
