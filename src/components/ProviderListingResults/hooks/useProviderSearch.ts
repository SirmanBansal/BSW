/**
 * Provider Search Hook
 *
 * Handles fetching provider data from Phynd API
 */

import { useState, useEffect, useCallback } from 'react';
import type {
  PhyndProvidersResponse,
  ProviderFilters,
  ProviderAPISettings,
} from '../ProviderListingResults.types';

interface UseProviderSearchResult {
  data: PhyndProvidersResponse | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Custom hook for searching providers via Phynd API
 */
export const useProviderSearch = (
  apiSettings: ProviderAPISettings | null,
  filters: ProviderFilters,
  enabled = true
): UseProviderSearchResult => {
  const [data, setData] = useState<PhyndProvidersResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const [refetchTrigger, setRefetchTrigger] = useState(0);

  const refetch = useCallback(() => {
    setRefetchTrigger((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    if (!apiSettings) {
      return;
    }

    const fetchProviders = async () => {
      setLoading(true);
      setError(null);

      try {
        // Construct API URL
        const baseUrl = `${apiSettings.PhyndApi}/V2/Provider/SearchForAllProviders`;

        // Build query parameters
        const params = new URLSearchParams();
        if (filters.keyword) {
          params.append('keyword', filters.keyword);
          params.append('vectorName', 'unified');
        }

        if (filters.location) {
          params.append('Location', filters.location);
          params.append('Distance', String(filters.distance || apiSettings.DefaultDistance));
        }

        if (filters.specialty) {
          params.append('keyword', filters.specialty);
          params.append('vectorName', 'specialty');
        }

        if (filters.gender) {
          params.append('gender', filters.gender);
        }

        if (filters.language) {
          params.append('language', filters.language);
        }

        if (filters.acceptsNewPatients !== undefined) {
          params.append('acceptsNewPatients', String(filters.acceptsNewPatients));
        }

        if (filters.videoVisit !== undefined) {
          params.append('videoVisit', String(filters.videoVisit));
        }

        if (filters.onlineBooking !== undefined) {
          params.append('onlineBooking', String(filters.onlineBooking));
        }

        if (filters.sortBy) {
          params.append('SortBy', filters.sortBy);
        } else {
          params.append('SortBy', apiSettings.DefaultSortBy);
        }

        params.append('pageNumber', String(filters.pageNumber || 1));
        params.append('perPage', String(filters.perPage || apiSettings.DefaultPerPage));

        // Make API request
        const url = `${baseUrl}?${params.toString()}`;

        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'x-bsw-clientid': 'BSWHealth.com',
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`API request failed with status ${response.status}`);
        }

        const result = await response.json();

        // Transform response to match our interface
        // The Phynd API returns providerResults with nested provider objects
        let providers = [];

        if (result.providerResults && Array.isArray(result.providerResults)) {
          // Extract provider data from nested structure
          providers = result.providerResults.map(
            (item: { provider?: Record<string, unknown>; minDistance?: number }) => {
              // Provider data is nested inside item.provider
              if (item.provider) {
                return {
                  ...item.provider,
                  minDistance: item.minDistance || 0,
                };
              }
              return item;
            }
          );
        } else if (result.providers && Array.isArray(result.providers)) {
          providers = result.providers;
        } else if (result.results && Array.isArray(result.results)) {
          providers = result.results;
        }

        const transformedData: PhyndProvidersResponse = {
          providers: providers,
          total_count:
            result.totalProviders ||
            result.total_count ||
            result.totalCount ||
            result.totalRecords ||
            0,
          page_number: result.page_number || result.pageNumber || result.currentPage || 1,
          per_page:
            result.per_page || result.perPage || result.pageSize || apiSettings.DefaultPerPage,
        };

        setData(transformedData);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('An unknown error occurred'));
        console.error('Provider search error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProviders();
  }, [apiSettings, filters, enabled, refetchTrigger]);

  return {
    data,
    loading,
    error,
    refetch,
  };
};
