# Provider Listing Results - Complete Documentation

**Version:** 2.0  
**Last Updated:** October 30, 2025  
**Status:** Production Ready

---

## Table of Contents

1. [Overview](#overview)
2. [Quick Start](#quick-start)
3. [Features](#features)
4. [Architecture](#architecture)
5. [API Integration](#api-integration)
6. [Component Structure](#component-structure)
7. [Dynamic Filters (GraphQL)](#dynamic-filters-graphql)
8. [Atom Components](#atom-components)
9. [Data Flow](#data-flow)
10. [Configuration](#configuration)
11. [Usage Examples](#usage-examples)
12. [Responsive Design](#responsive-design)
13. [Accessibility](#accessibility)
14. [Testing](#testing)
15. [Deployment](#deployment)
16. [Troubleshooting](#troubleshooting)

---

## Overview

The **Provider Listing Results** component is a comprehensive solution for displaying healthcare provider search results. It integrates with the BSW Phynd API, provides dynamic filtering from Sitecore GraphQL, and uses custom-built atom components (RadioSelect, InputField) for a consistent user experience.

### Key Capabilities

- ✅ **Phynd API Integration** - Real-time provider data
- ✅ **100% Dynamic Filters** - All filters from GraphQL (no hardcoded data)
- ✅ **Reusable Atom Components** - RadioSelect, InputField atoms
- ✅ **Responsive Design** - Mobile, tablet, and desktop layouts
- ✅ **URL Parameter Support** - Deep linking and shareable searches
- ✅ **Location Autocomplete** - City/state/zipcode suggestions
- ✅ **Specialty Redirect** - Specialty selection redirects to custom URL
- ✅ **Pagination** - Handles large result sets
- ✅ **Accessibility** - WCAG compliant

---

## Quick Start

### Basic Usage

```tsx
import ProviderListingResults from 'src/components/ProviderListingResults';

<ProviderListingResults
  rendering={rendering}
  page={page}
  api={api}
  componentMap={componentMap}
  siteName={siteName}
  locale={locale}
  mode={mode}
/>
```

### With Sitecore

```tsx
// Component registration
import ProviderListingResults from 'src/components/ProviderListingResults';

const componentMap = new Map();
componentMap.set('ProviderListingResults', ProviderListingResults);
```

---

## Features

### 1. Provider Search
- Real-time search using Phynd API
- Keyword, location, and specialty filtering
- Distance-based results
- Sort by distance, name, or availability

### 2. Dynamic Filters (100% GraphQL)
All filters are fetched from Sitecore GraphQL with zero static fallbacks:
- **Specialties** (10+ options)
- **Gender** (3 options)
- **Ages Seen** (6 options)
- **Languages Spoken** (10+ options)
- **Hospitals** (10+ options)
- **Sort Options** (4 options)
- **Distance Radius** (5+ options)
- **Results Per Page** (2+ options)

### 3. Atom Components
Built using design system atoms for consistency:
- **RadioSelect** - Dropdown with radio buttons, Apply/Cancel actions
- **InputField** - Text input with floating label
- **CTA** - Action buttons with consistent styling

### 4. Specialty Redirect
When a specialty is selected, the component redirects to:
```
Current URL: /find-a-doctor
Select: "Cardiology"
Result: /find-a-doctor/cardiology
```

### 5. Location Autocomplete
- Typeahead search for cities, states, and zipcodes
- Debounced API calls (300ms)
- Handles API response format: `{ "zip_city": "Dallas, TX" }`
- Fixed height matching other input atoms

### 6. Mobile-First Design
All filters visible on mobile (no hidden filters):
- Location
- Distance
- Insurance
- Hours
- Services
- Primary Care Toggle
- More Filters
- Sort

---

## Architecture

### Component Hierarchy

```
ProviderListingResults/
├── ProviderFiltersPanel
│   ├── RadioSelect (Specialty) → Redirects on selection
│   ├── LocationAutocomplete (City/State/Zip)
│   ├── RadioSelect (Distance)
│   ├── InputField (Insurance)
│   ├── RadioSelect (Hours)
│   ├── RadioSelect (Services)
│   ├── Toggle (Primary Care)
│   ├── CTA (More Filters)
│   └── RadioSelect (Sort)
│
├── ProviderCard Grid
│   └── ProviderCard × N
│
├── RadioSelect (Results Per Page)
│
└── Pagination
    ├── Page Numbers
    └── Navigation Buttons
```

### Data Flow

```
1. User Action (select filter)
   ↓
2. Component State Update
   ↓
3. If Specialty → Redirect to /current-path/specialty-slug
   ↓
4. Otherwise → useProviderSearch hook
   ↓
5. Phynd API Call
   ↓
6. Data Transformation
   ↓
7. Render Provider Cards
```

---

## API Integration

### Phynd API Configuration

**Base URL:** `https://phyndapi.bswapi.com`  
**Required Header:** `x-bsw-clientid: BSWHealth.com`

### Key Endpoints

#### 1. Location Autocomplete
```
GET /V2/Typeahead/GetAllMatchingCitiesOrZipCodes?Filter={searchTerm}
```

**Response Format:**
```json
[
  { "zip_city": "New York, NY" },
  { "zip_city": "New York City, NY" },
  { "zip_city": "New York Mills, MN" }
]
```

#### 2. Provider Search
```
GET /V2/Provider/SearchForAllProviders?
  Location={location}&
  Distance={distance}&
  keyword={keyword}&
  pageNumber={page}&
  perPage={perPage}&
  SortBy={sortBy}
```

**Response Format:**
```json
{
  "providerResults": [...],
  "totalProviders": 150,
  "currentPage": 1,
  "pageSize": 12
}
```

### URL Parameters

The component reads filters from URL hash:

```
/find-a-doctor#?key=Primary%20Care&loc=75201&dist=25&gend=Female
```

| Parameter | Maps To | Example |
|-----------|---------|---------|
| `key` | keyword | "Primary Care" |
| `loc` | location | "75201" or "Dallas, TX" |
| `dist` | distance | 25 |
| `spec` | specialty | "Cardiology" |
| `gend` | gender | "Female" |
| `lang` | language | "Spanish" |
| `sD` | sortBy | "Distance" |
| `pgD` | pageNumber | 1 |

---

## Dynamic Filters (GraphQL)

### GraphQL Query

```graphql
query ProviderFilters($language: String!) {
  item(path: "{09E26F1A-B72F-4159-B2A7-23195E115BE9}", language: $language) {
    children {
      results {
        name
        children {
          results {
            name
            FilterName: field(name: "Name") { jsonValue }
            FilterValue: field(name: "Value") { jsonValue }
            FilterOrder: field(name: "Order") { jsonValue }
          }
        }
      }
    }
  }
}
```

### Filter Groups in Sitecore

Each filter group is a child folder containing filter options:

```
Provider Filters (Root)
├── Specialties/
│   ├── Cardiology
│   ├── Dermatology
│   └── Family Medicine
├── Gender/
│   ├── Any Gender
│   ├── Female
│   └── Male
├── Ages Seen/
│   ├── Infants
│   ├── Toddlers
│   └── Adults
├── Languages/
│   ├── English
│   ├── Spanish
│   └── Chinese
└── ... (other filter groups)
```

### How to Update Filters

1. Navigate to Sitecore item: `{09E26F1A-B72F-4159-B2A7-23195E115BE9}`
2. Find the filter group folder
3. Add/edit/delete child items
4. Set fields:
   - **Name**: Display label
   - **Value**: API value
   - **Order**: Sort order (0, 1, 2...)
5. Publish changes
6. Filters update automatically!

---

## Atom Components

### 1. RadioSelect

**Location:** `src/core/atom/RadioSelect/`

**Features:**
- Floating label design
- Radio button selection with preview
- Apply/Cancel actions
- Fixed height (no layout shifting)
- Icon support (chevron)

**Usage:**
```tsx
<RadioSelect
  id="specialty"
  label="Search by specialty"
  value={filters.specialty || ''}
  options={specialties}
  onChange={handleSpecialtyChange}
  placeholder="Select a specialty"
/>
```

### 2. InputField

**Location:** `src/core/atom/InputField/`

**Features:**
- Floating label design
- Fixed height matching RadioSelect
- Left and right icon support
- Error state support
- Multiple input types

**Usage:**
```tsx
<InputField
  id="insurance"
  label="Insurance accepted"
  value={insurance}
  onChange={setInsurance}
  type="text"
  placeholder="Insurance accepted"
/>
```

### 3. CTA

**Location:** `src/core/atom/CTA/`

**Features:**
- 5 variants (Primary, Secondary, Link, Outline, Ghost)
- Icon support
- Consistent hover states
- Accessibility built-in

**Usage:**
```tsx
<CTA
  text="Apply"
  variant="primary"
  onClick={handleApply}
/>
```

---

## Component Structure

### File Organization

```
ProviderListingResults/
├── ProviderListingResults.tsx       # Main component
├── ProviderFiltersPanel.tsx         # Filter UI
├── LocationAutocomplete.tsx         # City/state/zip autocomplete
├── InsuranceAutocomplete.tsx        # Insurance autocomplete
├── MoreFiltersModal.tsx             # Advanced filters modal
├── ProviderListingResults.types.ts  # TypeScript interfaces
├── index.ts                          # Barrel export
│
├── hooks/
│   ├── useProviderSearch.ts         # Phynd API integration
│   └── useProviderFilters.ts        # GraphQL filter loading
│
├── graphql/
│   └── queries.ts                    # GraphQL queries
│
├── utils/
│   └── providerMapper.ts            # Data transformation
│
└── COMPLETE_DOCUMENTATION.md        # This file
```

### Key Files

#### ProviderListingResults.tsx
- Main component orchestrating the feature
- Manages filter state
- Handles URL parameters
- Renders provider cards in responsive grid
- Integrates pagination

#### ProviderFiltersPanel.tsx
- Renders all filter inputs
- Mobile and desktop layouts
- Handles specialty redirect
- Integrates atom components

#### LocationAutocomplete.tsx
- Typeahead search for locations
- Handles `zip_city` API response format
- Fixed height matching atoms
- No location icon (clean design)

#### useProviderFilters.ts
- Fetches filter options from GraphQL
- Parses and transforms data
- Returns typed filter options
- No static fallbacks

---

## Configuration

### Sitecore Parameters

The component accepts these parameters from `rendering.params`:

```typescript
{
  PhyndApi: 'https://phyndapi.bswapi.com',
  TypeAhead: 'V2/Typeahead',
  GetAllMatchingInsuranceEndPoint: 'V3/Typeahead/GetAllMatchingInsurance',
  DefaultDistance: 25,
  DefaultPerPage: 12,
  DefaultSortBy: 'Distance'
}
```

### Default Values

```typescript
{
  pageNumber: 1,
  perPage: 12,
  sortBy: 'Distance',
  distance: 25
}
```

---

## Usage Examples

### 1. Basic Provider Search

```tsx
<ProviderListingResults
  rendering={rendering}
  page={page}
  api={api}
  componentMap={componentMap}
  siteName="bswhealth"
  locale="en"
  mode={mode}
/>
```

### 2. With URL Parameters

```
/find-a-doctor#?key=Primary%20Care&loc=Dallas,%20TX&dist=25
```

### 3. Specialty Redirect

User selects "Cardiology" → Redirects to `/find-a-doctor/cardiology`

---

## Responsive Design

### Breakpoints

- **Mobile:** `< 640px` (sm breakpoint)
- **Tablet:** `640px - 991px`
- **Desktop:** `≥ 992px` (md breakpoint)

### Layout Behavior

#### Mobile (< 640px)
- Single column filter layout
- All filters stacked vertically
- Full-width inputs
- Collapsible sections

#### Desktop (≥ 640px)
- Multi-column filter layout
- Horizontal filter rows
- Side-by-side inputs

#### Provider Grid
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns

---

## Accessibility

### WCAG Compliance

- ✅ **Keyboard Navigation** - All interactive elements
- ✅ **Screen Reader Support** - ARIA labels and descriptions
- ✅ **Focus Management** - Visible focus indicators
- ✅ **Semantic HTML** - Proper element structure
- ✅ **Color Contrast** - Meets WCAG AA standards

### ARIA Attributes

```tsx
<RadioSelect
  id="specialty"
  label="Search by specialty"
  ariaLabel="Select provider specialty"
  ariaDescribedBy="specialty-help"
/>
```

---

## Testing

### Manual Testing Checklist

- [ ] Location autocomplete returns suggestions
- [ ] Specialty selection redirects to correct URL
- [ ] Filters update provider results
- [ ] Pagination works correctly
- [ ] Mobile layout shows all filters
- [ ] Error states display properly
- [ ] Loading states show
- [ ] No console errors
- [ ] No linter errors

### Test URLs

```
# Basic search
/find-a-doctor#?loc=Dallas,%20TX&dist=25

# With specialty
/find-a-doctor#?spec=Cardiology&loc=75201

# With filters
/find-a-doctor#?key=Primary%20Care&loc=Dallas&dist=10&gend=Female
```

---

## Deployment

### Pre-Deployment Checklist

1. ✅ All components created
2. ✅ Atom components in place
3. ✅ GraphQL queries tested
4. ✅ API integration verified
5. ✅ Filters loading from Sitecore
6. ✅ No linter errors
7. ✅ Documentation complete
8. ✅ Mobile responsive
9. ✅ Accessibility tested

### Sitecore Setup

1. Create filter items in Sitecore
2. Configure API parameters
3. Add component to page layout
4. Publish changes
5. Test on all environments

---

## Troubleshooting

### Common Issues

#### 1. Filters not loading
- **Check:** GraphQL query returns data
- **Verify:** Filter path is correct: `{09E26F1A-B72F-4159-B2A7-23195E115BE9}`
- **Solution:** Ensure filter items are published

#### 2. Location autocomplete showing "[object Object]"
- **Check:** API response format
- **Solution:** Updated to handle `zip_city` property

#### 3. Specialty redirect not working
- **Check:** `handleSpecialtyChange` function
- **Solution:** Ensure URL formatting is correct

#### 4. Height inconsistency in inputs
- **Check:** Padding values
- **Solution:** All inputs use `py-4` for fixed height

#### 5. Mobile filters hidden
- **Check:** Responsive classes
- **Solution:** Updated mobile layout to show all filters

---

## Version History

### v2.0.0 (Current) - October 30, 2025
- ✅ Added RadioSelect atom component
- ✅ Added InputField atom component
- ✅ Integrated CTA atom for Apply/Cancel buttons
- ✅ Fixed LocationAutocomplete to handle `zip_city` response
- ✅ Removed location icon for cleaner design
- ✅ Added specialty redirect functionality
- ✅ Made all filters visible on mobile
- ✅ Standardized heights across all inputs
- ✅ 100% dynamic filters from GraphQL

### v1.0.0 - October 29, 2025
- ✅ Initial Phynd API integration
- ✅ Provider search and display
- ✅ Basic filtering
- ✅ Pagination
- ✅ URL parameter support

---

## Support & Contact

For questions or issues:
1. Check this documentation
2. Review the atom component docs
3. Test API endpoints directly
4. Contact the development team

---

## References

### Internal Documentation
- [RadioSelect Atom](../../core/atom/RadioSelect/README.md)
- [InputField Atom](../../core/atom/InputField/README.md)
- [CTA Atom](../../core/atom/CTA/)
- [ProviderCard Molecule](../../core/molecules/ProviderCard/)

### API Documentation
- Phynd API Base: `https://phyndapi.bswapi.com`
- Required Header: `x-bsw-clientid: BSWHealth.com`

### Design System
- [Tailwind Config](../../../tailwind.config.ts)
- [BSW Design Tokens](../../../style/main.css)

---

## Summary

The Provider Listing Results component is **production-ready** with:

✅ **100% Dynamic Filters** from GraphQL  
✅ **Reusable Atom Components** (RadioSelect, InputField, CTA)  
✅ **Phynd API Integration** with proper error handling  
✅ **Mobile-First Design** with all filters visible  
✅ **Specialty Redirect** for SEO-friendly URLs  
✅ **Location Autocomplete** with proper data handling  
✅ **Consistent Heights** across all input fields  
✅ **Comprehensive Documentation**  
✅ **Accessibility Compliant**  
✅ **No Linter Errors**  

**Ready for deployment!** 🎉

---

**Document Version:** 2.0  
**Last Updated:** October 30, 2025  
**Maintained By:** BSW Development Team

