# Provider Defaults Hook

## Overview

The `useProviderDefaults` hook fetches default filter configuration values from Sitecore GraphQL. These defaults are automatically applied when the component loads, unless overridden by URL parameters.

## GraphQL Query

**Item ID:** `{B0207D85-0EC6-42EE-AC1C-126967AD08A3}`  
**Query:** `ProviderDefaultConfiguration`

## Default Values Fetched

The hook fetches the following default configuration values:

| Field | Type | Description |
|-------|------|-------------|
| `Location` | string | Default location (e.g., "Dallas, TX") |
| `Distance` | string | Default distance value |
| `DistanceRadius` | string | Default distance radius filter |
| `SortBy` | string | Default sort option (e.g., "Distance") |
| `Specialty` | string | Default specialty filter |
| `Gender` | string | Default gender filter |
| `Insurance` | string | Default insurance filter |
| `LanguagesSpoken` | string | Default language filter |
| `PerPage` | number | Results per page (e.g., 12) |
| `OnlineBooking` | boolean | Default online booking filter |
| `VideoVisit` | boolean | Default video visit filter |
| `AgesSeen` | string | Default age groups filter |
| `BotsDistanceRadius` | string | Bot override: distance radius |
| `BotsSortBy` | string | Bot override: sort by |
| `HumanDistanceRadius` | string | Human override: distance radius |
| `HumanSortBy` | string | Human override: sort by |
| `Default Latitude` | string | Default latitude coordinate |
| `Default Longitute` | string | Default longitude coordinate |
| `NationalDistance` | string | National search distance |

## Usage

```tsx
import { useProviderDefaults } from './hooks/useProviderDefaults';

const MyComponent = () => {
  const { defaults, loading, error } = useProviderDefaults('en');

  if (loading) return <div>Loading defaults...</div>;
  if (error) return <div>Error loading defaults</div>;

  console.log('Default Location:', defaults?.location);
  console.log('Default Distance:', defaults?.distanceRadius);
  console.log('Default Sort:', defaults?.sortBy);

  return <div>...</div>;
};
```

## Integration with ProviderListingResults

The hook is integrated in `ProviderListingResults.tsx`:

1. **Fetch defaults on mount** - The hook is called when the component mounts
2. **Apply defaults when loaded** - A `useEffect` watches for when defaults are loaded
3. **URL params override defaults** - If URL hash parameters exist, they take precedence
4. **Filter initialization order**:
   - Component renders with basic defaults (page 1, default per page, default sort)
   - GraphQL defaults load asynchronously
   - Once loaded, filters are updated with GraphQL defaults + URL overrides
   - Provider search executes with the final filter values

## Priority Order

Filters are applied in this priority order (highest to lowest):

1. **URL Hash Parameters** - User's explicit search from URL
2. **GraphQL Default Configuration** - Sitecore-configured defaults
3. **API Settings** - Hardcoded fallbacks from rendering params

## Example GraphQL Response

```json
{
  "data": {
    "item": {
      "fields": [
        { "name": "Location", "jsonValue": { "value": "Dallas, TX" } },
        { "name": "DistanceRadius", "jsonValue": { "value": "" } },
        { "name": "Distance", "jsonValue": { "value": "810" } },
        { "name": "SortBy", "jsonValue": { "value": "Distance" } },
        { "name": "PerPage", "jsonValue": { "value": "12" } }
      ]
    }
  }
}
```

## Notes

- Empty string values (`""`) are treated as `undefined` (no default)
- The `specialty` value of `"all"` is treated as `undefined` (no filter)
- All distance values are kept as strings to match RadioSelect component requirements
- Bot and Human overrides are available for traffic-specific configuration

