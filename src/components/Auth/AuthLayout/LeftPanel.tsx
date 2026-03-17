import { Box, Grid } from '@mui/material';

import { TitleTypography } from '@/components/Basic';
import Logo from '@/components/Basic/Logo';

import DecorativePolygons from './DecorativePolygons';

interface LeftPanelProps {
  children?: React.ReactNode;
}

const LeftPanel = ({ children }: LeftPanelProps) => {
  return (
    <Grid
      size={{ xs: 12, md: 6 }}
      sx={{
        bgcolor: 'primary.500',
        display: { xs: 'none', md: 'block' },
        position: 'relative',
        minHeight: { md: '100vh' },
      }}
    >
      <DecorativePolygons />
      <Box position="relative" height="100%" px={5} py={4}>
        <Logo />
        <Box pt={12}>{children}</Box>
      </Box>
    </Grid>
  );
};

interface LeftPanelTitleProps {
  lines: string[];
}

/**
 * Title component for left panel with multi-line support
 */
export const LeftPanelTitle = ({ lines }: LeftPanelTitleProps) => {
  return (
    <TitleTypography
      variant="h1"
      color="white"
      fontWeight="bold"
      sx={{ lineHeight: 1.5 }}
    >
      {lines.map((line, index) => (
        <span key={index}>
          {line}
          {index < lines.length - 1 && <br />}
        </span>
      ))}
    </TitleTypography>
  );
};

LeftPanel.Title = LeftPanelTitle;

export default LeftPanel;
