/**
 * User entity.
 */
export interface User {
  /** Unique identifier. */
  id: string;
  /** Email address. */
  email: string;
  /** Display name. */
  name: string;
}

/**
 * Login form input.
 */
export interface LoginInput {
  /** Email address. */
  email: string;
  /** Password. */
  password: string;
}

/**
 * User session.
 */
export interface Session {
  /** User ID. */
  userId: string;
  /** Session token. */
  token: string;
  /** Expiration timestamp. */
  expiresAt: number;
}
