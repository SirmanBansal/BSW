/**
 * Environment constants for BSW application
 * Provides reusable environment string constants to avoid magic strings
 */

export const ENV = {
  DEVELOPMENT: 'development',
  PRODUCTION: 'production',
  TEST: 'test',
} as const;

export type Environment = (typeof ENV)[keyof typeof ENV];

/**
 * Common development messages
 */
export const DEV_MESSAGES = {
  NO_CONTENT: 'No content configured. Check console for debug info.',
  PLACEHOLDER_PREFIX: '🚧 Development Placeholder',
} as const;

/**
 * Generate user-friendly component display name
 * @param componentName - Component name from rendering
 * @param variantName - Optional variant name from params.FieldNames
 * @returns Formatted display name
 */
export const getComponentDisplayName = (componentName?: string, variantName?: string): string => {
  if (!componentName) {
    return 'Component';
  }

  if (variantName) {
    return `${componentName} (${variantName})`;
  }

  return componentName;
};

/**
 * Current environment helper
 */
export const getCurrentEnvironment = (): Environment => {
  return process.env.NODE_ENV as Environment;
};

/**
 * Environment check helpers
 */
export const isDevelopment = (): boolean => {
  return process.env.NODE_ENV === ENV.DEVELOPMENT;
};

export const isProduction = (): boolean => {
  return process.env.NODE_ENV === ENV.PRODUCTION;
};

export const isTest = (): boolean => {
  return process.env.NODE_ENV === ENV.TEST;
};
