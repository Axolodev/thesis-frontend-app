import { redirect } from 'next/navigation';

import SignupForm from '@/components/Auth/SignupForm';
import { getAuthSession, getLoginRedirectionPath } from '@/lib/auth';

const SignupPage = async () => {
  const session = await getAuthSession();

  // Redirect authenticated users away from signup page
  if (session) {
    const redirectPath = getLoginRedirectionPath(session);
    redirect(redirectPath);
  }

  return <SignupForm />;
};

export default SignupPage;
