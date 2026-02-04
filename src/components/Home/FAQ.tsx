import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
} from '@mui/material';
import { ChevronDown } from 'lucide-react';
import { useMessages, useTranslations } from 'next-intl';
import React from 'react';

import { ContentTypography, TitleTypography } from '../Basic';
import Layout from './Components/layout';

const FAQ = () => {
  const t = useTranslations('homepage.sections.faq');
  const messages = useMessages();

  const keys = Object.keys(messages.homepage.sections.faq.questions);

  return (
    <Layout title={t('title')} subtitle={t('subtitle')}>
      <Box maxWidth={800} width="100%" mt={4}>
        {keys.map((key, index) => (
          <React.Fragment key={key}>
            <Accordion
              sx={{ boxShadow: 'none', '::before': { content: 'none' } }}
            >
              <AccordionSummary
                expandIcon={
                  <Box sx={{ color: 'primary.main' }}>
                    <ChevronDown />
                  </Box>
                }
              >
                <TitleTypography variant="title1">
                  {t(`questions.${key}.question`)}
                </TitleTypography>
              </AccordionSummary>
              <AccordionDetails>
                <ContentTypography color="greyscale.700">
                  {t(`questions.${key}.answer`)}
                </ContentTypography>
              </AccordionDetails>
            </Accordion>
            {index < keys.length - 1 && (
              <Box
                height="1px"
                width="96%"
                bgcolor="greyscale.200"
                my={3}
                mx="auto"
              />
            )}
          </React.Fragment>
        ))}
      </Box>
    </Layout>
  );
};

export default FAQ;
