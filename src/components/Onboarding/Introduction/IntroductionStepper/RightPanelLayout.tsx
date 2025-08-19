import { Box, Grid } from '@mui/material';

import { CircleStepper } from '@/components/Pagination';

interface RightPanelLayoutProps {
  children: React.ReactNode;
  currentStep: number;
  totalSteps: number;
}

const RightPanelLayout = ({
  children,
  currentStep,
  totalSteps,
}: RightPanelLayoutProps) => {
  return (
    <Grid
      display="flex"
      flexDirection="column"
      gap={'20px'}
      alignItems="center"
      size={6}
      height="100%"
      position="relative"
    >
      <Box
        width={416}
        height="100%"
        flex={1}
        gap={2.5}
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        position="relative"
      >
        {children}
      </Box>
      <Box bottom="80px" position="absolute">
        <CircleStepper activeStep={currentStep} totalSteps={totalSteps} />
      </Box>
    </Grid>
  );
};

export default RightPanelLayout;
