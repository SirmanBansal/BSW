/**
 * Phynd API Provider Response Types
 */

export interface PhyndProviderLocation {
  locationName?: string;
  locationStreet1: string;
  locationCity: string;
  locationState: string;
  locationZip: string;
  distance?: number;
  coordinates?: {
    lat: number;
    lon: number;
  };
  locationPhone?: string;
  isPrimary?: string;
}

export interface PhyndProviderSpecialty {
  Specialty: string;
  isPrimary: boolean;
}

export interface PhyndProvider {
  id: string;
  npi: string;
  displayName: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  providerType: string;
  professionalTitle?: string;
  photo?: string;
  averageRatingStr?: string;
  reviewCountStr?: string;
  videoVisitFlag: boolean;
  isOpenSchedulingAvailable: boolean;
  isReferable: boolean;
  friendlyUrl: string;
  hasSlots: boolean | null;
  specialties: PhyndProviderSpecialty[];
  locations: PhyndProviderLocation[];
  acceptingNewPatients?: boolean;
  usesMyBSWhealth?: boolean;
}

export interface PhyndProvidersResponse {
  providers: PhyndProvider[];
  total_count: number;
  page_number: number;
  per_page: number;
}

/**
 * Filter Types
 */

export interface FilterOption {
  label: string;
  value: string;
}

export interface ProviderFilters {
  keyword?: string;
  location?: string;
  distance?: string; // Changed to string to match RadioSelect options
  specialty?: string;
  gender?: string;
  language?: string;
  languages?: string[]; // Multiple languages
  ageGroups?: string[]; // Age groups seen
  hospitals?: string[]; // Hospital affiliations
  acceptsNewPatients?: boolean;
  videoVisit?: boolean;
  onlineBooking?: boolean;
  insurance?: string;
  hours?: string; // Hours of operation filter
  services?: string; // Services filter
  sortBy?: string;
  pageNumber?: number;
  perPage?: number;
}

/**
 * Component Props - matches the actual Sitecore context structure
 */
export interface ProviderListingResultsProps {
  rendering: {
    uid: string;
    componentName: string;
    dataSource: string;
    params?: {
      PhyndApi?: string;
      TypeAhead?: string;
      GetAllMatchingInsuranceEndPoint?: string;
      DefaultDistance?: string;
      DefaultPerPage?: string;
      DefaultSortBy?: string;
      [key: string]: string | undefined;
    };
  };
  page?: {
    layout?: Record<string, unknown>;
    [key: string]: unknown;
  };
  api?: {
    edge?: {
      contextId?: string;
      clientContextId?: string;
      edgeUrl?: string;
    };
    local?: {
      apiKey?: string;
      apiHost?: string;
      path?: string;
    };
  };
  componentMap?: Record<string, unknown>;
  siteName?: string;
  locale?: string;
  mode?: {
    name?: string;
    isNormal?: boolean;
    isPreview?: boolean;
    isEditing?: boolean;
    [key: string]: unknown;
  };
}

/**
 * Settings from Sitecore GraphQL
 */

export interface ProviderAPISettings {
  PhyndApi: string;
  TypeAhead: string;
  GetAllMatchingInsuranceEndPoint: string;
  DefaultDistance: number;
  DefaultPerPage: number;
  DefaultSortBy: string;
}

/**
 * Dictionary Values
 */

export interface ProviderDictionary {
  ProviderListing: string;
  FindAProvider: string;
  Specialty: string;
  Distance: string;
  Gender: string;
  LanguagesSpoken: string;
  ShowMore: string;
  ShowLess: string;
  NoResultsFound: string;
  ScheduleAppointment: string;
  VideoVisit: string;
  MyBSWHealth: string;
  Miles: string;
  Location: string;
  SortBy: string;
  ResetFilters: string;
  ViewProfile: string;
  OpenNow: string;
  Closed: string;
  Loading: string;
  ApplyFilters: string;
  OnlineBooking: string;
  VideoVisitAvailable: string;
  FilterBy: string;
  ClearAll: string;
  ProviderFound: string;
  ProvidersFound: string;
  MilesAway: string;
  Phone: string;
  Directions: string;
}
