/**
 * GraphQL Queries for Provider Filters and Configuration
 *
 * Based on BSW Provider API Integration Specification
 */

import { gql } from '@apollo/client';

/**
 * 1. Provider Filters Query
 * Retrieves all Provider Filters except City and Insurance
 * Context Item: {09E26F1A-B72F-4159-B2A7-23195E115BE9}
 */
export const PROVIDER_FILTERS_QUERY = gql`
  query ProviderFilters {
    item(path: "{09E26F1A-B72F-4159-B2A7-23195E115BE9}", language: "en") {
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

/**
 * 2. Settings Fields Query
 * Retrieves API configuration (PhyndApi, TypeAhead, Insurance endpoints)
 * Context Item: {8613315D-1154-4F6A-BCA9-FABCC36528A4}
 */
export const SETTINGS_FIELDS_QUERY = gql`
  query SettingsFields($contextItem: String!, $language: String!) {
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
 * 3. Provider Default Configuration Query
 * Retrieves default values for all filters
 * Context Item: {B0207D85-0EC6-42EE-AC1C-126967AD08A3}
 */
export const PROVIDER_DEFAULT_CONFIG_QUERY = gql`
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
 * 4. Dictionary Values Query
 * Retrieves localized dictionary phrases
 */
export const DICTIONARY_QUERY = gql`
  query DictionaryValues($language: String!) {
    ProviderListing: item(
      path: "/sitecore/content/Dictionary/ProviderListing"
      language: $language
    ) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    FindAProvider: item(path: "/sitecore/content/Dictionary/FindAProvider", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    Specialty: item(path: "/sitecore/content/Dictionary/Specialty", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    Distance: item(path: "/sitecore/content/Dictionary/Distance", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    Gender: item(path: "/sitecore/content/Dictionary/Gender", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    LanguagesSpoken: item(
      path: "/sitecore/content/Dictionary/LanguagesSpoken"
      language: $language
    ) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    ShowMore: item(path: "/sitecore/content/Dictionary/ShowMore", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    ShowLess: item(path: "/sitecore/content/Dictionary/ShowLess", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    NoResultsFound: item(path: "/sitecore/content/Dictionary/NoResultsFound", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    ScheduleAppointment: item(
      path: "/sitecore/content/Dictionary/ScheduleAppointment"
      language: $language
    ) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    VideoVisit: item(path: "/sitecore/content/Dictionary/VideoVisit", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    MyBSWHealth: item(path: "/sitecore/content/Dictionary/MyBSWHealth", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    Miles: item(path: "/sitecore/content/Dictionary/Miles", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    Location: item(path: "/sitecore/content/Dictionary/Location", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    SortBy: item(path: "/sitecore/content/Dictionary/SortBy", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    ResetFilters: item(path: "/sitecore/content/Dictionary/ResetFilters", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    ViewProfile: item(path: "/sitecore/content/Dictionary/ViewProfile", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    OpenNow: item(path: "/sitecore/content/Dictionary/OpenNow", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    Closed: item(path: "/sitecore/content/Dictionary/Closed", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    Loading: item(path: "/sitecore/content/Dictionary/Loading", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    ApplyFilters: item(path: "/sitecore/content/Dictionary/ApplyFilters", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    OnlineBooking: item(path: "/sitecore/content/Dictionary/OnlineBooking", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    VideoVisitAvailable: item(
      path: "/sitecore/content/Dictionary/VideoVisitAvailable"
      language: $language
    ) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    FilterBy: item(path: "/sitecore/content/Dictionary/FilterBy", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    ClearAll: item(path: "/sitecore/content/Dictionary/ClearAll", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    ProviderFound: item(path: "/sitecore/content/Dictionary/ProviderFound", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    ProvidersFound: item(path: "/sitecore/content/Dictionary/ProvidersFound", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    MilesAway: item(path: "/sitecore/content/Dictionary/MilesAway", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    Phone: item(path: "/sitecore/content/Dictionary/Phone", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
    Directions: item(path: "/sitecore/content/Dictionary/Directions", language: $language) {
      field(name: "Phrase") {
        jsonValue
      }
    }
  }
`;

/**
 * Helper Types for GraphQL Responses
 */

export interface FilterOption {
  name: string;
  FilterName: { jsonValue: { value: string } };
  FilterValue: { jsonValue: { value: string } };
  FilterOrder: { jsonValue: { value: number } };
}

export interface FilterGroup {
  name: string;
  children: {
    results: FilterOption[];
  };
}

export interface ProviderFiltersResponse {
  item: {
    children: {
      results: FilterGroup[];
    };
  };
}

export interface SettingsField {
  name: string;
  jsonValue: { value: string };
}

export interface SettingsFieldsResponse {
  item: {
    id: string;
    name: string;
    template: {
      id: string;
      name: string;
    };
    fields: SettingsField[];
  };
}

export interface DictionaryValue {
  field: {
    jsonValue: { value: string };
  };
}

export interface DictionaryResponse {
  [key: string]: DictionaryValue;
}
