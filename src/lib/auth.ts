import { AuthOptions, getServerSession } from 'next-auth';
import type { Session } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

import type { components } from '@/api/schemas/patch-backend';

type LoginResponseDto = components['schemas']['LoginResponseDto'];
type GenericErrorResponseDto = components['schemas']['ErrorResponseDto'];

const rawBackendUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3002/api/';
const BACKEND_URL = rawBackendUrl.endsWith('/')
  ? rawBackendUrl
  : `${rawBackendUrl}/`;

/**
 * Generic response from the backend
 */
interface BackendResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    timestamp: string;
    path: string;
    method: string;
  };
}

export const authOptions: AuthOptions = {
  providers: [
    /**
     * Implements email/password authentication
     */
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: {
          label: 'Email',
          type: 'email',
          placeholder: 'email@example.com',
        },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const response = await fetch(`${BACKEND_URL}auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });

          if (!response.ok) {
            const errorData: GenericErrorResponseDto = await response
              .json()
              .catch(() => ({}));
            console.error(
              'Login failed:',
              errorData.message || 'Unknown error',
            );
            console.error('Error details:', errorData);
            const { translationCode } = errorData;
            throw new Error(translationCode || 'INVALID_CREDENTIALS');
          }

          const result: BackendResponse<LoginResponseDto> =
            await response.json();

          if (!result.success || !result.data) {
            console.error('Login response invalid:', result.message);
            return null;
          }

          const {
            publicUser: user,
            accessToken,
            refresh_token: refreshToken,
          } = result.data;

          return {
            id: String(user.id),
            email: user.email,
            name: user.name,
            role: user.role,
            status: user.status,
            createdAt: user.createdAt,
            accessToken,
            refreshToken,
          };
        } catch (error) {
          // Re-throw the error so NextAuth can pass it to the frontend.
          // The error message will be available in the signIn result.
          if (error instanceof Error) {
            throw error;
          }
          console.error('Auth error:', error);
          throw new Error('UNEXPECTED_ERROR');
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: '/login',
    // signOut: '/logout',
    // error: '/auth/error',
    // newUser: '/onboarding/welcome',
  },
  callbacks: {
    async jwt({ token, user }) {
      // Add user data to the token after sign in
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.role = user.role;
        token.status = user.status;
        token.createdAt = user.createdAt;
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
      }
      return token;
    },
    async session({ session, token }) {
      // Add token data to the session
      session.user = {
        id: token.id,
        email: token.email,
        name: token.name,
        role: token.role,
        status: token.status,
        createdAt: token.createdAt,
      };
      session.accessToken = token.accessToken;
      return session;
    },
  },
  debug: process.env.NODE_ENV === 'development',
};

/**
 * Helper to get the server session
 * Use this in Server Components and API routes
 */
export const getAuthSession = () => getServerSession(authOptions);

/**
 * Check if a user is verified based on session data.
 * Currently uses 'role' as a placeholder - will be updated once
 * the proper verification field is added to the database.
 * @param session - The user's session
 * @returns Whether the user is verified
 */
export function hasUserDoneOnboarding(session: Session | null): boolean {
  if (!session?.user) {
    return false;
  }
  // TODO: Replace 'role' check with actual verification field once added to database
  // For now, users with any role are considered to have completed onboarding,
  // and users with no role are not.
  return Boolean(session.user.role);
}

/**
 * TODO:
 * Get the redirection path for authenticated users.
 * Used to redirect logged-in users away from auth pages (login/signup).
 * Redirects to dashboard if verified, or to onboarding if not. This is
 * placeholder logic. Once we check if the user has done the onboarding
 * questionnaire, we can redirect to the appropriate page. We don't have the
 * field for that yet.
 * @param session - The user's session (required to check verification status)
 * @param callbackUrl - Optional callback URL from query params
 * @returns The path to redirect to
 */
export function getLoginRedirectionPath(
  session: Session | null,
  callbackUrl?: string | null,
): string {
  // If there's a valid callback URL, use it (only for users who have finished
  // onboarding)
  if (
    callbackUrl &&
    callbackUrl.startsWith('/') &&
    hasUserDoneOnboarding(session)
  ) {
    return callbackUrl;
  }

  // Check if user has completed onboarding (placeholder logic for now)
  if (hasUserDoneOnboarding(session)) {
    return '/digitalisation';
  }

  // Unverified users go to onboarding
  return '/onboarding/welcome';
}
