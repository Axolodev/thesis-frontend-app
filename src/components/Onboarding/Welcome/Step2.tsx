import { Box, Button } from '@mui/material';
import { useTranslations } from 'next-intl';

import { ContentTypography, TitleTypography } from '@/components/Basic';

import Step from './Step';

interface Step2Props {
  handleNext: () => void;
}

const Step2 = ({ handleNext }: Step2Props) => {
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
            data-testId="step-2-title"
            fontWeight="bold"
            align="center"
          >
            {t('step2.title')}
          </TitleTypography>
          <ContentTypography
            color="greyscale.800"
            variant="title1"
            align="center"
          >
            {t('step2.description')}
          </ContentTypography>
          <Box
            pt={1.5}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            <Button variant="outlined" size="large" onClick={handleNext}>
              {t('step2.buttonNext')}
            </Button>
          </Box>
        </>
      }
    />
  );
};

export default Step2;
