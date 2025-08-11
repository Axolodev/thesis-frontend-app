import { Box, Button } from '@mui/material';
import { useTranslations } from 'next-intl';

import { ContentTypography, TitleTypography } from '@/components/Basic';

import Step from './Step';

interface Step1Props {
  handleNext: () => void;
}

const Step1 = ({ handleNext }: Step1Props) => {
  const t = useTranslations('onboarding');

  return (
    <Step
      LeftContent={
        <TitleTypography variant="h1" color="white" fontWeight={'bold'}>
          {t.rich('title', {
            br: () => <br />,
          })}
        </TitleTypography>
      }
      RightContent={
        <>
          <TitleTypography
            variant="h2"
            data-testId="step-1-title"
            fontWeight="bold"
            align="center"
          >
            {t('step1.title')}
          </TitleTypography>
          <TitleTypography variant="h6" color="greyscale.900" align="center">
            {t('step1.subtitle')}
          </TitleTypography>
          <ContentTypography
            color="greyscale.800"
            variant="title1"
            align="center"
          >
            {t('step1.description')}
          </ContentTypography>
          <Box
            pt={1.5}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            <Button variant="outlined" size="large" onClick={handleNext}>
              {t('step1.buttonNext')}
            </Button>
          </Box>
        </>
      }
    />
  );
};

export default Step1;
