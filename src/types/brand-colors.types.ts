import { BSW_BRAND_COLORS, RANDOM_COLOR_VALUE } from 'src/lib/utils/brand-colors';

/**
 * Union type of all available BSW brand color names
 */
export type BSWBrandColor = keyof typeof BSW_BRAND_COLORS;

/**
 * Union type for the primary BSW brand colors (capitalized format)
 */
export type BSWPrimaryBrandColor = 'BSW Blue' | 'BSW Green' | 'BSW Purple' | 'BSW Red';

/**
 * Union type including the 'random' option for dynamic color selection
 */
export type BSWBrandColorWithRandom = BSWBrandColor | typeof RANDOM_COLOR_VALUE;

/**
 * Interface for brand color configuration
 */
export interface BrandColorConfig {
  from: string;
  to: string;
  solid: string;
}
