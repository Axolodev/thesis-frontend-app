import { Box, Button } from '@mui/material';
import { useTranslations } from 'next-intl';

import { ContentTypography, TitleTypography } from '@/components/Basic';

interface Step1Props {
  handleNext: () => void;
}

const Step1 = () => {
  return <></>;
};

const Step1LeftPanelContent = () => {
  const t = useTranslations('onboarding.welcome.step1');

  return (
    <TitleTypography variant="h1" color="white" fontWeight={'bold'}>
      {t.rich('leftPanelTitle', {
        br: () => <br />,
      })}
    </TitleTypography>
  );
};

const Step1RightPanelContent = ({ handleNext }: Step1Props) => {
  const t = useTranslations('onboarding.welcome.step1');
  const ui_t = useTranslations('ui');

  return (
    <>
      <TitleTypography
        variant="h2"
        data-testId="step-1-title"
        fontWeight="bold"
        align="center"
      >
        {t('title')}
      </TitleTypography>
      <TitleTypography variant="h6" color="greyscale.900" align="center">
        {t('subtitle')}
      </TitleTypography>
      <ContentTypography color="greyscale.800" variant="title1" align="center">
        {t('description')}
      </ContentTypography>
      <Box pt={1.5} display={'flex'} alignItems={'center'} width={'100%'}>
        <Button
          variant="outlined"
          size="large"
          onClick={handleNext}
          sx={{ width: '100%' }}
        >
          {ui_t('button.next')}
        </Button>
      </Box>
    </>
  );
};

Step1.RightPanelContent = Step1RightPanelContent;
Step1.LeftPanelContent = Step1LeftPanelContent;
export default Step1;
