import { Box, StepLabel } from '@mui/material';

import StepperRoot, { StepperRendererProps } from './StepperRoot';

const CircleStepperContent = ({
  stepIndex,
  activeStep,
}: StepperRendererProps) => {
  return (
    <StepLabel
      slots={{
        stepIcon: () => (
          <Box
            data-testId={`circle-stepper_step-icon-${stepIndex}`}
            data-active={stepIndex === activeStep}
            sx={{
              width: 16,
              height: 16,
              borderRadius: '50%',
              backgroundColor:
                stepIndex === activeStep ? 'primary.500' : 'greyscale.300',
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
