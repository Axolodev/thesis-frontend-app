import { redirect } from 'next/navigation';

import LoginForm from '@/components/Auth/LoginForm';
import { getAuthSession, getLoginRedirectionPath } from '@/lib/auth';

interface LoginPageProps {
  searchParams: Promise<{ callbackUrl?: string }>;
}

const LoginPage = async ({ searchParams }: LoginPageProps) => {
  const session = await getAuthSession();
  const { callbackUrl } = await searchParams;

  // Only allow internal paths as callback URLs (must start with a single '/')
  const safeCallbackUrl =
    typeof callbackUrl === 'string' &&
    callbackUrl.startsWith('/') &&
    !callbackUrl.startsWith('//')
      ? callbackUrl
      : undefined;

  // Redirect authenticated users away from login page
  if (session) {
    const redirectPath = getLoginRedirectionPath(session, safeCallbackUrl);
    redirect(redirectPath);
  }

  // For unauthenticated users, default to dashboard after login
  const defaultRedirectPath = safeCallbackUrl || '/dashboard';
  return <LoginForm redirectPath={defaultRedirectPath} />;
};

export default LoginPage;
