/**
 * PROVIDER CARD MOLECULE Component
 *
 * Displays search results for doctors and specialists in the provider listing.
 * Each card presents key information about a provider including image, name,
 * specialty, location details, ratings, availability indicators, and scheduling options.
 *
 * @see provider-card.md for complete specifications
 */

import React from 'react';
import { cn } from 'src/core/lib/utils';
import { Card, CardContent } from 'src/core/ui/card';
import { SitecoreImage } from 'src/core/atom/Images';
import { CTA } from 'src/core/atom/CTA';
import type { ProviderCardProps, ProviderLocation, ProviderSpecialty } from './ProviderCard.types';
import Link from 'next/link';

/**
 * Calculates distance between two coordinates using Haversine formula
 */
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 3959; // Earth's radius in miles
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

/**
 * Formats the specialty display with primary specialty and count of additional specialties
 */
const formatSpecialties = (
  specialties: ProviderSpecialty[]
): {
  primary: string;
  additionalCount: number;
} => {
  const primary = specialties.find((s) => s.isPrimary) || specialties[0];
  const additionalCount = specialties.length - 1;
  return {
    primary: primary?.name || '',
    additionalCount: additionalCount > 0 ? additionalCount : 0,
  };
};

/**
 * Formats the location display with primary location and count of additional locations
 */
const formatLocations = (
  locations: ProviderLocation[],
  userLocation?: { latitude: number; longitude: number }
): {
  primary: ProviderLocation;
  additionalCount: number;
} => {
  const primaryLocation = locations.find((l) => l.isPrimary) || locations[0];

  // Calculate distance if user location is provided
  // Distance is already part of the ProviderLocation type
  if (userLocation && primaryLocation.latitude && primaryLocation.longitude) {
    calculateDistance(
      userLocation.latitude,
      userLocation.longitude,
      primaryLocation.latitude,
      primaryLocation.longitude
    );
    // Distance calculation could be used here if needed
  }

  const additionalCount = locations.length - 1;
  return {
    primary: primaryLocation,
    additionalCount: additionalCount > 0 ? additionalCount : 0,
  };
};

/**
 * Generates Google Maps URL for a location
 */
