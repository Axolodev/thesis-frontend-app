import { Box } from '@mui/material';
import type { Components } from 'react-markdown';

import { TitleTypography } from '@/components/Basic';

/**
 * Component overrides for `react-markdown` used on the congratulations
 * page's "You can now..." skills list. Deliberately narrow — this field is
 * standard markdown only (see `public/admin/config.yml`'s
 * `congratulations_learning_outcomes` field), not MDX, so this must never
 * be swapped for `mdxComponents`/`MDXRemote`.
 */
const congratulationsMarkdownComponents: Components = {
  p: ({ children }) => (
    <TitleTypography variant="title2" color="greyscale.black" sx={{ mb: 0 }}>
      {children}
    </TitleTypography>
  ),
  ul: ({ children }) => (
    <Box component="ul" sx={{ pl: 3, mb: 0, mt: 0 }}>
      {children}
    </Box>
  ),
  ol: ({ children }) => (
    <Box component="ol" sx={{ pl: 3, mb: 0, mt: 0 }}>
      {children}
    </Box>
  ),
  li: ({ children }) => (
    <TitleTypography
      component="li"
      variant="title2"
      color="greyscale.black"
      sx={{ mb: 0 }}
    >
      {children}
    </TitleTypography>
  ),
  strong: ({ children }) => (
    <Box component="strong" sx={{ fontWeight: 700 }}>
      {children}
    </Box>
  ),
  em: ({ children }) => (
    <Box component="em" sx={{ fontStyle: 'italic' }}>
      {children}
    </Box>
  ),
};

export default congratulationsMarkdownComponents;
