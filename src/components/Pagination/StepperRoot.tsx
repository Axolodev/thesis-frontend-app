import { Step, Stepper } from '@mui/material';
import { useMemo } from 'react';

export interface StepperRendererProps {
  stepIndex: number;
  activeStep: number;
  totalSteps?: number;
}

interface StepperRootProps {
  activeStep: number;
  totalSteps: number;
  StepperRenderer: React.ComponentType<StepperRendererProps>;
}

const StepperRoot = ({
  activeStep,
  totalSteps,
  StepperRenderer,
}: StepperRootProps) => {
  const steps = useMemo(
    () => Array.from({ length: totalSteps }, (_, index) => index),
    [totalSteps],
  );

  return (
    <Stepper
      activeStep={activeStep}
      alternativeLabel
      connector={<div />}
      sx={{
        display: 'grid',
        gridTemplateColumns: `repeat(${totalSteps}, min-content)`,
        '> *': {
          padding: 0,
        },
      }}
    >
      {steps.map((item, index) => (
        <Step key={item}>
          <StepperRenderer
            stepIndex={index}
            activeStep={activeStep}
            totalSteps={totalSteps}
          />
        </Step>
      ))}
    </Stepper>
  );
};

export default StepperRoot;
