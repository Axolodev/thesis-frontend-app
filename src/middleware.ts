import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

/**
 * NextAuth middleware for route protection
 * Protects routes matching the config.matcher patterns
 * See: https://next-auth.js.org/configuration/nextjs#middleware
 */
export default withAuth(
  function middleware() {
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        return Boolean(token);
      },
    },
  },
);

export const config = {
  matcher: [
    // Protect routes
    '/dashboard/:path*',
    '/assessment/:path*',
    '/settings/:path*',
    '/onboarding/:path*',
  ],
};
