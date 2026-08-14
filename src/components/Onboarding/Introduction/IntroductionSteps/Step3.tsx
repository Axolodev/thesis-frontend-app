import { Box, Button, Grid } from '@mui/material';
import { ChartLine, Clock2, List } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { ContentTypography, TitleTypography } from '@/components/Basic';

interface MetadataProps {
  Icon: typeof ChartLine;
  text: string;
}

const Metadata = ({ Icon, text }: MetadataProps) => {
  return (
    <Box display="flex" alignItems="center" gap={1} color="greyscale.500">
      <Icon width={14} height={14} />
      <ContentTypography variant="body">{text}</ContentTypography>
    </Box>
  );
};

interface Step3Props {
  handleNext: () => void;
  handlePrevious: () => void;
}

const Step3 = () => {
  return <></>;
};

const Step3LeftPanelContent = () => {
  const t = useTranslations('onboarding.welcome.step3');

  return (
    <TitleTypography variant="h1" color="white" fontWeight={'bold'}>
      {t.rich('leftPanelTitle', {
        br: () => <br />,
      })}
    </TitleTypography>
  );
};

const Step3RightPanelContent = ({ handleNext, handlePrevious }: Step3Props) => {
  const t = useTranslations('onboarding.welcome.step3');
  const ui_t = useTranslations('ui');

  return (
    <>
      <TitleTypography
        variant="h2"
        data-testid="step-3-title"
        fontWeight="bold"
        align="center"
      >
        {t('title')}
      </TitleTypography>
      <TitleTypography variant="h6" color="greyscale.900" align="center">
        {t('subtitle')}
      </TitleTypography>
      <Box display="flex" flexDirection="column" alignItems="center">
        <ContentTypography
          color="greyscale.800"
          variant="title1"
          align="center"
        >
          {t('description')}
        </ContentTypography>
        <Box
          display="flex"
          flexDirection="row"
          flexWrap="wrap"
          alignItems="center"
          justifyContent="center"
          gap={3}
          pt={1.5}
          sx={{ minWidth: { xs: 0, sm: 445 } }}
        >
          <Metadata Icon={Clock2} text={t('captionDuration')} />
          <Metadata Icon={List} text={t('captionCategories')} />
          <Metadata Icon={ChartLine} text={t('captionResult')} />
        </Box>
      </Box>
      <Grid
        pt={0.5}
        display={'flex'}
        alignItems={'stretch'}
        justifyContent={'center'}
        flexDirection="column"
        width="100%"
        gap={1.5}
      >
        <Button variant="contained" size="large" onClick={handleNext}>
          {t('buttonNext')}
        </Button>
        <Button variant="text" size="large" onClick={handlePrevious}>
          {ui_t('button.back')}
        </Button>
      </Grid>
    </>
  );
};

Step3.RightPanelContent = Step3RightPanelContent;
Step3.LeftPanelContent = Step3LeftPanelContent;
export default Step3;
