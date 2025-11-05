import { useMemo } from 'react';
import type {
  BackgroundVariant,
  GradientConfig,
} from 'src/core/molecules/ProviderBanner/ProviderBanner.types';

/**
 * Helper function to normalize color variant from Sitecore format to internal format
 */
const normalizeColorVariant = (input?: string): BackgroundVariant | 'random' | undefined => {
  if (!input) return undefined;

  // Handle Sitecore format like "BSW Purple" -> "bsw-purple"
  const normalized = input.toLowerCase().replace(/\s+/g, '-');

  // Map common variations
  const colorMap: Record<string, BackgroundVariant | 'random'> = {
    'bsw-blue': 'bsw-blue',
    'bsw-green': 'bsw-green',
    'bsw-red': 'bsw-red',
    'bsw-purple': 'bsw-purple',
    blue: 'bsw-blue',
    green: 'bsw-green',
    red: 'bsw-red',
    purple: 'bsw-purple',
    random: 'random',
  };

  return colorMap[normalized] || 'random';
};

/**
 * Hook to manage gradient background configuration
 * Handles color selection, separator positioning, and random color generation
 */
export const useGradientBackground = (
  selectedVariant?: BackgroundVariant | 'random' | string,
  hasCTA: boolean = false
): GradientConfig => {
  return useMemo(() => {
    const availableVariants: BackgroundVariant[] = [
      'bsw-blue',
      'bsw-green',
      'bsw-red',
      'bsw-purple',
    ];

    // Normalize the input variant
    const normalizedVariant = normalizeColorVariant(selectedVariant);

    // Determine the variant to use
    let variant: BackgroundVariant;

    if (normalizedVariant === 'random' || !normalizedVariant) {
      // Generate random variant
      const randomIndex = Math.floor(Math.random() * availableVariants.length);
      variant = availableVariants[randomIndex];
    } else {
      variant = normalizedVariant;
    }

    // Determine separator position based on CTA presence
    // If CTA is present, separator at ~35%, if not present, move to 65%
    const separatorPosition = hasCTA ? 35 : 65;

    // Generate CSS class name
    const className = `provider-banner-gradient-${variant}`;

    return {
      variant,
      separatorPosition,
      className,
    };
  }, [selectedVariant, hasCTA]);
};

/**
 * Hook to generate gradient CSS styles
 */
export const useGradientStyles = (config: GradientConfig) => {
  return useMemo(() => {
    const { variant, separatorPosition } = config;

    // Base gradient styles - bottom to top
    const gradientStyles = {
      background: `linear-gradient(0deg, var(--color-${variant}) 0%, rgba(var(--color-${variant}-rgb), 0.8) 100%)`,
      position: 'relative' as const,
      overflow: 'hidden' as const,
    };

    // Separator styles using clip-path for hard 45-degree angle
    const separatorStyles = {
      clipPath: `polygon(0 0, ${separatorPosition}% 0, ${separatorPosition + 15}% 100%, 0 100%)`,
      background: `var(--color-${variant})`,
    };

    return {
      gradientStyles,
      separatorStyles,
      cssVariables: {
        [`--gradient-${variant}`]: `linear-gradient(0deg, var(--color-${variant}) 0%, rgba(var(--color-${variant}-rgb), 0.8) 100%)`,
      },
    };
  }, [config]);
};

/**
 * Hook to get text color based on background variant
 */
export const useGradientTextColor = (variant: BackgroundVariant) => {
  return useMemo(() => {
    // All BSW brand colors use white text for optimal contrast
    return {
      textColor: 'text-primary-c1', // white
      textColorHover: 'text-primary-c1/90', // white with opacity
      linkColor: 'text-primary-c1',
      linkColorHover: 'text-primary-c1/80',
    };
  }, [variant]);
};
