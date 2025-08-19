import { Box, StepLabel } from '@mui/material';

import StepperRoot, { StepperRendererProps } from './StepperRoot';

const SquareStepperContent = ({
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
              width: 56,
              height: 8,
              borderRadius: '2px',
              backgroundColor:
                stepIndex === activeStep ? 'primary.500' : 'greyscale.300',
              mr: stepIndex < totalSteps - 1 ? 1 : 0,
            }}
          />
        ),
      }}
    />
  );
};

const SquareStepper = ({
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
      StepperRenderer={SquareStepperContent}
    />
  );
};

export default SquareStepper;
