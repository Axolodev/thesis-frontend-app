'use client';

import { Box, Button, Checkbox, Radio, TextField } from '@mui/material';
import { Check } from 'lucide-react';
import React, { useState } from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';
import type { EvaluationQuestion } from '@/types/digitalisation';

interface TaskEvaluationQuestionProps {
  question: EvaluationQuestion;
  verifyAnswerLabel: string;
  saveAnswerLabel: string;
  selectOptionErrorLabel: string;
  provideAnswerErrorLabel: string;
  answerSavedLabel: string;
  typeYourAnswerLabel: string;
}

/**
 * Presentational only: there is no backend to grade or persist answers
 * against, so "Verify"/"Save" just flips a local saved/error state.
 */
const TaskEvaluationQuestion: React.FC<TaskEvaluationQuestionProps> = ({
  question,
  verifyAnswerLabel,
  saveAnswerLabel,
  selectOptionErrorLabel,
  provideAnswerErrorLabel,
  answerSavedLabel,
  typeYourAnswerLabel,
}) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [showError, setShowError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isTextKind = question.kind === 'text';
  const hasAnswer = isTextKind ? text.trim().length > 0 : selected.length > 0;

  const toggleOption = (option: string) => {
    setSubmitted(false);
    if (question.kind === 'single') {
      setSelected([option]);
      return;
    }
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((entry) => entry !== option)
        : [...prev, option],
    );
  };

  const handleSubmit = () => {
    if (!hasAnswer) {
      setShowError(true);
      setSubmitted(false);
      return;
    }
    setShowError(false);
    setSubmitted(true);
  };

  return (
    <Box
      bgcolor="white"
      border={1}
      borderColor="greyscale.100"
      borderRadius={1}
      p={2}
      display="flex"
      flexDirection="column"
      gap={2}
      width="100%"
      maxWidth={600}
      boxShadow="0 2px 2px 0 rgba(23, 23, 23, 0.06)"
    >
      <TitleTypography variant="title2" color="greyscale.black">
        {question.prompt}
      </TitleTypography>

      {isTextKind ? (
        <TextField
          multiline
          minRows={2}
          fullWidth
          placeholder={typeYourAnswerLabel}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setSubmitted(false);
          }}
          slotProps={{ htmlInput: { sx: { fontSize: 16 } } }}
        />
      ) : (
        <Box display="flex" flexDirection="column" gap={2}>
          {question.options.map((option) => {
            const isSelected = selected.includes(option);
            const Control = question.kind === 'single' ? Radio : Checkbox;
            return (
              <Box
                key={option}
                component="button"
                type="button"
                onClick={() => toggleOption(option)}
                display="flex"
                gap={1}
                alignItems="center"
                sx={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <Control checked={isSelected} size="small" sx={{ p: 0 }} />
                <ContentTypography variant="body" color="greyscale.900">
                  {option}
                </ContentTypography>
              </Box>
            );
          })}
        </Box>
      )}

      {showError && (
        <ContentTypography variant="caption" color="error.900">
          {isTextKind ? provideAnswerErrorLabel : selectOptionErrorLabel}
        </ContentTypography>
      )}

      <Box
        display="flex"
        alignItems="center"
        justifyContent="flex-end"
        gap={1.5}
      >
        {submitted && (
          <Box display="flex" alignItems="center" gap={0.5} color="success.800">
            <Check size={16} />
            <ContentTypography variant="body" color="success.800">
              {answerSavedLabel}
            </ContentTypography>
          </Box>
        )}
        <Button
          onClick={handleSubmit}
          sx={{
            px: 1,
            height: 36,
            borderRadius: 0.5,
            border: 1,
            borderColor: 'primary.500',
            color: 'primary.500',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 'bold',
            fontSize: 14,
            textTransform: 'none',
            '&:hover': { bgcolor: 'primary.50' },
          }}
        >
          {isTextKind ? saveAnswerLabel : verifyAnswerLabel}
        </Button>
      </Box>
    </Box>
  );
};

export default TaskEvaluationQuestion;
