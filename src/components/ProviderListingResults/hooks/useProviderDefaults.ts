/**
 * Hook to fetch Provider Default Configuration from Sitecore GraphQL
 *
 * Fetches default values for filters like:
 * - Location
 * - Distance
 * - SortBy
 * - etc.
 */

import { useState, useEffect } from 'react';
import { createGraphQLClientFactory } from '@sitecore-content-sdk/nextjs/client';
import scConfig from 'sitecore.config';

export interface ProviderDefaultConfig {
  location?: string;
  distance?: string;
  distanceRadius?: string;
  sortBy?: string;
  specialty?: string;
  gender?: string;
  insurance?: string;
  languagesSpoken?: string;
  perPage?: number;
  onlineBooking?: boolean;
  videoVisit?: boolean;
  agesSeen?: string;
  defaultLatitude?: string;
  defaultLongitude?: string;
  nationalDistance?: string;
  botsDistanceRadius?: string;
  botsSortBy?: string;
  humanDistanceRadius?: string;
  humanSortBy?: string;
}

interface UseProviderDefaultsResult {
  defaults: ProviderDefaultConfig | null;
  loading: boolean;
  error: Error | null;
}

// GraphQL query to fetch default configuration
const PROVIDER_DEFAULTS_QUERY = `
  query ProviderDefaultConfiguration($contextItem: String!, $language: String!) {
    item(path: $contextItem, language: $language) {
      id
      name
      template {
        id
        name
      }
      fields {
        name
        jsonValue
      }
    }
  }
`;

/**
 * Parse GraphQL response to extract default configuration values
 */
const parseDefaultsResponse = (response: {
  item?: {
    fields?: Array<{
      name: string;
      jsonValue?: { value?: string | boolean | number };
    }>;
  };
}): ProviderDefaultConfig => {
  const defaults: ProviderDefaultConfig = {};

  if (!response?.item?.fields) {
    console.warn('No default configuration found in GraphQL response');
    return defaults;
  }

  const fields = response.item.fields;

  for (const field of fields) {
    const fieldName = field.name;
    const value = field.jsonValue?.value;

    // Map field names to config properties
    switch (fieldName) {
      case 'Location':
        defaults.location = String(value || '');
        break;
      case 'Distance':
        defaults.distance = String(value || '');
        break;
      case 'DistanceRadius':
        defaults.distanceRadius = String(value || '');
        break;
      case 'SortBy':
        defaults.sortBy = String(value || '');
        break;
      case 'Specialty':
        defaults.specialty = String(value || '');
        break;
      case 'Gender':
        defaults.gender = String(value || '');
        break;
      case 'Insurance':
        defaults.insurance = String(value || '');
        break;
      case 'LanguagesSpoken':
        defaults.languagesSpoken = String(value || '');
        break;
      case 'PerPage':
        defaults.perPage = value ? parseInt(String(value)) : undefined;
        break;
      case 'OnlineBooking':
        defaults.onlineBooking = String(value).toLowerCase() === 'true';
        break;
      case 'VideoVisit':
        defaults.videoVisit = String(value).toLowerCase() === 'true';
        break;
      case 'AgesSeen':
        defaults.agesSeen = String(value || '');
        break;
      case 'Default Latitude':
        defaults.defaultLatitude = String(value || '');
        break;
      case 'Default Longitute':
        defaults.defaultLongitude = String(value || '');
        break;
      case 'NationalDistance':
        defaults.nationalDistance = String(value || '');
        break;
      case 'BotsDistanceRadius':
        defaults.botsDistanceRadius = String(value || '');
        break;
      case 'BotsSortBy':
        defaults.botsSortBy = String(value || '');
        break;
      case 'HumanDistanceRadius':
        defaults.humanDistanceRadius = String(value || '');
        break;
      case 'HumanSortBy':
        defaults.humanSortBy = String(value || '');
        break;
    }
  }

  return defaults;
};

/**
 * Hook to fetch provider default configuration from GraphQL
 */
export const useProviderDefaults = (language: string = 'en'): UseProviderDefaultsResult => {
  const [defaults, setDefaults] = useState<ProviderDefaultConfig | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchDefaults = async () => {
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
        const response = await graphQLClient.request<{
          item?: {
            fields?: Array<{
              name: string;
              jsonValue?: { value?: string | boolean | number };
            }>;
          };
        }>(PROVIDER_DEFAULTS_QUERY, {
          contextItem: '{B0207D85-0EC6-42EE-AC1C-126967AD08A3}',
          language,
        });

        console.log('📊 Provider Defaults GraphQL Response:', response);

        // Parse and set defaults
        const parsedDefaults = parseDefaultsResponse(response);
        setDefaults(parsedDefaults);

        console.log('✅ Parsed Default Configuration:', parsedDefaults);
        setLoading(false);
      } catch (err) {
        console.error('❌ Error fetching provider defaults:', err);
        setError(err instanceof Error ? err : new Error('Unknown error'));
        setLoading(false);
      }
    };

    fetchDefaults();
  }, [language]);

  return { defaults, loading, error };
};
