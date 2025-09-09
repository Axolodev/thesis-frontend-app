import { Grid } from '@mui/material';

import LeftPanelLayout from './LeftPanelLayout';
import RightPanelLayout from './RightPanelLayout';

interface StepProps {
  children: React.ReactNode;
}

const IntroductionStepper = ({ children }: StepProps) => {
  return (
    <Grid container sx={{ height: '100vb' }}>
      {children}
    </Grid>
  );
};

export default IntroductionStepper;
IntroductionStepper.LeftPanelLayout = LeftPanelLayout;
IntroductionStepper.RightPanelLayout = RightPanelLayout;
