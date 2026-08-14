import { withAuth } from 'next-auth/middleware';
import type { NextRequestWithAuth } from 'next-auth/middleware';
import type { NextFetchEvent } from 'next/server';
import { NextResponse } from 'next/server';

import { isAuthEnabled } from '@/lib/featureFlags';

/**
 * NextAuth proxy for route protection
 * Protects routes matching the config.matcher patterns
 * See: https://next-auth.js.org/configuration/nextjs#middleware
 */
const withAuthProxy = withAuth(
  function proxy() {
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

/**
 * When `isAuthEnabled` is false, skip the NextAuth gating above entirely and
 * let every matched request through unauthenticated. See
 * `src/lib/featureFlags.ts` for how to remove this flag later.
 */
export default function proxy(
  request: NextRequestWithAuth,
  event: NextFetchEvent,
) {
  if (!isAuthEnabled) {
    return NextResponse.next();
  }
  return withAuthProxy(request, event);
}

export const config = {
  matcher: [
    // Protect routes
    '/dashboard/:path*',
    '/assessment/:path*',
    '/settings/:path*',
    '/onboarding/:path*',
  ],
};
