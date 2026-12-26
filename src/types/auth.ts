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

// ── Context state ──────────────────────────────────────────────────────────────
export interface AuthState {
  /** The currently authenticated user, or null when signed out. */
  user:     AuthUser | null;
  /** Raw JWT. Null when signed out. */
  token:    AuthToken | null;
  /** True only while the initial hydration check (localStorage + /me) is running. */
  loading:  boolean;
  /** Last authentication error message, or null if none. */
  error:    string | null;
  /** True after the first hydration cycle completes. Guards against layout flickers. */
  hydrated: boolean;
}

// ── Handler signatures ─────────────────────────────────────────────────────────
export interface LoginCredentials {
  email:    string;
  password: string;
}

export interface RegisterCredentials {
  name:     string;
  email:    string;
  password: string;
}

export interface AuthHandlers {
  /** Sign in with email + password. Returns the user on success, throws on failure. */
  login:    (credentials: LoginCredentials)    => Promise<AuthUser>;
  /** Register a new student account. Returns the user on success, throws on failure. */
  register: (credentials: RegisterCredentials) => Promise<AuthUser>;
  /** Sign out: clears localStorage, resets all context state, calls /api/auth/logout. */
  logout:   () => Promise<void>;
  /** Imperatively clear any error banner (e.g. when the user starts retyping). */
  clearError: () => void;
}

// ── Full context shape (state + handlers) ──────────────────────────────────────
export type AuthContextValue = AuthState & AuthHandlers;

// ── Legacy compat alias ────────────────────────────────────────────────────────
/**
 * @deprecated Use AuthUser instead. Kept only for backward-compat with
 * existing components that reference AuthSession until they are updated.
 */
export type AuthSession = Pick<AuthUser, 'name' | 'email' | 'role'>;
