import { Box, Grid } from '@mui/material';

import Logo from '@/components/Basic/Logo';

interface StepProps {
  LeftContent: React.ReactNode;
  RightContent: React.ReactNode;
}

const Step = ({ LeftContent, RightContent }: StepProps) => {
  return (
    <Grid container>
      <Grid
        size={6}
        sx={{ bgcolor: 'primary.500', height: '100vb' }}
        pl={15}
        py={7}
      >
        <Box pb={8}>
          <Logo />
        </Box>
        {LeftContent}
      </Grid>
      <Grid
        display="flex"
        flexDirection="column"
        gap={'20px'}
        alignItems="center"
        size={6}
      >
        <Box
          width={440}
          height="100%"
          flex={1}
          gap={2.5}
          display="flex"
          flexDirection="column"
          pt={20}
        >
          {RightContent}
        </Box>
      </Grid>
    </Grid>
  );
};

export default Step;
