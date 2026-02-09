/**
 * Environment Variable Validation
 *
 * Validates required environment variables at build/runtime.
 * Throws descriptive errors if critical variables are missing.
 */

interface EnvConfig {
  // Sanity
  NEXT_PUBLIC_SANITY_PROJECT_ID: string | undefined;
  NEXT_PUBLIC_SANITY_DATASET: string;
  SANITY_API_TOKEN: string | undefined;

  // Web3Forms (optional)
  NEXT_PUBLIC_WEB3FORMS_KEY: string | undefined;

  // Site URL
  NEXT_PUBLIC_SITE_URL: string | undefined;

  // Security
  ADMIN_SECRET: string | undefined;

  // Node environment
  NODE_ENV: "development" | "production" | "test";
}

/**
 * Get validated environment variables
 */
export function getEnv(): EnvConfig {
  return {
    NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    NEXT_PUBLIC_SANITY_DATASET:
      process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    SANITY_API_TOKEN: process.env.SANITY_API_TOKEN,
    NEXT_PUBLIC_WEB3FORMS_KEY: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    ADMIN_SECRET: process.env.ADMIN_SECRET,
    NODE_ENV: (process.env.NODE_ENV as EnvConfig["NODE_ENV"]) || "development",
  };
}

/**
 * Validate that required environment variables are set
 * Call this at app startup to fail fast if config is missing
 */
export function validateEnv(): void {
  const env = getEnv();
  const errors: string[] = [];

  // Required for Sanity functionality
  if (!env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    errors.push(
      "NEXT_PUBLIC_SANITY_PROJECT_ID is required for Sanity integration",
    );
  }

  // Warn about missing optional vars in production
  if (env.NODE_ENV === "production") {
    if (!env.NEXT_PUBLIC_SITE_URL) {
      console.warn(
        "Warning: NEXT_PUBLIC_SITE_URL is not set. SEO features may not work correctly.",
      );
    }
  }

  // Throw if critical errors
  if (errors.length > 0 && env.NODE_ENV === "production") {
    throw new Error(
      `Environment validation failed:\n${errors.map((e) => `  - ${e}`).join("\n")}`,
    );
  } else if (errors.length > 0) {
    console.warn("Environment validation warnings:", errors);
  }
}

/**
 * Check if running in development mode
 */
export function isDev(): boolean {
  return getEnv().NODE_ENV === "development";
}

/**
 * Check if running in production mode
 */
export function isProd(): boolean {
  return getEnv().NODE_ENV === "production";
}

/**
 * Safely get an environment variable with a default
 */
export function getEnvVar(key: string, defaultValue = ""): string {
  return process.env[key] || defaultValue;
}
