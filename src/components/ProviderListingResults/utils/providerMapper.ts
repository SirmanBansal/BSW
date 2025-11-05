/**
 * Provider Mapper Utilities
 *
 * Maps Phynd API provider data to ProviderCard component format
 */

import type { ProviderData } from 'src/core/molecules/ProviderCard/ProviderCard.types';
import type { PhyndProvider, PhyndProviderLocation } from '../ProviderListingResults.types';

/**
 * Get full address string from location
 */
export const getFullAddress = (location: PhyndProviderLocation): string => {
  return `${location.locationStreet1}, ${location.locationCity}, ${location.locationState} ${location.locationZip}`;
};

/**
 * Generate Google Maps directions URL
 */
export const getDirectionsUrl = (location: PhyndProviderLocation): string => {
  const address = encodeURIComponent(getFullAddress(location));
  return `https://www.google.com/maps/dir/?api=1&destination=${address}`;
};

/**
 * Extract provider credentials from professionalTitle, providerType, or displayName
 * Examples: "MD", "DO", "NP", "PA-C", "APRN, FNP-C", etc.
 */
const extractCredentials = (provider: PhyndProvider): string => {
  // First try professionalTitle (most accurate)
  if (provider.professionalTitle) {
    return provider.professionalTitle;
  }

  // Fallback to providerType
  if (provider.providerType) {
    return provider.providerType;
  }

  // Try to extract from displayName (usually ends with credentials)
  const nameParts = provider.displayName.split(',');
  if (nameParts.length > 1) {
    return nameParts[nameParts.length - 1].trim();
  }

  return ''; // Default if no credentials found
};

/**
 * Extract provider name without credentials
 */
const extractName = (provider: PhyndProvider): string => {
  // Remove credentials from displayName if present
  const nameParts = provider.displayName.split(',');
  return nameParts[0].trim();
};

/**
 * Map a single Phynd provider to ProviderCard data format
 */
export const mapPhyndProviderToCardData = (
  provider: PhyndProvider,
  baseUrl: string
): ProviderData | null => {
  // Defensive check: Provider must have at least one location
  if (!provider.locations || provider.locations.length === 0) {
    return null;
  }

  return {
    // Basic Information
    id: provider.id,
    name: extractName(provider),
    credentials: extractCredentials(provider),

    // Image
    profileImage: provider.photo
      ? {
          value: {
            src: provider.photo,
            alt: provider.displayName,
            width: '200',
            height: '200',
          },
        }
      : undefined,

    // Specialties - handle empty array
    specialties:
      provider.specialties && provider.specialties.length > 0
        ? provider.specialties.map((specialty) => ({
            name: specialty.Specialty,
            isPrimary: specialty.isPrimary,
          }))
        : [
            {
              name: provider.providerType || 'Physician',
              isPrimary: true,
            },
          ],

    // Locations
    locations: provider.locations.map((location) => ({
      address: location.locationStreet1,
      city: location.locationCity,
      state: location.locationState,
      zipCode: location.locationZip,
      phoneNumber: location.locationPhone,
      distance: location.distance,
      isPrimary: location.isPrimary === 'True',
      latitude: location.coordinates?.lat,
      longitude: location.coordinates?.lon,
    })),

    // Rating
    rating:
      provider.averageRatingStr && provider.reviewCountStr
        ? {
            averageRating: parseFloat(provider.averageRatingStr),
            totalReviews: parseInt(provider.reviewCountStr),
          }
        : undefined,

    // Availability
    availability: {
      acceptingNewPatients: provider.acceptingNewPatients ?? false,
      myBSWHealth: provider.usesMyBSWhealth ?? false,
      videoVisit: provider.videoVisitFlag,
      onlineScheduling: provider.isOpenSchedulingAvailable || !!provider.hasSlots,
    },

    // Links
    profileLink: {
      value: {
        href: provider.friendlyUrl.startsWith('http')
          ? provider.friendlyUrl
          : `${baseUrl}/${provider.friendlyUrl}`,
        text: provider.displayName,
        title: `View ${provider.displayName}'s profile`,
        target: '',
        linktype: 'internal',
      },
    },

    // Scheduling Link (if online scheduling is available)
    schedulingLink:
      provider.isOpenSchedulingAvailable || !!provider.hasSlots
        ? {
            value: {
              href: `${baseUrl}/schedule/${provider.id}`,
              text: 'Schedule Appointment',
              title: `Schedule an appointment with ${provider.displayName}`,
              target: '',
              linktype: 'internal',
            },
          }
        : undefined,
  };
};

/**
 * Map an array of Phynd providers to ProviderCard data format
 * Filters out any invalid providers (no locations/specialties)
 */
export const mapPhyndProvidersToCardData = (
  providers: PhyndProvider[],
  baseUrl: string
): ProviderData[] => {
  return providers
    .map((provider) => mapPhyndProviderToCardData(provider, baseUrl))
    .filter((provider): provider is ProviderData => provider !== null);
};
