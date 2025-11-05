import { ImageField, LinkField, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

/**
 * Provider Specialty Information
 */
export interface ProviderSpecialty {
  name: string;
  isPrimary?: boolean;
}

/**
 * Provider Location Information
 */
export interface ProviderLocation {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber?: string; // Phone number for the location
  distance?: number; // Distance in miles from user's location
  isPrimary?: boolean;
  latitude?: number;
  longitude?: number;
}

/**
 * Provider Rating Information
 */
export interface ProviderRating {
  averageRating: number; // 0-5 scale
  totalReviews: number;
}

/**
 * Provider Availability Indicators
 */
export interface ProviderAvailability {
  acceptingNewPatients: boolean; // Shows orange indicator badge if true
  myBSWHealth: boolean; // Shows MyBSWHealth badge if true
  videoVisit: boolean; // Shows Video Visit badge if true
  onlineScheduling: boolean; // Shows Schedule Appointment CTA if true
}

/**
 * Main Provider Data Interface
 */
export interface ProviderData {
  // Basic Information
  id: string;
  name: string;
  credentials: string; // e.g., "MD", "DO", "NP"

  // Image
  profileImage?: ImageField;

  // Specialties
  specialties: ProviderSpecialty[];

  // Locations
  locations: ProviderLocation[];

  // Rating
  rating?: ProviderRating;

  // Availability
  availability: ProviderAvailability;

  // Links
  profileLink: LinkField; // Link to provider's detailed profile page
  schedulingLink?: LinkField; // Link to scheduling (if onlineScheduling is true)
}

/**
 * Provider Card Component Props
 */
export interface ProviderCardProps {
  provider: ProviderData;
  userLocation?: {
    latitude: number;
    longitude: number;
  };
  onScheduleClick?: (providerId: string) => void; // Callback for scheduling CTA
  className?: string;
}

/**
 * Sitecore Field Types for Provider Card
 */
export type ProviderCardFields = ComponentProps & {
  fields: {
    // This would be populated dynamically from API
    // For Sitecore integration, this structure may vary
    ProviderData?: TextField; // JSON string of provider data
  };
  params?: Record<string, never>;
};
