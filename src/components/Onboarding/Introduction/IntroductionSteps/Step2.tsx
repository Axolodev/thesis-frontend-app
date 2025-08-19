import { Button, Grid } from '@mui/material';
import { useTranslations } from 'next-intl';

import { ContentTypography, TitleTypography } from '@/components/Basic';

interface Step2Props {
  handleNext: () => void;
  handlePrevious: () => void;
}

const Step2 = () => {
  return <></>;
};

const Step2LeftPanelContent = () => {
  const t = useTranslations('onboarding.welcome.step2');

  return (
    <TitleTypography variant="h1" color="white" fontWeight={'bold'}>
      {t.rich('leftPanelTitle', {
        br: () => <br />,
      })}
    </TitleTypography>
  );
};

const Step2RightPanelContent = ({ handleNext, handlePrevious }: Step2Props) => {
  const t = useTranslations('onboarding.welcome.step2');
  const ui_t = useTranslations('ui');

  return (
    <>
      <TitleTypography
        variant="h2"
        data-testId="step-2-title"
        fontWeight="bold"
        align="center"
      >
        {t('title')}
      </TitleTypography>
      <ContentTypography color="greyscale.800" variant="title1" align="center">
        {t('description')}
      </ContentTypography>
      <Grid
        pt={1.5}
        display={'flex'}
        alignItems={'center'}
        justifyContent={'center'}
        flexDirection={'column'}
        width={'100%'}
        gap={1.5}
      >
        <Button
          variant="outlined"
          size="large"
          onClick={handleNext}
          sx={{
            width: '100%',
          }}
        >
          {ui_t('button.next')}
        </Button>
        <Button
          variant="text"
          size="large"
          onClick={handlePrevious}
          sx={{ width: '100%' }}
        >
          {ui_t('button.back')}
        </Button>
      </Grid>
    </>
  );
};

Step2.RightPanelContent = Step2RightPanelContent;
Step2.LeftPanelContent = Step2LeftPanelContent;
export default Step2;
