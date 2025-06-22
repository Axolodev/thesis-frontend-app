import { Box, StepLabel } from '@mui/material';

import StepperRoot, { StepperRendererProps } from './StepperRoot';

const CircleStepperContent = ({
  stepIndex,
  activeStep,
  totalSteps = 0,
}: StepperRendererProps) => {
  return (
    <StepLabel
      slots={{
        stepIcon: () => (
          <Box
            sx={{
              width: 16,
              height: 16,
              borderRadius: '50%',
              backgroundColor:
                stepIndex === activeStep ? 'primary.500' : 'greyscale.300',
              mr: stepIndex < totalSteps - 1 ? 2 : 0,
            }}
          />
        ),
      }}
    />
  );
};

const CircleStepper = ({
  activeStep,
  totalSteps,
}: {
  activeStep: number;
  totalSteps: number;
}) => {
  return (
    <StepperRoot
      activeStep={activeStep}
      totalSteps={totalSteps}
      StepperRenderer={CircleStepperContent}
    />
  );
};

export default CircleStepper;
