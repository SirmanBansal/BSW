import { useMemo } from 'react';
import type {
  ProcessedProviderData,
  ProviderCTA,
} from 'src/core/molecules/ProviderBanner/ProviderBanner.types';

/**
 * Hook to generate CTA (Call-to-Action) from provider data
 * Automatically creates scheduling links based on provider availability
 */
export const useProviderCTA = (providerData: ProcessedProviderData): ProviderCTA | null => {
  return useMemo(() => {
    // Check if provider has scheduling available
    if (!providerData.hasScheduling && !providerData.callCenterNumber) {
      return null;
    }

    // Generate tracking data
    const trackingData = {
      providerId: providerData.name.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase(),
      action: 'schedule_appointment',
      location: providerData.locations[0]?.locationID || 'unknown',
    };

    // If online scheduling is available
    if (providerData.hasScheduling && providerData.schedulingUrl) {
      return {
        text: 'Schedule Appointment',
        url: providerData.schedulingUrl,
        variant: 'primary',
        trackingData,
      };
    }

    // If only phone scheduling is available
    if (providerData.callCenterNumber) {
      const formattedPhone = formatPhoneNumber(providerData.callCenterNumber);
      return {
        text: 'Call to Schedule',
        url: `tel:${providerData.callCenterNumber}`,
        phone: formattedPhone,
        variant: 'primary',
        trackingData: {
          ...trackingData,
          action: 'call_to_schedule',
        },
      };
    }

    return null;
  }, [providerData]);
};

/**
 * Hook to determine CTA visibility and positioning
 */
export const useProviderCTALayout = (
  cta: ProviderCTA | null,
  isCompact: boolean,
  showMobileCTA: boolean
) => {
  return useMemo(() => {
    if (!cta) {
      return {
        showDesktopCTA: false,
        showMobileCTA: false,
        desktopPosition: 'right',
        mobilePosition: 'bottom',
        ctaWidth: 'auto',
      };
    }

    return {
      showDesktopCTA: true,
      showMobileCTA: showMobileCTA,
      desktopPosition: isCompact ? 'inline' : 'right',
      mobilePosition: 'bottom',
      ctaWidth: isCompact ? 'auto' : 'fixed',
    };
  }, [cta, isCompact, showMobileCTA]);
};

/**
 * Hook to generate CTA button classes based on state
 */
export const useProviderCTAStyles = (
  variant: 'primary' | 'secondary',
  position: 'right' | 'bottom' | 'inline',
  isVisible: boolean
) => {
  return useMemo(() => {
    const baseClasses = [
      'font-sharp-sans-semibold',
      'transition-all',
      'duration-300',
      'ease-in-out',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-primary-a3',
      'focus:ring-offset-2',
    ];

    // Variant classes
    const variantClasses =
      variant === 'primary'
        ? [
            'bg-primary-a3',
            'text-primary-c1',
            'hover:bg-primary-a3-hover',
            'border-2',
            'border-primary-a3',
            'hover:border-primary-a3-hover',
          ]
        : [
            'bg-transparent',
            'text-primary-c1',
            'hover:bg-primary-c1/10',
            'border-2',
            'border-primary-c1',
            'hover:border-primary-c1/80',
          ];

    // Position classes
    const positionClasses = {
      right: ['px-size-large', 'py-size-medium', 'rounded-lg', 'min-w-[200px]', 'text-center'],
      bottom: [
        'fixed',
        'bottom-0',
        'left-0',
        'right-0',
        'z-50',
        'px-size-medium',
        'py-size-medium',
        'rounded-t-lg',
        'shadow-lg',
        'backdrop-blur-sm',
        'bg-primary-a3/95',
        isVisible ? 'translate-y-0' : 'translate-y-full',
      ],
      inline: ['px-size-medium', 'py-size-small', 'rounded-md', 'text-sm'],
    };

    // Visibility classes
    const visibilityClasses = isVisible
      ? ['opacity-100', 'pointer-events-auto']
      : ['opacity-0', 'pointer-events-none'];

    return [
      ...baseClasses,
      ...variantClasses,
      ...positionClasses[position],
      ...visibilityClasses,
    ].join(' ');
  }, [variant, position, isVisible]);
};

/**
 * Utility function to format phone numbers
 */
const formatPhoneNumber = (phone: string): string => {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '');

  // Format as (XXX) XXX-XXXX
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }

  // Return original if not 10 digits
  return phone;
};
