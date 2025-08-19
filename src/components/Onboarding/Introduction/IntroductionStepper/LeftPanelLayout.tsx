import { Box, Grid } from '@mui/material';

import Logo from '@/components/Basic/Logo';

import LeftPanelBackground from './LeftPanelBackground';

interface LeftPanelLayoutProps {
  children: React.ReactNode;
}

const LeftPanelLayout = ({ children }: LeftPanelLayoutProps) => {
  return (
    <Grid
      size={6}
      sx={{ bgcolor: 'primary.500' }}
      height="100%"
      pl={15}
      py={7}
      position={'relative'}
    >
      <LeftPanelBackground />
      <Box position="relative">
        <Box pb={8}>
          <Logo />
        </Box>
        {children}
      </Box>
    </Grid>
  );
};

export default LeftPanelLayout;
