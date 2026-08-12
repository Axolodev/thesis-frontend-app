'use client';

import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';

import { TitleTypography } from '@/components/Basic';
import type { EvaluationQuestion } from '@/types/digitalisation';

import TaskEvaluationQuestion from './TaskEvaluationQuestion';

interface QuestionnaireProps {
  title: string;
  questions: EvaluationQuestion[];
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ title, questions }) => {
  const t = useTranslations('digitalisation.pathDetail.evaluation');

  return (
    <Box display="flex" flexDirection="column" gap={2}>
      <TitleTypography variant="title1" color="greyscale.900">
        {title}
      </TitleTypography>
      <Box display="flex" flexDirection="column" gap={2}>
        {questions.map((question) => (
          <TaskEvaluationQuestion
            key={question.id}
            question={question}
            verifyAnswerLabel={t('verifyAnswer')}
            saveAnswerLabel={t('saveAnswer')}
            selectOptionErrorLabel={t('selectOptionError')}
            provideAnswerErrorLabel={t('provideAnswerError')}
            answerSavedLabel={t('answerSaved')}
            typeYourAnswerLabel={t('typeYourAnswer')}
          />
        ))}
      </Box>
    </Box>
  );
};

export default Questionnaire;
