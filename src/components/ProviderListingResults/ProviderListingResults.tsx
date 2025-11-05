/**
 * PROVIDER LISTING RESULTS Component
 *
 * Displays search results for doctors and specialists using the ProviderCard molecule.
 * Integrates with Phynd API for provider data and supports filtering, sorting, and pagination.
 */

import React, { useState, useEffect } from 'react';
import { cn } from 'src/core/lib/utils';
import { ProviderCard } from 'src/core/molecules/ProviderCard';
import { RadioSelect } from 'src/core/atom';
import { useProviderSearch } from './hooks/useProviderSearch';
import { useProviderFilters } from './hooks/useProviderFilters';
import { useProviderDefaults } from './hooks/useProviderDefaults';
import { mapPhyndProvidersToCardData } from './utils/providerMapper';
import { ProviderFiltersPanel } from './ProviderFiltersPanel';
import type {
  ProviderListingResultsProps,
  ProviderFilters,
  ProviderAPISettings,
} from './ProviderListingResults.types';

/**
 * Provider Listing Results Component
 */
const ProviderListingResults: React.FC<ProviderListingResultsProps> = ({
  rendering,
  page,
  api,
  componentMap,
  siteName,
  locale,
  mode,
}) => {
  // Debug logging to see what we're receiving
  console.log('ProviderListingResults Full Props:', {
    rendering,
    page,
    api,
    componentMap,
    siteName,
    locale,
    mode,
  });

  // Extract params from rendering.params (if they exist in Sitecore)
  const componentParams = rendering?.params || {};
  console.log('Component Params from rendering.params:', componentParams);

  // Extract API settings from Sitecore params or use defaults
  const [apiSettings] = useState<ProviderAPISettings>({
    PhyndApi: componentParams?.PhyndApi || 'https://phyndapi.bswapi.com',
    TypeAhead: componentParams?.TypeAhead || 'V2/Typeahead',
    GetAllMatchingInsuranceEndPoint:
      componentParams?.GetAllMatchingInsuranceEndPoint || 'V3/Typeahead/GetAllMatchingInsurance',
    DefaultDistance: componentParams?.DefaultDistance
      ? parseInt(componentParams.DefaultDistance)
      : 25,
    DefaultPerPage: componentParams?.DefaultPerPage ? parseInt(componentParams.DefaultPerPage) : 12,
    DefaultSortBy: componentParams?.DefaultSortBy || 'Distance',
  });

  console.log('API Settings:', apiSettings);
  console.log('Site Name:', siteName);
  console.log('Locale:', locale);
  console.log('Edit Mode:', mode?.isEditing);
  console.log('Preview Mode:', mode?.isPreview);

  // Determine if we're in Sitecore editing mode
  const isEditing = mode?.isEditing || mode?.isPreview || false;

  console.log('🎯 Component State:', {
    isEditing,
    willFetchData: !isEditing,
    mode: mode,
  });

  // Fetch default configuration from GraphQL first
  const {
    defaults: defaultConfig,
    loading: defaultsLoading,
    error: defaultsError,
  } = useProviderDefaults(locale || 'en');

  // Helper function to get initial filters from URL or defaults
  const getInitialFilters = (): ProviderFilters => {
    const defaults: ProviderFilters = {
      pageNumber: 1,
      perPage: defaultConfig?.perPage || apiSettings.DefaultPerPage,
      sortBy: defaultConfig?.sortBy || apiSettings.DefaultSortBy,
      location: defaultConfig?.location || undefined,
      distance: defaultConfig?.distanceRadius || defaultConfig?.distance || undefined,
      specialty:
        defaultConfig?.specialty && defaultConfig.specialty !== 'all'
          ? defaultConfig.specialty
          : undefined,
      gender: defaultConfig?.gender || undefined,
      insurance: defaultConfig?.insurance || undefined,
      language: defaultConfig?.languagesSpoken || undefined,
      onlineBooking: defaultConfig?.onlineBooking || undefined,
      videoVisit: defaultConfig?.videoVisit || undefined,
    };

    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1]);

      // URL params override defaults
      return {
        keyword: urlParams.get('key') || defaults.keyword,
        location: urlParams.get('loc') || defaults.location,
        distance: urlParams.get('dist') || defaults.distance,
        specialty: urlParams.get('spec') || defaults.specialty,
        gender: urlParams.get('gend') || defaults.gender,
        language: urlParams.get('lang') || defaults.language,
        insurance: defaults.insurance,
        onlineBooking: defaults.onlineBooking,
        videoVisit: defaults.videoVisit,
        sortBy: urlParams.get('sD') || defaults.sortBy,
        pageNumber: urlParams.get('pgD') ? parseInt(urlParams.get('pgD')!) : 1,
        perPage: defaults.perPage,
      };
    }

    // Server-side or no URL params - use defaults from GraphQL or API settings
    return defaults;
  };

  // State for filters - initialize with URL params or defaults
  const [filters, setFilters] = useState<ProviderFilters>(() => ({
    pageNumber: 1,
    perPage: apiSettings.DefaultPerPage,
    sortBy: apiSettings.DefaultSortBy,
  }));

  // Update filters when defaultConfig is loaded (only on initial load)
  useEffect(() => {
    if (defaultConfig && !defaultsLoading) {
      const initialFilters = getInitialFilters();
      setFilters(initialFilters);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultConfig, defaultsLoading]);

  console.log('🔍 Initial Filters:', filters);
  console.log('⚙️ API Settings:', apiSettings);

  // State for user location (for distance calculation)
  const [userLocation, setUserLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  // Fetch providers on page load (unless in editing mode)
  const shouldFetch = !isEditing;

  // Fetch providers using custom hook
  const { data, loading, error, refetch } = useProviderSearch(apiSettings, filters, shouldFetch);

  // Fetch filter options from GraphQL
  const {
    filters: filterOptions,
    loading: filtersLoading,
    error: filtersError,
  } = useProviderFilters(locale || 'en');

  console.log('📡 Hook State:', {
    shouldFetch,
    hasData: !!data,
    loading,
    hasError: !!error,
    error: error?.message,
    filters: filters,
  });

  console.log('🎨 Filter Options State:', {
    hasFilterOptions: !!filterOptions,
    filtersLoading,
    filtersError: filtersError?.message,
    filterOptions,
  });

  console.log('⚙️ Default Configuration State:', {
    hasDefaultConfig: !!defaultConfig,
    defaultsLoading,
    defaultsError: defaultsError?.message,
    defaultConfig,
  });

  console.log('data', data);
  console.log('loading', loading);
  console.log('error', error);
  console.log('refetch', refetch);
  console.log('filters', filters);
  console.log('apiSettings', apiSettings);
  console.log('isEditing', isEditing);
  console.log('userLocation', userLocation);
  console.log('siteName', siteName);
  console.log('locale', locale);
  console.log('mode', mode);
  console.log('rendering', rendering);
  console.log('page', page);
  console.log('api', api);
  console.log('componentMap', componentMap);

  // Get base URL from window or construct from siteName
  const baseUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : siteName
      ? `https://${siteName}.com`
      : 'https://bswhealth.com';

  // Debug: Log the raw API data
  if (data) {
    console.log('📊 Raw API Response Data:', {
      total_count: data.total_count,
      page_number: data.page_number,
      per_page: data.per_page,
      providers_count: data.providers?.length || 0,
      first_provider_sample: data.providers?.[0]
        ? {
            id: data.providers[0].id,
            displayName: data.providers[0].displayName,
            locations: data.providers[0].locations?.length || 0,
            specialties: data.providers[0].specialties?.length || 0,
          }
        : 'No providers',
    });
  }

  // Map providers to card data
  const providerCards = data ? mapPhyndProvidersToCardData(data.providers, baseUrl) : [];

  /**
   * Available Sitecore Context Data for future use:
   *
   * - api.edge: Sitecore Edge API configuration
   *   - edgeUrl: Edge platform URL
   *   - contextId: Context identifier
   *   - clientContextId: Client-specific context ID
   *
   * - api.local: Local Sitecore API configuration
   *   - apiHost: Local API host
   *   - apiKey: API key for authentication
   *
   * - page: Full page layout data
   *   - page.layout.sitecore.context: Page context (breadcrumbs, itemPath, etc.)
   *   - page.layout.sitecore.route: Current route data with fields
   *
   * - locale: Current language (e.g., "en", "es")
   *   Can be used for i18n/localization
   *
   * - siteName: Current site name (e.g., "bswhealth")
   *   Can be used for multi-site logic
   *
   * - mode: Current rendering mode
   *   - isEditing: Whether in Sitecore editing mode
   *   - isPreview: Whether in preview mode
   *   - isNormal: Whether in normal rendering mode
   */

  // Handle scheduling click
  const handleScheduleClick = (providerId: string) => {
    console.log('Schedule appointment for provider:', providerId);
    // Implement scheduling modal/dialog logic here
  };

  // URL parameters are now read in getInitialFilters() during state initialization
  // This ensures the first API call uses the correct filters from the URL

  // Get user's geolocation for distance calculation
  useEffect(() => {
    if (typeof window !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          console.warn('Could not get user location:', error);
        }
      );
    }
  }, []);
  console.log('providerCards', providerCards);
  // Editing mode placeholder
  if (isEditing) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="border-2 border-dashed border-primary-b2 rounded-lg p-8 bg-primary-a4/10">
          <div className="text-center">
            <h2 className="text-2xl font-sharp-sans-bold text-primary-a2 mb-2">
              Provider Listing Results Component
            </h2>
            <p className="text-secondary-a2 font-sharp-sans-book mb-4">
              This component will display provider search results from the Phynd API.
            </p>
            <div className="text-sm text-secondary-a3 font-sharp-sans-book">
              <p className="mb-2">
                <strong>Site:</strong> {siteName || 'Not specified'}
              </p>
              <p className="mb-2">
                <strong>Locale:</strong> {locale || 'Not specified'}
              </p>
              <p className="mb-2">
                <strong>Mode:</strong> {mode?.name || 'Not specified'}
              </p>
              <p className="mb-2">
                <strong>API Endpoint:</strong> {apiSettings.PhyndApi}
              </p>
              <p>
                <strong>Component ID:</strong> {rendering.uid}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Loading state
  if (loading && !data) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-a3"></div>
            <p className="mt-4 text-lg text-secondary-a2 font-sharp-sans-semibold">
              Loading providers...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-system-b3 border border-system-b1 rounded-md p-6">
          <h2 className="text-xl font-sharp-sans-bold text-system-b1 mb-2">
            Error Loading Providers
          </h2>
          <p className="text-secondary-a2 font-sharp-sans-book">{error.message}</p>
          <button
            onClick={refetch}
            className="mt-4 px-4 py-2 bg-primary-b2 text-primary-a2 font-sharp-sans-bold rounded hover:bg-interaction-hover-bg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }
  console.log('data', data);
  console.log('providerCards', providerCards);

  // Results section heading
  const locationText = filters.location;
  const resultCount = data?.total_count || 0;
  const resultText = resultCount === 1 ? 'Provider found' : 'Providers found';
  const hasNoResults = data && providerCards.length === 0;

  // Per page options from GraphQL ONLY - NO STATIC FALLBACK
  const perPageOptions =
    filterOptions?.perPageOptions?.map((o) => ({
      label: o.label,
      value: parseInt(o.value),
    })) || [];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Filters Section - Full Width at Top */}
      <div className="mb-8">
        <ProviderFiltersPanel
          filters={filters}
          onFilterChange={setFilters}
          resultCount={resultCount}
          isLoading={loading}
          apiUrl={apiSettings.PhyndApi}
          insuranceApiUrl={`${apiSettings.PhyndApi}/${apiSettings.GetAllMatchingInsuranceEndPoint}`}
          filterOptions={filterOptions}
        />
      </div>

      {/* Section Heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-sharp-sans-bold text-primary-a2 mb-2">
          {locationText ? `All locations near ${locationText}` : 'Provider Search Results'}
        </h1>
        <p className="text-lg text-secondary-a2 font-sharp-sans-semibold">
          {resultCount} {resultText}
        </p>
      </div>

      {/* Results Section */}
      <div>
        {/* No Results Message */}
        {hasNoResults && (
          <div className="text-center py-12">
            <h2 className="text-2xl font-sharp-sans-bold text-primary-a2 mb-4">
              No Providers Found
            </h2>
            <p className="text-lg text-secondary-a2 font-sharp-sans-book mb-6">
              We couldn&apos;t find any providers matching your search criteria. Try adjusting your
              filters.
            </p>
            <button
              onClick={() => {
                setFilters({ pageNumber: 1, perPage: 12, sortBy: 'Distance' });
                refetch();
              }}
              className="px-6 py-3 bg-primary-b2 text-primary-a2 font-sharp-sans-bold rounded hover:bg-interaction-hover-bg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Provider Grid */}
        {!hasNoResults && (
          <div
            className={cn(
              'grid gap-size-medium mb-8',
              'grid-cols-1',
              'md:grid-cols-2',
              'lg:grid-cols-3'
            )}
          >
            {providerCards.map((provider) => (
              <ProviderCard
                key={provider.id}
                provider={provider}
                userLocation={userLocation || undefined}
                onScheduleClick={handleScheduleClick}
              />
            ))}
          </div>
        )}
      </div>

      {/* Results Per Page and Pagination */}
      {data && data.total_count > 0 && (
        <div className="mt-8 space-y-6">
          {/* Results Per Page Selector */}
          <div className="flex justify-start">
            <RadioSelect
              id="results-per-page"
              label="Results per page"
              value={filters.perPage || 12}
              options={perPageOptions}
              onChange={(value) => {
                setFilters((prev) => ({
                  ...prev,
                  perPage: value as number,
                  pageNumber: 1, // Reset to first page when changing results per page
                }));
              }}
              className="w-48"
            />
          </div>

          {/* Pagination */}
          {data.total_count > data.per_page && (
            <div className="flex flex-col items-center gap-4">
              {/* Page Numbers */}
              <div className="flex items-center gap-2">
                {(() => {
                  const currentPage = filters.pageNumber || 1;
                  const totalPages = Math.ceil(data.total_count / data.per_page);
                  const pages: (number | string)[] = [];

                  // Always show first page
                  pages.push(1);

                  // Calculate range around current page
                  if (currentPage > 3) {
                    pages.push('...');
                  }

                  // Show pages around current page
                  for (
                    let i = Math.max(2, currentPage - 1);
                    i <= Math.min(totalPages - 1, currentPage + 1);
                    i++
                  ) {
                    if (!pages.includes(i)) {
                      pages.push(i);
                    }
                  }

                  // Show ellipsis and last page if needed
                  if (currentPage < totalPages - 2) {
                    pages.push('...');
                  }

                  // Always show last page if more than 1 page
                  if (totalPages > 1 && !pages.includes(totalPages)) {
                    pages.push(totalPages);
                  }

                  return pages.map((page, index) => {
                    if (page === '...') {
                      return (
                        <span
                          key={`ellipsis-${index}`}
                          className="w-10 h-10 flex items-center justify-center text-secondary-a2 font-sharp-sans-bold"
                        >
                          •••
                        </span>
                      );
                    }

                    const pageNum = page as number;
                    const isActive = pageNum === currentPage;

                    return (
                      <button
                        key={pageNum}
                        onClick={() => {
                          setFilters((prev) => ({ ...prev, pageNumber: pageNum }));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={cn(
                          'w-10 h-10 rounded-full font-sharp-sans-bold text-base transition-colors',
                          isActive
                            ? 'bg-primary-a3 text-primary-c1'
                            : 'text-secondary-a2 hover:bg-secondary-a5'
                        )}
                        aria-label={`Go to page ${pageNum}`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {pageNum}
                      </button>
                    );
                  });
                })()}

                {/* Next Button */}
                <button
                  onClick={() => {
                    const totalPages = Math.ceil(data.total_count / data.per_page);
                    if (filters.pageNumber! < totalPages) {
                      setFilters((prev) => ({ ...prev, pageNumber: prev.pageNumber! + 1 }));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  disabled={filters.pageNumber! >= Math.ceil(data.total_count / data.per_page)}
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center transition-colors',
                    filters.pageNumber! >= Math.ceil(data.total_count / data.per_page)
                      ? 'text-secondary-a4 cursor-not-allowed'
                      : 'text-secondary-a2 hover:bg-secondary-a5'
                  )}
                  aria-label="Next page"
                >
                  <i className="bsw-icon-chevron-right text-xl" aria-hidden="true" />
                </button>
              </div>

              {/* Page Info Text */}
              <p className="text-sm font-sharp-sans-book text-secondary-a2">
                Page {filters.pageNumber || 1} of {Math.ceil(data.total_count / data.per_page)}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Loading overlay for page changes */}
      {loading && data && (
        <div className="fixed inset-0 bg-primary-a2 bg-opacity-10 flex items-center justify-center z-50">
          <div className="bg-primary-c1 rounded-lg shadow-lg p-6 flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-a3"></div>
            <p className="mt-2 text-secondary-a2 font-sharp-sans-semibold">Updating results...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProviderListingResults;
