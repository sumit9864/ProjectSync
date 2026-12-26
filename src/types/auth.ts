/**
 * types/auth.ts
 * ─────────────
 * Single source of truth for all authentication-related types.
 * Consumed by: AuthContext, useAuth, SignInForm, SignUpForm, all shells.
 */

// ── Role ───────────────────────────────────────────────────────────────────────
export type AuthRole = 'student' | 'mentor' | 'admin';

// ── Sanitized user profile ─────────────────────────────────────────────────────
/** The minimal, sanitized user object stored in state and localStorage. */
export interface AuthUser {
  /** Stable server-assigned identifier */
  id:    string;
  name:  string;
  email: string;
  role:  AuthRole;
}

// ── Token ──────────────────────────────────────────────────────────────────────
/** Opaque JWT string returned by the backend. */
export type AuthToken = string;

// ── Persisted credential bundle ────────────────────────────────────────────────
/**
 * The shape written to / read from localStorage.
 * Contains the token (for Authorization header use) and the sanitized profile.
 */
export interface PersistedCredentials {
  token: AuthToken;
  user:  AuthUser;
}

export type AuthSession = {
  email: string;
  name: string;
  role: AuthRole;
};
