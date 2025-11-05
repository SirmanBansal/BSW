# Provider Listing Environment Variables

This document describes the environment variables used by the Provider Listing Results component.

## Required Environment Variables

All environment variables must be prefixed with `NEXT_PUBLIC_` to be accessible in the browser.

### API Configuration

| Variable | Default Value | Description |
|----------|---------------|-------------|
| `NEXT_PUBLIC_PHYND_API_URL` | `https://phyndapi.bswapi.com` | Base URL for the Phynd API |
| `NEXT_PUBLIC_PHYND_TYPEAHEAD_ENDPOINT` | `V2/Typeahead` | Endpoint for location autocomplete |
| `NEXT_PUBLIC_PHYND_INSURANCE_ENDPOINT` | `V3/Typeahead/GetAllMatchingInsurance` | Endpoint for insurance autocomplete |

### Default Filter Values

| Variable | Default Value | Description |
|----------|---------------|-------------|
| `NEXT_PUBLIC_DEFAULT_DISTANCE` | `25` | Default distance radius in miles |
| `NEXT_PUBLIC_DEFAULT_PER_PAGE` | `12` | Default number of results per page |
| `NEXT_PUBLIC_DEFAULT_SORT_BY` | `Distance` | Default sort option |

## Setup

### 1. Create `.env.local` file

Create a `.env.local` file in the `headapps/bsw` directory:

```bash
# Phynd API Configuration
NEXT_PUBLIC_PHYND_API_URL=https://phyndapi.bswapi.com
NEXT_PUBLIC_PHYND_TYPEAHEAD_ENDPOINT=V2/Typeahead
NEXT_PUBLIC_PHYND_INSURANCE_ENDPOINT=V3/Typeahead/GetAllMatchingInsurance

# Default Filter Values
NEXT_PUBLIC_DEFAULT_DISTANCE=25
NEXT_PUBLIC_DEFAULT_PER_PAGE=12
NEXT_PUBLIC_DEFAULT_SORT_BY=Distance
```

### 2. Environment-Specific Configuration

For different environments (dev, staging, production), you can override these values:

**Development:**
```bash
NEXT_PUBLIC_PHYND_API_URL=https://dev-phyndapi.bswapi.com
```

**Staging:**
```bash
NEXT_PUBLIC_PHYND_API_URL=https://staging-phyndapi.bswapi.com
```

**Production:**
```bash
NEXT_PUBLIC_PHYND_API_URL=https://phyndapi.bswapi.com
```

### 3. Restart Development Server

After adding or modifying environment variables, restart your Next.js development server:

```bash
npm run dev
```

## Fallback Behavior

If environment variables are not set, the component will use the default values specified above. This ensures the application continues to work even without explicit configuration.

## API Endpoints Constructed

Based on the environment variables, the following endpoints are constructed:

| Endpoint Purpose | Constructed URL |
|------------------|-----------------|
| City/Zipcode Search | `{PHYND_API_URL}/{TYPEAHEAD_ENDPOINT}/GetAllMatchingCitiesOrZipCodes` |
| Insurance Search | `{PHYND_API_URL}/{INSURANCE_ENDPOINT}` |
| Provider Search | `{PHYND_API_URL}/V2/Provider/SearchForAllProviders` |

## Example Usage

```typescript
// In useProviderConfig.ts
const phyndApi = process.env.NEXT_PUBLIC_PHYND_API_URL || 'https://phyndapi.bswapi.com';
const typeAhead = process.env.NEXT_PUBLIC_PHYND_TYPEAHEAD_ENDPOINT || 'V2/Typeahead';

// Constructed endpoints
const cityEndpoint = `${phyndApi}/${typeAhead}/GetAllMatchingCitiesOrZipCodes`;
```

## Notes

- **Client-Side Access**: The `NEXT_PUBLIC_` prefix is required for browser access
- **Server-Side**: These variables are also available server-side
- **Build Time**: Values are embedded at build time for static pages
- **Security**: Never expose sensitive API keys or secrets with `NEXT_PUBLIC_` prefix
- **Priority**: Sitecore rendering params > Environment variables > Hardcoded defaults

