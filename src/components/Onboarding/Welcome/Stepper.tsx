import { useState } from 'react';

import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';

const Stepper = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    setCurrentStep((prev) => prev + 1);
  };

  return (
    <>
      {currentStep === 0 && <Step1 handleNext={handleNext} />}
      {currentStep === 1 && <Step2 handleNext={handleNext} />}
      {currentStep === 2 && <Step3 handleNext={() => setCurrentStep(0)} />}
    </>
  );
};

export default Stepper;
