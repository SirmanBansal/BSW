/**
 * Hook to fetch Provider Filters from Sitecore GraphQL
 */

import { useState, useEffect } from 'react';
import { createGraphQLClientFactory } from '@sitecore-content-sdk/nextjs/client';
import scConfig from 'sitecore.config';

interface FilterOption {
  label: string;
  value: string;
  order: number;
}

export interface ProviderFiltersData {
  specialties: FilterOption[];
  genders: FilterOption[];
  languages: FilterOption[];
  distances: FilterOption[];
  sortOptions: FilterOption[];
  ageGroups: FilterOption[];
  hospitals: FilterOption[];
  perPageOptions: FilterOption[];
}

interface ProviderFiltersResult {
  filters: ProviderFiltersData | null;
  loading: boolean;
  error: Error | null;
}

const PROVIDER_FILTERS_QUERY = `
  query ProviderFilters($language: String!) {
    item(path: "{09E26F1A-B72F-4159-B2A7-23195E115BE9}", language: $language) {
      children {
        results {
          name
          children {
            results {
              name
              FilterName: field(name: "Name") {
                jsonValue
              }
              FilterValue: field(name: "Value") {
                jsonValue
              }
              FilterOrder: field(name: "Order") {
                jsonValue
              }
            }
          }
        }
      }
    }
  }
`;

interface GraphQLFilterResponse {
  item?: {
    children?: {
      results?: Array<{
        name: string;
        children?: {
          results?: Array<{
            name: string;
            FilterName?: { jsonValue?: { value?: string } };
            FilterValue?: { jsonValue?: { value?: string } };
            FilterOrder?: { jsonValue?: { value?: string } };
          }>;
        };
      }>;
    };
  };
}

/**
 * Parse GraphQL response to extract filter options
 */
const parseFiltersResponse = (response: GraphQLFilterResponse): ProviderFiltersData => {
  const filters: ProviderFiltersData = {
    specialties: [],
    genders: [],
    languages: [],
    distances: [],
    sortOptions: [],
    ageGroups: [],
    hospitals: [],
    perPageOptions: [],
  };

  if (!response?.item?.children?.results) {
    console.warn('No filter data found in GraphQL response');
    return filters;
  }

  const filterGroups = response.item.children.results;

  for (const group of filterGroups) {
    const groupName = group.name.toLowerCase();
    const options = group.children?.results || [];

    const parsedOptions: FilterOption[] = options
      .map(
        (option: {
          name: string;
          FilterName?: { jsonValue?: { value?: string } };
          FilterValue?: { jsonValue?: { value?: string } };
          FilterOrder?: { jsonValue?: { value?: string } };
        }) => {
          const label = option.FilterName?.jsonValue?.value || option.name;
          const value = option.FilterValue?.jsonValue?.value || option.name;
          const order = parseInt(option.FilterOrder?.jsonValue?.value || '0') || 0;

          return { label, value, order };
        }
      )
      .sort((a: FilterOption, b: FilterOption) => a.order - b.order);

    // Map to the correct filter array based on group name
    if (groupName.includes('specialty') || groupName.includes('specialties')) {
      filters.specialties = parsedOptions;
    } else if (groupName.includes('gender')) {
      filters.genders = parsedOptions;
    } else if (groupName.includes('language')) {
      filters.languages = parsedOptions;
    } else if (groupName.includes('distance')) {
      filters.distances = parsedOptions;
    } else if (groupName.includes('sort')) {
      filters.sortOptions = parsedOptions;
    } else if (groupName.includes('per page') || groupName === 'per page') {
      // Check "per page" BEFORE "age" to avoid matching "page" as "age"
      filters.perPageOptions = parsedOptions;
    } else if (groupName.includes('ages') || groupName.includes('age seen')) {
      // Use "ages" (plural) or "age seen" to be more specific
      filters.ageGroups = parsedOptions;
    } else if (groupName.includes('hospital')) {
      filters.hospitals = parsedOptions;
    }
  }

  return filters;
};

/**
 * Hook to fetch provider filters from GraphQL
 */
export const useProviderFilters = (language: string = 'en'): ProviderFiltersResult => {
  const [filters, setFilters] = useState<ProviderFiltersData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        setLoading(true);
        setError(null);

        // Create GraphQL client using the factory
        const clientFactory = createGraphQLClientFactory({
          api: scConfig.api,
          retries: scConfig.retries.count,
          retryStrategy: scConfig.retries.retryStrategy,
        });

        const graphQLClient = clientFactory();

        // Execute GraphQL query
        const response = await graphQLClient.request<GraphQLFilterResponse>(
          PROVIDER_FILTERS_QUERY,
          {
            language,
          }
        );

        console.log('📊 Provider Filters GraphQL Response:', response);

        // Parse and set filters
        const parsedFilters = parseFiltersResponse(response);
        setFilters(parsedFilters);

        setLoading(false);
      } catch (err) {
        console.error('❌ Error fetching provider filters:', err);
        setError(err instanceof Error ? err : new Error('Unknown error'));
        setLoading(false);
      }
    };

    fetchFilters();
  }, [language]);

  return { filters, loading, error };
};
