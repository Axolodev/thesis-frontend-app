'use client';

import { useState } from 'react';

import SignupConfirmation from './SignupConfirmation';
import SignupRegistrationForm from './SignupRegistrationForm';

enum SignupStep {
  Form = 'FORM',
  Confirmation = 'CONFIRMATION',
}

const SignupForm = () => {
  const [step, setStep] = useState<SignupStep>(SignupStep.Form);
  const [registeredEmail, setRegisteredEmail] = useState('');

  const handleRegistrationSuccess = (email: string) => {
    setRegisteredEmail(email);
    setStep(SignupStep.Confirmation);
  };

  if (step === SignupStep.Confirmation) {
    return <SignupConfirmation email={registeredEmail} />;
  }

  return <SignupRegistrationForm onSuccess={handleRegistrationSuccess} />;
};

export default SignupForm;
