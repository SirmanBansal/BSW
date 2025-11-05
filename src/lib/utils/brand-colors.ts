// BSW Brand color configurations - Using Figma Design System colors
export const BSW_BRAND_COLORS = {
  // Primary BSW Brand Colors
  'BSW Blue': {
    from: 'from-bsw-blue',
    to: 'to-bsw-blue',
    solid: 'bg-bsw-blue',
    cssVar: 'var(--color-bsw-blue)',
    gradient: 'linear-gradient(90deg, var(--color-bsw-blue) 0%, var(--color-bsw-blue) 100%)',
  },
  'BSW Green': {
    from: 'from-bsw-green',
    to: 'to-bsw-green',
    solid: 'bg-bsw-green',
    cssVar: 'var(--color-bsw-green)',
    gradient: 'linear-gradient(90deg, var(--color-bsw-green) 0%, var(--color-bsw-green) 100%)',
  },
  'BSW Purple': {
    from: 'from-bsw-purple',
    to: 'to-bsw-purple',
    solid: 'bg-bsw-purple',
    cssVar: 'var(--color-bsw-purple)',
    gradient: 'linear-gradient(90deg, var(--color-bsw-purple) 0%, var(--color-bsw-purple) 100%)',
  },
  'BSW Red': {
    from: 'from-bsw-red',
    to: 'to-bsw-red',
    solid: 'bg-bsw-red',
    cssVar: 'var(--color-bsw-red)',
    gradient: 'linear-gradient(90deg, var(--color-bsw-red) 0%, var(--color-bsw-red) 100%)',
  },
  // Legacy support for existing implementations
  'bsw-blue': {
    from: 'from-bsw-blue',
    to: 'to-bsw-blue',
    solid: 'bg-bsw-blue',
    cssVar: 'var(--color-bsw-blue)',
    gradient: 'linear-gradient(90deg, var(--color-bsw-blue) 0%, var(--color-bsw-blue) 100%)',
  },
  'bsw-green': {
    from: 'from-bsw-green',
    to: 'to-bsw-green',
    solid: 'bg-bsw-green',
    cssVar: 'var(--color-bsw-green)',
    gradient: 'linear-gradient(90deg, var(--color-bsw-green) 0%, var(--color-bsw-green) 100%)',
  },
  'bsw-purple': {
    from: 'from-bsw-purple',
    to: 'to-bsw-purple',
    solid: 'bg-bsw-purple',
    cssVar: 'var(--color-bsw-purple)',
    gradient: 'linear-gradient(90deg, var(--color-bsw-purple) 0%, var(--color-bsw-purple) 100%)',
  },
  'bsw-red': {
    from: 'from-bsw-red',
    to: 'to-bsw-red',
    solid: 'bg-bsw-red',
    cssVar: 'var(--color-bsw-red)',
    gradient: 'linear-gradient(90deg, var(--color-bsw-red) 0%, var(--color-bsw-red) 100%)',
  },
} as const;

/**
 * Brand color constants
 */
export const DEFAULT_BRAND_COLOR: keyof typeof BSW_BRAND_COLORS = 'BSW Blue';
export const FALLBACK_BRAND_COLOR: keyof typeof BSW_BRAND_COLORS = 'BSW Blue';
export const RANDOM_COLOR_VALUE = 'random' as const;

/**
 * Get a random gradient color from the available BSW brand colors
 * @returns A random color key from BSW_BRAND_COLORS
 */
export const getRandomBrandColor = (): keyof typeof BSW_BRAND_COLORS => {
  const colors = Object.keys(BSW_BRAND_COLORS) as Array<keyof typeof BSW_BRAND_COLORS>;
  return colors[Math.floor(Math.random() * colors.length)];
};

/**
 * Get all available brand color names
 * @returns Array of all brand color names
 */
export const getBrandColorNames = (): Array<keyof typeof BSW_BRAND_COLORS> => {
  return Object.keys(BSW_BRAND_COLORS) as Array<keyof typeof BSW_BRAND_COLORS>;
};
