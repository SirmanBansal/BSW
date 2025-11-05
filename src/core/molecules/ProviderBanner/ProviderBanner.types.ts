export type BackgroundVariant = 'bsw-blue' | 'bsw-green' | 'bsw-red' | 'bsw-purple';

export interface GradientConfig {
  variant: BackgroundVariant;
  separatorPosition: number;
  className: string;
}

// Provider Data Types
export interface ProviderSpecialty {
  Specialty: string;
  id: string;
  specialtyId: string;
  typeCode: string | null;
  isBoardCertified: boolean;
  aliases: string | null;
  subSpecialty: string;
  practiceFocus: string | null;
  isPrimary: boolean;
}

export interface RatingDistribution {
  [rating: string]: number;
}

export interface SubRating {
  category: string;
  rating: number;
  count: number;
}

export interface ProviderReview {
  id: string;
  rating: number;
  comment: string;
  reviewerName?: string;
  date: string;
  verified?: boolean;
}

export interface RatingSummary {
  totalReviews: number;
  averageRating: number;
  recommendationPercentage?: number;
  highlights?: string[];
}

export interface ProviderRating {
  aggregateRatings: {
    averageRating: number;
    ratingCount: number;
    reviewCount: number;
    distribution: RatingDistribution | null;
    subRatings: SubRating[];
  };
  summary: RatingSummary | null;
  reviews: ProviderReview[];
}

export interface ProviderAgeGroup {
  id: number;
  name: string;
  ageGroupId: number;
  createdDate: string;
  modifiedDate: string;
  healthSystemID: string | null;
}

export interface ProviderLanguage {
  id: number;
  name: string;
  languageId: number;
  code: string;
  isPrimary: boolean;
}

export interface LocationLanguage {
  name: string;
  code?: string;
  isPrimary?: boolean;
}

export interface ProviderLocation {
  locationID: string;
  locationName: string;
  locationPhone: string;
  locationStreet1?: string;
  locationStreet2?: string;
  locationCity?: string;
  locationState?: string;
  locationZip?: string;
  languages?: LocationLanguage[];
  openSchedules?: {
    providerId: string;
    dateAndTimes: Array<{
      date: string;
      dayString?: string;
      dateString?: string;
      times: Array<{
        time: string;
        slotLength?: number;
        timeString: string;
        departmentId?: string;
        visitTypeId?: string;
        visitTypeDisplayName?: string;
        locationId?: string;
        providerEpicId?: string | null;
      }>;
    }>;
  };
}

export interface ProviderContextData {
  providerImage?: {
    jsonValue: {
      value: string;
    };
  };
  providerName?: {
    jsonValue: {
      value: string;
    };
  };
  providerspeciality?: {
    jsonValue: {
      value: string;
    };
  };
  providerRating?: {
    jsonValue: {
      value: string;
    };
  };
  providerAgeGroupsSeen?: {
    jsonValue: {
      value: string;
    };
  };
  providerLanguage?: {
    jsonValue: {
      value: string;
    };
  } | null;
  providerAcceptingNewPatients?: {
    jsonValue: {
      value: boolean;
    };
  };
  providerReferable?: {
    jsonValue: {
      value: boolean;
    };
  };
  providerOpenSchedulingAvailable?: {
    jsonValue: {
      value: boolean;
    };
  };
  providerconsumerCallCenterNumber?: {
    jsonValue: {
      value: string;
    };
  };
  providerlocations?: {
    jsonValue: {
      value: string;
    };
  };
  providerSecondaryCTA?: {
    jsonValue: {
      value: {
        href?: string;
        text?: string;
        target?: string;
        title?: string;
        iconclass?: string;
      };
    };
  };
}

export interface ProcessedProviderData {
  name: string;
  image: string;
  specialties: ProviderSpecialty[];
  rating: ProviderRating;
  ageGroups: ProviderAgeGroup[];
  languages: ProviderLanguage[];
  acceptingNewPatients: boolean;
  referable: boolean;
  openSchedulingAvailable: boolean;
  callCenterNumber: string;
  locations: ProviderLocation[];
  primarySpecialty: string;
  hasScheduling: boolean;
  schedulingUrl?: string;
}

export interface ProviderCTA {
  text: string;
  url: string;
  phone?: string;
  variant: 'primary' | 'secondary';
  trackingData: {
    providerId: string;
    action: string;
    location: string;
  };
}

export interface SupportingInfoItem {
  id: string;
  icon: string;
  label: string;
  value: string;
  visible: boolean;
}
