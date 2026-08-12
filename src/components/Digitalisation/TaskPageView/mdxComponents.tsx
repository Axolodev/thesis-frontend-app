import { Box } from '@mui/material';
import type { MDXComponents } from 'mdx/types';

import { ContentTypography, TitleTypography } from '@/components/Basic';

import Questionnaire from './Questionnaire';
import TaskAdditionalLinks from './TaskAdditionalLinks';
import TaskImageAttribution from './TaskImageAttribution';
import TaskKeyTakeaways from './TaskKeyTakeaways';
import TaskVideoPlayer from './TaskVideoPlayer';

const mdxComponents: MDXComponents = {
  h3: ({ children }) => (
    <TitleTypography
      variant="title1"
      color="greyscale.900"
      sx={{ mt: 2, mb: 0.5, '&:first-of-type': { mt: 0 } }}
    >
      {children}
    </TitleTypography>
  ),
  h4: ({ children }) => (
    <TitleTypography
      variant="title2"
      fontWeight="bold"
      color="greyscale.black"
      sx={{ mt: 2, mb: 0.5 }}
    >
      {children}
    </TitleTypography>
  ),
  p: ({ children }) => (
    <ContentTypography variant="body" color="greyscale.900" sx={{ mb: 2 }}>
      {children}
    </ContentTypography>
  ),
  ul: ({ children }) => (
    <Box component="ul" sx={{ pl: 2.5, mb: 2, mt: 0 }}>
      {children}
    </Box>
  ),
  ol: ({ children }) => (
    <Box component="ol" sx={{ pl: 2.5, mb: 2, mt: 0 }}>
      {children}
    </Box>
  ),
  li: ({ children }) => (
    <ContentTypography
      component="li"
      variant="body"
      color="greyscale.900"
      sx={{ mb: 0.5 }}
    >
      {children}
    </ContentTypography>
  ),
  strong: ({ children }) => (
    <Box component="strong" sx={{ fontWeight: 700 }}>
      {children}
    </Box>
  ),
  VideoPlayer: ({ url }: { url: string }) => <TaskVideoPlayer videoUrl={url} />,
  KeyTakeaways: TaskKeyTakeaways,
  ImageWithAttribution: TaskImageAttribution,
  AdditionalLinks: TaskAdditionalLinks,
  Questionnaire,
};

export default mdxComponents;
