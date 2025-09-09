'use client';

import { Box, Button, Grid } from '@mui/material';
import { CircleArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import testPhases from '@/lib/testContent/phases';

import PhasesGrid from './PhasesGrid';

interface TemplateProps {
  nextButtonUrl?: string;
}

const Template = ({ nextButtonUrl }: TemplateProps) => {
  const [activeElementIndex, setActiveElementIndex] = useState(0);
  const t = useTranslations('onboarding.questionnaire');
  const t_Ui = useTranslations('ui');
  const router = useRouter();

  return (
    <Grid
      container
      alignItems="center"
      justifyContent="center"
      width="100%"
      padding={5}
    >
      <Box gap={7} display="flex" flexDirection="column" alignItems="center">
        <Box
          gap={2}
          maxWidth={(theme) => theme.spacing(92)}
          textAlign="center"
          display="flex"
          flexDirection="column"
          alignItems="center"
        >
          <TitleTypography variant="h3" component="h1" fontWeight={700}>
            {t('selection.title')}
          </TitleTypography>
          <ContentTypography
            variant="title1"
            component="p"
            color="greyscale.600"
          >
            {t('selection.description')}
          </ContentTypography>
          <ContentTypography variant="body" component="p" color="greyscale.600">
            {t('selection.instruction')}
          </ContentTypography>
        </Box>
        <PhasesGrid
          phases={testPhases}
          activeElementIndex={activeElementIndex}
          handlePhaseClick={setActiveElementIndex}
        />
        <Button
          variant="contained"
          sx={{ px: 6 }}
          size="large"
          endIcon={<CircleArrowRight />}
          onClick={() => {
            if (nextButtonUrl) {
              router.push(nextButtonUrl);
            }
          }}
        >
          {t_Ui('button.next')}
        </Button>
      </Box>
    </Grid>
  );
};

export default Template;
