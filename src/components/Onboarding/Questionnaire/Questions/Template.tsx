'use client';

import { Box, Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useEffect } from 'react';

import { QuestionnaireProgressBar } from '..';
import SelectionQuestion from './SelectionQuestion';

interface TemplateProps {
  questions: { value: string; id: string; label: string }[][];
}

const Template = ({ questions }: TemplateProps) => {
  const t = useTranslations('ui.button');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      width="100%"
      maxWidth={742}
      mx={'auto'}
      py={6}
      px={2}
      gap={4.5}
    >
      <Box mx={'auto'} width="100%" maxWidth={540}>
        <QuestionnaireProgressBar currentValue={2} maxValue={7} minValue={0} />
      </Box>
      <Box
        height={'1px'}
        maxWidth="626px"
        width="100%"
        bgcolor={'greyscale.200'}
      />

      <Box display="flex" flexDirection="column" gap={3} width="100%">
        {questions.map((questionGroup, index) => (
          <SelectionQuestion
            key={index}
            label={questionGroup[0].label}
            options={questionGroup}
            name={`question-${index}-1`}
          />
        ))}

        {questions.map((questionGroup, index) => (
          <SelectionQuestion
            key={index}
            label={questionGroup[0].label}
            options={questionGroup}
            name={`question-${index}-2`}
          />
        ))}

        {questions.map((questionGroup, index) => (
          <SelectionQuestion
            key={index}
            label={questionGroup[0].label}
            options={questionGroup}
            name={`question-${index}-3`}
          />
        ))}
      </Box>
      <Box width="100%" display="flex" justifyContent="space-between">
        <Link href="/onboarding/questionnaire">
          <Button
            variant="outlined"
            color="secondary"
            size="large"
            sx={{ color: 'greyscale.900', borderColor: 'greyscale.400' }}
          >
            {t('back')}
          </Button>
        </Link>
        <Button size="large" variant="contained" component={Link} href="/">
          {t('next')}
        </Button>
      </Box>
    </Box>
  );
};

export default Template;
