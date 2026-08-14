/**
 * Standalone feature-flag definitions.
 *
 * Kept dependency-free (no imports from '@/lib/auth' or anything else) so
 * this file can be safely imported from edge middleware (`src/proxy.ts`) as
 * well as regular server/client code without pulling in unrelated bundles.
 */

/**
 * Controls whether authentication is required to use the app.
 *
 * When `false`, route protection in `src/proxy.ts` and the
 * onboarding-completion gate in `src/app/(dashboard)/layout.tsx` are
 * bypassed. No auth logic is deleted — sign-in/sign-up, sessions, and the
 * NextAuth config all keep working; this flag only skips the checks that
 * force a visitor through them.
 *
 * Set the `AUTH_ENABLED` environment variable to `"false"` to disable auth.
 * Defaults to enabled (`true`) when unset.
 *
 * TODO(auth-flag): This flag was added temporarily to make authentication
 * optional. To remove it later: delete this file, remove the
 * `isAuthEnabled` checks in `src/proxy.ts` and
 * `src/app/(dashboard)/layout.tsx`, and drop `AUTH_ENABLED` from
 * `template.env.local`.
 */
export const isAuthEnabled = process.env.AUTH_ENABLED !== 'false';
