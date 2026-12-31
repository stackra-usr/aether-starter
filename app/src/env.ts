/**
 * Environment helpers.
 */

/**
 * Get an environment variable.
 */
export function env(key: string, fallback?: string): string {
  return process.env[key] ?? fallback ?? "";
}

/**
 * Get an environment variable as a number.
 */
export function envNumber(key: string, fallback?: number): number {
  const value = process.env[key];
  return value ? Number(value) : (fallback ?? 0);
}

/**
 * Get an environment variable as a boolean.
 */
export function envBool(key: string, fallback?: boolean): boolean {
  const value = process.env[key];
  if (value === undefined) return fallback ?? false;
  return value === "true" || value === "1";
}

/**
 * Get a secret. Throws if not set in production.
 */
export function secret(key: string, fallback?: string): string {
  const value = process.env[key];
  if (!value && process.env.APP_ENV === "production") {
    throw new Error(`Missing required secret: ${key}`);
  }
  return value ?? fallback ?? "";
}
