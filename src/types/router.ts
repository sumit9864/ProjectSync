/**
 * types/router.ts
 * ───────────────
 * All routing-related types for the SPA navigation model.
 *
 * This app uses in-memory state routing (no URL router), so "routes"
 * are logical view identifiers, not URL paths.
 */

import type { AuthRole } from './auth';

// ── View identifiers ──────────────────────────────────────────────────────────

/** The three top-level "dashboards" — one per role. */
export type DashboardView = 'student-dashboard' | 'mentor-dashboard' | 'admin-dashboard';

/** Special non-dashboard views (auth screens). */
export type AuthView = 'signin' | 'signup';

/** Union of all top-level views the app can render. */
export type AppView = AuthView | DashboardView;

// ── Role → Dashboard mapping ──────────────────────────────────────────────────

/**
 * Strict, exhaustive mapping from each authenticated role to its
 * authorized dashboard view.
 *
 * This is the SINGLE source of truth for role-based redirection:
 *   - Admin  → Admin Dashboard
 *   - Mentor → Mentor Dashboard
 *   - Student → Student Dashboard
 */
export const ROLE_DASHBOARD_MAP: Record<AuthRole, DashboardView> = {
  admin:   'admin-dashboard',
  mentor:  'mentor-dashboard',
  student: 'student-dashboard',
} as const;

// ── Guard result ──────────────────────────────────────────────────────────────

/**
 * The decision made by the route guard.
 *
 * `allowed`  — render the requested view as-is.
 * `redirect` — do not render; navigate to `target` instead.
 * `pending`  — auth hydration is still in progress; render nothing (no flicker).
 */
export type GuardDecision =
  | { verdict: 'allowed' }
  | { verdict: 'redirect'; target: AppView }
  | { verdict: 'pending' };

// ── Guard rules (documentation) ───────────────────────────────────────────────
//
// Rule 1 — Unauthenticated + Dashboard route  → redirect to 'signin'
// Rule 2 — Authenticated  + Auth view         → redirect to role dashboard
// Rule 3 — Authenticated  + Wrong dashboard   → redirect to own role dashboard
// Rule 4 — Hydration not complete             → verdict: 'pending' (render nothing)
