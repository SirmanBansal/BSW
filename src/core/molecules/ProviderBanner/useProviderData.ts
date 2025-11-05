import { useMemo } from 'react';
import type {
  ProviderContextData,
  ProcessedProviderData,
  ProviderSpecialty,
  ProviderRating,
  ProviderAgeGroup,
  ProviderLanguage,
  ProviderLocation,
  LocationLanguage,
} from 'src/core/molecules/ProviderBanner/ProviderBanner.types';

/**
 * Hook to process and transform raw provider data from Sitecore
 * Handles JSON parsing and data normalization
 */
export const useProviderData = (contextData: ProviderContextData): ProcessedProviderData => {
  return useMemo(() => {
    try {
      // Parse JSON strings from Sitecore fields
      const specialties: ProviderSpecialty[] = contextData.providerspeciality?.jsonValue?.value
        ? JSON.parse(contextData.providerspeciality.jsonValue.value)
        : [];

      const rating: ProviderRating = contextData.providerRating?.jsonValue?.value
        ? JSON.parse(contextData.providerRating.jsonValue.value)
        : {
            aggregateRatings: {
              averageRating: 0,
              ratingCount: 0,
              reviewCount: 0,
              distribution: null,
              subRatings: [],
            },
            summary: null,
            reviews: [],
          };

      const ageGroups: ProviderAgeGroup[] = contextData.providerAgeGroupsSeen?.jsonValue?.value
        ? JSON.parse(contextData.providerAgeGroupsSeen.jsonValue.value)
        : [];

      const locations: ProviderLocation[] = contextData.providerlocations?.jsonValue?.value
        ? JSON.parse(contextData.providerlocations.jsonValue.value)
        : [];

      // Parse languages from multiple potential sources
      let languages: ProviderLanguage[] = [];

      // Primary source: providerLanguage field
      if (contextData.providerLanguage?.jsonValue?.value) {
        languages = JSON.parse(contextData.providerLanguage.jsonValue.value);
      }

      // Fallback: Extract languages from locations if available
      if (languages.length === 0 && locations.length > 0) {
        const locationLanguages = new Set<string>();
        locations.forEach((location) => {
          // Check if location has language information (this would be API-specific)
          if ('languages' in location && Array.isArray(location.languages)) {
            location.languages.forEach((lang: LocationLanguage) => {
              if (lang && typeof lang.name === 'string') {
                locationLanguages.add(lang.name);
              }
            });
          }
        });

        // Convert to ProviderLanguage format
        if (locationLanguages.size > 0) {
          languages = Array.from(locationLanguages).map((name, index) => ({
            id: index + 1,
            name,
            languageId: index + 1,
            code: name.toLowerCase().substring(0, 2),
            isPrimary: index === 0,
          }));
        }
      }

      // Default fallback: If no language data found, assume English
      if (languages.length === 0) {
        languages = [
          {
            id: 1,
            name: 'English',
            languageId: 1,
            code: 'en',
            isPrimary: true,
          },
        ];
      }

      // Find primary specialty
      const primarySpecialty =
        specialties.find((s) => s.isPrimary)?.Specialty ||
        specialties[0]?.Specialty ||
        'Healthcare Provider';

      // Check if scheduling is available
      const hasScheduling = locations.some(
        (location) =>
          location.openSchedules &&
          location.openSchedules.dateAndTimes &&
          location.openSchedules.dateAndTimes.length > 0
      );

      // Generate scheduling URL if available
      const schedulingUrl = hasScheduling
        ? `/schedule-appointment?provider=${encodeURIComponent(
            contextData.providerName?.jsonValue?.value || ''
          )}&location=${locations[0]?.locationID || ''}`
        : undefined;

      return {
        name: contextData.providerName?.jsonValue?.value || '',
        image: contextData.providerImage?.jsonValue?.value || '',
        specialties,
        rating,
        ageGroups,
        languages,
        acceptingNewPatients: contextData.providerAcceptingNewPatients?.jsonValue?.value || false,
        referable: contextData.providerReferable?.jsonValue?.value || false,
        openSchedulingAvailable:
          contextData.providerOpenSchedulingAvailable?.jsonValue?.value || false,
        callCenterNumber: contextData.providerconsumerCallCenterNumber?.jsonValue?.value || '',
        locations,
        primarySpecialty,
        hasScheduling,
        schedulingUrl,
      };
    } catch (error) {
      console.error('Error processing provider data:', error);

      // Return fallback data structure
      return {
        name: contextData.providerName?.jsonValue?.value || 'Healthcare Provider',
        image: contextData.providerImage?.jsonValue?.value || '',
        specialties: [],
        rating: {
          aggregateRatings: {
            averageRating: 0,
            ratingCount: 0,
            reviewCount: 0,
            distribution: null,
            subRatings: [],
          },
          summary: null,
          reviews: [],
        },
        ageGroups: [],
        languages: [],
        acceptingNewPatients: false,
        referable: false,
        openSchedulingAvailable: false,
        callCenterNumber: '',
        locations: [],
        primarySpecialty: 'Healthcare Provider',
        hasScheduling: false,
      };
    }
  }, [contextData]);
};

/**
 * Hook to generate description text from provider data
 */
export const useProviderDescription = (providerData: ProcessedProviderData): string => {
  return useMemo(() => {
    const parts: string[] = [];

    // Add primary specialty
    if (providerData.primarySpecialty) {
      parts.push(providerData.primarySpecialty);
    }

    // Add additional specialties (up to 2 more)
    const additionalSpecialties = providerData.specialties
      .filter(
        (s: ProviderSpecialty) => !s.isPrimary && s.Specialty !== providerData.primarySpecialty
      )
      .slice(0, 2)
      .map((s: ProviderSpecialty) => s.Specialty);

    if (additionalSpecialties.length > 0) {
      parts.push(...additionalSpecialties);
    }

    return parts.join(' • ');
  }, [providerData]);
};

/**
 * Hook to format provider rating for display
 */
export const useProviderRatingDisplay = (rating: ProviderRating) => {
  return useMemo(() => {
    const avgRating = rating.aggregateRatings?.averageRating || 0;
    const reviewCount = rating.aggregateRatings?.reviewCount || 0;

    return {
      rating: avgRating,
      formattedRating: avgRating.toFixed(1),
      reviewCount,
      hasRating: avgRating > 0,
      displayText:
        reviewCount > 0 ? `${avgRating.toFixed(1)} (${reviewCount} reviews)` : 'No reviews yet',
    };
  }, [rating]);
};
