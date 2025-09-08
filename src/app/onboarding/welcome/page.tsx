'use client';

import { useRouter } from 'next/navigation';

import { WelcomeScreenStepper } from '@/components/Onboarding';

const WelcomePage = () => {
  const router = useRouter();

  return (
    <WelcomeScreenStepper
      handleFinishWelcome={() => router.push('/onboarding/questionnaire')}
    />
  );
};

export default WelcomePage;