const getGoogleMapsUrl = (location: ProviderLocation): string => {
  const address = `${location.address}, ${location.city}, ${location.state} ${location.zipCode}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
};

/**
 * Main Provider Card Component
 */
export const ProviderCard: React.FC<ProviderCardProps> = ({
  provider,
  userLocation,
  onScheduleClick,
  className,
}) => {
  const { primary: primarySpecialty } = formatSpecialties(provider.specialties);

  const { primary: primaryLocation, additionalCount: additionalLocationsCount } = formatLocations(
    provider.locations,
    userLocation
  );

  const handleScheduleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onScheduleClick) {
      onScheduleClick(provider.id);
    }
  };

  return (
    <Card
      className={cn(
        'flex flex-col h-full',
        'rounded-lg border border-secondary-a4',
        'hover:shadow-lg transition-shadow duration-200',
        'bg-primary-c1',
        className
      )}
    >
      <CardContent className="p-20 flex flex-col h-full">
        {/* Header: Image, Name/Specialty, and Arrow */}
        <Link
          href={provider.profileLink?.value?.href || '#'}
          className="flex gap-2 items-center group mb-20"
          aria-label={`View profile of ${provider.name}, ${provider.credentials}`}
        >
          {/* Provider Image with Badge */}
          <div className="flex-shrink-0 relative">
            {provider.profileImage?.value ? (
              <>
                <SitecoreImage
                  field={provider.profileImage}
                  className="w-[60px] h-[60px] rounded-lg object-cover"
                  editable={false}
                />
                {provider.availability.acceptingNewPatients && (
                  <div
                    className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-secondary-b2 border-2 border-primary-c1"
                    aria-label="Accepting new patients"
                  />
                )}
              </>
            ) : (
              <div className="relative">
                <div
                  className="w-[60px] h-[60px] rounded-lg bg-secondary-a5 flex items-center justify-center"
                  aria-label="Provider photo not available"
                >
                  <i className="bsw-icon-user text-secondary-a3 text-xl" aria-hidden="true" />
                </div>
                {provider.availability.acceptingNewPatients && (
                  <div
                    className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-secondary-b2 border-2 border-primary-c1"
                    aria-label="Accepting new patients"
                  />
                )}
              </div>
            )}
          </div>

          {/* Name and Specialty */}
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-sharp-sans-bold text-primary-a2 group-hover:text-primary-a3 transition-colors duration-200 leading-tight truncate">
              {provider.name}
            </h3>
            <p className="text-xs font-semibold font-sharp-sans-book text-secondary-a2 mt-1.5 truncate">
              {primarySpecialty}
            </p>
          </div>

          {/* Chevron Arrow */}
          <i
            className="bsw-icon-chevron-right text-secondary-a1 flex-shrink-0 text-xl"
            aria-hidden="true"
          />
        </Link>

        {/* Address */}
        <div className="flex gap-2 items-start border-b border-secondary-a4 pb-4">
          <i
            className="bsw-icon-location text-primary-a3 flex-shrink-0 text-xl font-semibold"
            aria-hidden="true"
          />
          <div className="flex-1">
            <a
              href={getGoogleMapsUrl(primaryLocation)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-sharp-sans-book text-primary-a3 hover:text-primary-a3-hover hover:underline transition-colors duration-200 leading-tight font-semibold"
              aria-label={`View location on Google Maps: ${primaryLocation.address}, ${primaryLocation.city}, ${primaryLocation.state}`}
            >
              {primaryLocation.distance && (
                <span className="font-sharp-sans-semibold">
                  {primaryLocation.distance.toFixed(1)} mi -{' '}
                </span>
              )}
              {primaryLocation.address}, {primaryLocation.city}, {primaryLocation.state},{' '}
              {primaryLocation.zipCode}
            </a>
            {additionalLocationsCount > 0 && (
              <p className="text-sm text-secondary-a2 mt-1">
                +{additionalLocationsCount}{' '}
                {additionalLocationsCount === 1 ? 'Location' : 'Locations'}
              </p>
            )}
          </div>
        </div>

        {/* Phone Number */}
        {primaryLocation.phoneNumber && (
          <div className="flex gap-2 items-center pt-4 pb-3">
            <i
              className="bsw-icon-phone text-primary-a3 flex-shrink-0 text-xl font-semibold"
              aria-hidden="true"
            />
            <a
              href={`tel:${primaryLocation.phoneNumber}`}
              className="text-sm font-sharp-sans-book text-primary-a3 hover:text-primary-a3-hover hover:underline transition-colors duration-200 font-semibold"
              aria-label={`Call ${primaryLocation.phoneNumber}`}
            >
              {primaryLocation.phoneNumber}
            </a>
          </div>
        )}

        {/* Rating */}
        {provider.rating && (
          <div className="flex gap-2 items-center pb-3">
            <i className="bsw-icon-star text-primary-b2 flex-shrink-0 text-xl" aria-hidden="true" />
            <span className="text-sm font-sharp-sans-bold text-primary-a2 font-bold">
              {provider.rating.averageRating.toFixed(1)}
            </span>
            <span className="text-sm font-sharp-sans-book text-primary-a2 font-bold">
              ({provider.rating.totalReviews}{' '}
              {provider.rating.totalReviews === 1 ? 'Rating' : 'Ratings'})
            </span>
          </div>
        )}

        {/* MyBSWHealth */}
        {provider.availability.myBSWHealth && (
          <div className="flex gap-2 items-center pb-3">
            <i
              className="bsw-icon-resource text-secondary-a1 flex-shrink-0 text-xl font-semibold"
              aria-hidden="true"
            />
            <span className="text-sm font-sharp-sans-book text-primary-a2 font-semibold">
              MyBSWHealth
            </span>
          </div>
        )}

        {/* Video Visit */}
        {provider.availability.videoVisit && (
          <div className="flex gap-2 items-center">
            <i
              className="bsw-icon-video-visit text-secondary-a2 flex-shrink-0 text-xl"
              aria-hidden="true"
            />
            <span className="text-sm font-sharp-sans-book text-primary-a2 font-semibold">
              Video visit
            </span>
          </div>
        )}

        {/* Schedule Appointment CTA */}
        {provider.availability.onlineScheduling && provider.schedulingLink && (
          <div className="mt-auto pt-20">
            <CTA
              field={provider.schedulingLink}
              variant="primary"
              size="default"
              fullWidth
              icon="calendar"
              iconPosition="leading"
              onClick={handleScheduleClick}
              ariaLabel={`Schedule appointment with ${provider.name}`}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

ProviderCard.displayName = 'ProviderCard';

export default ProviderCard;
