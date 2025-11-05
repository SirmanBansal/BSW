/**
 * Hook to fetch Provider Configuration from Sitecore GraphQL
 *
 * Fetches:
 * 1. Filter options (Specialty, Gender, Language, etc.)
 * 2. API Settings (PhyndApi, TypeAhead endpoints)
 * 3. Default filter values
 * 4. Dictionary values for i18n
 */

import { useState, useEffect } from 'react';

export interface FilterOption {
  label: string;
  value: string;
  order: number;
}

export interface FilterOptions {
  specialties: FilterOption[];
  genders: FilterOption[];
  languages: FilterOption[];
  distances: FilterOption[];
  sortOptions: FilterOption[];
}

export interface APIConfig {
  PhyndApi: string;
  TypeAhead: string;
  GetAllMatchingInsuranceEndPoint: string;
  CityEndpoint: string;
  InsuranceEndpoint: string;
}

export interface DefaultValues {
  DefaultDistance: number;
  DefaultPerPage: number;
  DefaultSortBy: string;
}

export interface Dictionary {
  [key: string]: string;
}

interface UseProviderConfigResult {
  filterOptions: FilterOptions | null;
  apiConfig: APIConfig | null;
  defaultValues: DefaultValues | null;
  dictionary: Dictionary | null;
  loading: boolean;
  error: Error | null;
}

/**
 * Custom hook to fetch all provider configuration from Sitecore
 * Falls back to hardcoded values if GraphQL is not available
 */
export const useProviderConfig = (
  graphqlEnabled: boolean = false,
  language: string = 'en'
): UseProviderConfigResult => {
  const [filterOptions, setFilterOptions] = useState<FilterOptions | null>(null);
  const [apiConfig, setApiConfig] = useState<APIConfig | null>(null);
  const [defaultValues, setDefaultValues] = useState<DefaultValues | null>(null);
  const [dictionary, setDictionary] = useState<Dictionary | null>(null);
  const [loading] = useState<boolean>(false);
  const [error] = useState<Error | null>(null);

  useEffect(() => {
    if (!graphqlEnabled) {
      // Use hardcoded fallback values
      setFilterOptions(getHardcodedFilterOptions());
      setApiConfig(getHardcodedAPIConfig());
      setDefaultValues(getHardcodedDefaultValues());
      setDictionary(getHardcodedDictionary());
      return;
    }

    // TODO: Implement GraphQL queries when Apollo Client is set up
    // For now, use hardcoded values
    setFilterOptions(getHardcodedFilterOptions());
    setApiConfig(getHardcodedAPIConfig());
    setDefaultValues(getHardcodedDefaultValues());
    setDictionary(getHardcodedDictionary());
  }, [graphqlEnabled, language]);

  return {
    filterOptions,
    apiConfig,
    defaultValues,
    dictionary,
    loading,
    error,
  };
};

/**
 * Filter options should come from GraphQL (useProviderFilters hook)
 * This function returns empty arrays as placeholder
 */
function getHardcodedFilterOptions(): FilterOptions {
  return {
    specialties: [],
    genders: [],
    languages: [],
    distances: [],
    sortOptions: [],
  };
}

/**
 * API configuration from environment variables with fallback defaults
 */
function getHardcodedAPIConfig(): APIConfig {
  const phyndApi = process.env.NEXT_PUBLIC_PHYND_API_URL || 'https://phyndapi.bswapi.com';
  const typeAhead = process.env.NEXT_PUBLIC_PHYND_TYPEAHEAD_ENDPOINT || 'V2/Typeahead';
  const insuranceEndpoint =
    process.env.NEXT_PUBLIC_PHYND_INSURANCE_ENDPOINT || 'V3/Typeahead/GetAllMatchingInsurance';

  return {
    PhyndApi: phyndApi,
    TypeAhead: typeAhead,
    GetAllMatchingInsuranceEndPoint: insuranceEndpoint,
    CityEndpoint: `${phyndApi}/${typeAhead}/GetAllMatchingCitiesOrZipCodes`,
    InsuranceEndpoint: `${phyndApi}/${insuranceEndpoint}`,
  };
}

/**
 * Default values from environment variables with fallback defaults
 */
function getHardcodedDefaultValues(): DefaultValues {
  return {
    DefaultDistance: process.env.NEXT_PUBLIC_DEFAULT_DISTANCE
      ? parseInt(process.env.NEXT_PUBLIC_DEFAULT_DISTANCE)
      : 25,
    DefaultPerPage: process.env.NEXT_PUBLIC_DEFAULT_PER_PAGE
      ? parseInt(process.env.NEXT_PUBLIC_DEFAULT_PER_PAGE)
      : 12,
    DefaultSortBy: process.env.NEXT_PUBLIC_DEFAULT_SORT_BY || 'Distance',
  };
}

/**
 * Hardcoded dictionary (fallback)
 */
function getHardcodedDictionary(): Dictionary {
  return {
    ProviderListing: 'Provider Listing',
    FindAProvider: 'Find a Provider',
    Specialty: 'Specialty',
    Distance: 'Distance',
    Gender: 'Gender',
    LanguagesSpoken: 'Languages Spoken',
    ShowMore: 'Show More',
    ShowLess: 'Show Less',
    NoResultsFound: 'No Results Found',
    ScheduleAppointment: 'Schedule Appointment',
    VideoVisit: 'Video Visit',
    MyBSWHealth: 'MyBSWHealth',
    Miles: 'miles',
    Location: 'Location',
    SortBy: 'Sort By',
    ResetFilters: 'Reset Filters',
    ViewProfile: 'View Profile',
    OpenNow: 'Open Now',
    Closed: 'Closed',
    Loading: 'Loading...',
    ApplyFilters: 'Apply Filters',
    OnlineBooking: 'Online Booking',
    VideoVisitAvailable: 'Video Visit Available',
    FilterBy: 'Filter By',
    ClearAll: 'Clear All',
    ProviderFound: 'Provider found',
    ProvidersFound: 'Providers found',
    MilesAway: 'miles away',
    Phone: 'Phone',
    Directions: 'Directions',
  };
}
