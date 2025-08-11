import { Box, Button } from '@mui/material';
import { ChartLine, Clock2, List } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { ContentTypography, TitleTypography } from '@/components/Basic';

import Step from './Step';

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
}

const Step3 = ({ handleNext }: Step3Props) => {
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
            data-testId="step-3-title"
            fontWeight="bold"
            align="center"
          >
            {t('step3.title')}
          </TitleTypography>
          <TitleTypography variant="h6" color="greyscale.900" align="center">
            {t('step3.subtitle')}
          </TitleTypography>
          <Box display="flex" flexDirection="column" alignItems="center">
            <ContentTypography
              color="greyscale.800"
              variant="title1"
              align="center"
            >
              {t('step3.description')}
            </ContentTypography>
            <Box
              display="flex"
              flexDirection="row"
              alignItems="center"
              justifyContent="center"
              gap={2}
              pt={1.5}
            >
              <Metadata Icon={Clock2} text={t('step3.captionDuration')} />
              <Metadata Icon={List} text={t('step3.captionCategories')} />
              <Metadata Icon={ChartLine} text={t('step3.captionResult')} />
            </Box>
          </Box>
          <Box
            pt={1.5}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            <Button variant="contained" size="large" onClick={handleNext}>
              {t('step3.buttonNext')}
            </Button>
          </Box>
        </>
      }
    />
  );
};

export default Step3;
