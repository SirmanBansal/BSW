import { useMemo } from 'react';
import { ProcessedProviderData, SupportingInfoItem } from './ProviderBanner.types';

/**
 * Hook to generate supporting information items from provider data
 * Creates icons and labels for desktop display
 */
export const useSupportingInfo = (
  providerData: ProcessedProviderData,
  showSupportingInfo: boolean = true
): SupportingInfoItem[] => {
  return useMemo(() => {
    if (!showSupportingInfo) return [];

    const items: SupportingInfoItem[] = [];

    // Rating - First item as per design
    if (providerData.rating?.aggregateRatings?.averageRating > 0) {
      const rating = providerData.rating.aggregateRatings.averageRating;
      items.push({
        id: 'rating',
        icon: 'bsw-icon-star',
        label: 'Rating',
        value: `${rating.toFixed(1)} Rating`,
        visible: true,
      });
    }

    // New Patients Status - Second item as per design
    if (providerData.acceptingNewPatients !== undefined) {
      items.push({
        id: 'new-patients',
        icon: 'bsw-icon-new-patient',
        label: 'Accepting New Patients',
        value: providerData.acceptingNewPatients
          ? 'Accepting new patients'
          : 'Not accepting new patients',
        visible: true,
      });
    }

    // Age Groups - Third item as per design
    if (providerData.ageGroups && providerData.ageGroups.length > 0) {
      // Extract age ranges from age group names and format as "Ages seen X - Y yrs"
      const ageRanges = providerData.ageGroups
        .map((ag) => {
          const name = ag.name.toLowerCase();

          // Extract age ranges from common patterns
          if (name.includes('children') || name.includes('ages 0-12')) {
            return { min: 0, max: 12 };
          } else if (name.includes('adolescents') || name.includes('ages 12-18')) {
            return { min: 12, max: 18 };
          } else if (name.includes('adults') || name.includes('adult')) {
            return { min: 18, max: 99 };
          } else if (name.includes('seniors') || name.includes('elderly')) {
            return { min: 65, max: 99 };
          } else {
            // Try to extract numbers from the name
            const numbers = name.match(/\d+/g);
            if (numbers && numbers.length >= 2) {
              return { min: parseInt(numbers[0]), max: parseInt(numbers[1]) };
            } else if (numbers && numbers.length === 1) {
              const age = parseInt(numbers[0]);
              return { min: age, max: age + 10 };
            }
          }
          return null;
        })
        .filter(Boolean);

      if (ageRanges.length > 0) {
        const minAge = Math.min(...ageRanges.map((r) => r!.min));
        const maxAge = Math.max(...ageRanges.map((r) => r!.max));

        // Format the age range
        let ageDisplay = '';
        if (maxAge >= 99) {
          ageDisplay = `Ages seen ${minAge}+ yrs`;
        } else {
          ageDisplay = `Ages seen ${minAge} - ${maxAge} yrs`;
        }

        items.push({
          id: 'age-groups',
          icon: 'bsw-icon-service',
          label: 'Ages Seen',
          value: ageDisplay,
          visible: true,
        });
      } else {
        // Fallback to original names if we can't parse ages
        const ageGroupNames = providerData.ageGroups.map((ag) => ag.name).join(', ');
        items.push({
          id: 'age-groups',
          icon: 'bsw-icon-service',
          label: 'Ages Seen',
          value: `Ages seen ${ageGroupNames}`,
          visible: true,
        });
      }
    }

    // Languages - Fourth item as per design
    if (providerData.languages && providerData.languages.length > 0) {
      const languageNames = providerData.languages
        .map((lang) => lang.name)
        .slice(0, 3) // Limit to 3 languages for display
        .join(', ');

      const displayValue =
        providerData.languages.length > 3
          ? `${languageNames} +${providerData.languages.length - 3} more`
          : languageNames;

      items.push({
        id: 'languages',
        icon: 'bsw-icon-globe',
        label: 'Languages',
        value: displayValue,
        visible: true,
      });
    }

    return items.filter((item) => item.visible);
  }, [providerData, showSupportingInfo]);
};

/**
 * Hook to format supporting info for display
 */
export const useSupportingInfoDisplay = (items: SupportingInfoItem[]) => {
  return useMemo(() => {
    return items.map((item) => ({
      ...item,
      displayValue: item.value, // item.value is already a string according to SupportingInfoItem interface
    }));
  }, [items]);
};

/**
 * Hook to get supporting info visibility based on viewport
 */
export const useSupportingInfoVisibility = () => {
  return useMemo(() => {
    // Supporting info is only visible on desktop (≥992px)
    // Hidden on tablet and mobile as per requirements
    return {
      desktop: 'hidden md:flex',
      tablet: 'hidden',
      mobile: 'hidden',
    };
  }, []);
};
