'use client';

import { useState } from 'react';

import IntroductionStepper from './IntroductionStepper';
import Step1 from './IntroductionSteps/Step1';
import Step2 from './IntroductionSteps/Step2';
import Step3 from './IntroductionSteps/Step3';

const LeftPanelManager = ({ currentStep }: { currentStep: number }) => {
  switch (currentStep) {
    case 0:
      return <Step1.LeftPanelContent />;
    case 1:
      return <Step2.LeftPanelContent />;
    case 2:
      return <Step3.LeftPanelContent />;
  }
  return <Step1.LeftPanelContent />;
};

const RightPanelManager = ({
  currentStep,
  handleNext,
  handlePrevious,
  handleStartAssessment,
}: {
  currentStep: number;
  handleNext: () => void;
  handlePrevious: () => void;
  handleStartAssessment: () => void;
}) => {
  switch (currentStep) {
    case 0:
      return <Step1.RightPanelContent handleNext={handleNext} />;
    case 1:
      return (
        <Step2.RightPanelContent
          handleNext={handleNext}
          handlePrevious={handlePrevious}
        />
      );
    case 2:
      return (
        <Step3.RightPanelContent
          handleNext={handleStartAssessment}
          handlePrevious={handlePrevious}
        />
      );
    default:
      return <Step1.RightPanelContent handleNext={handleNext} />;
  }
};

interface StepperProps {
  handleFinishWelcome: () => void;
}

const Stepper = ({ handleFinishWelcome }: StepperProps) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    setCurrentStep((prev) => prev + 1);
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => prev - 1);
  };

  return (
    <IntroductionStepper>
      <IntroductionStepper.LeftPanelLayout>
        <LeftPanelManager currentStep={currentStep} />
      </IntroductionStepper.LeftPanelLayout>
      <IntroductionStepper.RightPanelLayout
        currentStep={currentStep}
        totalSteps={3}
      >
        <RightPanelManager
          currentStep={currentStep}
          handleNext={handleNext}
          handlePrevious={handlePrevious}
          handleStartAssessment={handleFinishWelcome}
        />
      </IntroductionStepper.RightPanelLayout>
    </IntroductionStepper>
  );
};

export default Stepper;
