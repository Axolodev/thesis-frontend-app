import { Box } from '@mui/material';
import Link from 'next/link';
import React from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

interface TaskAdditionalLinksProps {
  title: string;
  links: string[];
}

const TaskAdditionalLinks: React.FC<TaskAdditionalLinksProps> = ({
  title,
  links,
}) => {
  return (
    <Box display="flex" flexDirection="column" gap={1.5} width="100%">
      <TitleTypography variant="title2" fontWeight="bold" color="greyscale.700">
        {title}
      </TitleTypography>
      <Box display="flex" flexDirection="column" gap={0.5}>
        {links.map((url) => (
          <Link key={url} href={url}>
            <ContentTypography
              variant="body"
              color="greyscale.700"
              sx={{ textDecoration: 'underline' }}
            >
              {url}
            </ContentTypography>
          </Link>
        ))}
      </Box>
    </Box>
  );
};

export default TaskAdditionalLinks;
