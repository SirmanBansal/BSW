# Provider Listing Results

> **📚 For comprehensive documentation, see [COMPLETE_DOCUMENTATION.md](./COMPLETE_DOCUMENTATION.md)**

A production-ready component for displaying healthcare provider search results with dynamic filtering, Phynd API integration, and custom atom components.

---

## Quick Start

```tsx
import ProviderListingResults from 'src/components/ProviderListingResults';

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

---

## Key Features

✅ **100% Dynamic Filters** - All filters from GraphQL (zero hardcoded data)  
✅ **Phynd API Integration** - Real-time provider data  
✅ **Atom Components** - RadioSelect, InputField, CTA  
✅ **Specialty Redirect** - SEO-friendly URL routing  
✅ **Location Autocomplete** - City/state/zip typeahead  
✅ **Mobile-First Design** - All filters visible on mobile  
✅ **Responsive Grid** - 1, 2, or 3 columns  
✅ **Pagination** - Handles large result sets  
✅ **Accessibility** - WCAG compliant  
✅ **URL Parameters** - Deep linking support

---

## Component Structure

```
ProviderListingResults/
├── ProviderListingResults.tsx          # Main component
├── ProviderFiltersPanel.tsx            # Filter panel with atoms
├── LocationAutocomplete.tsx            # Location typeahead
├── InsuranceAutocomplete.tsx           # Insurance typeahead
├── MoreFiltersModal.tsx                # Advanced filters modal
├── ProviderListingResults.types.ts     # TypeScript interfaces
├── index.ts                             # Exports
│
├── hooks/
│   ├── useProviderSearch.ts            # Phynd API integration
│   └── useProviderFilters.ts           # GraphQL filter loading
│
├── graphql/
│   └── queries.ts                       # GraphQL queries
│
├── utils/
│   └── providerMapper.ts               # Data transformation
│
├── README.md                            # This file (quick reference)
├── COMPLETE_DOCUMENTATION.md           # Comprehensive documentation
└── ProviderListingResults.example.tsx  # Usage examples
```

---

## API Endpoints

### Phynd API
**Base URL:** `https://phyndapi.bswapi.com`  
**Header:** `x-bsw-clientid: BSWHealth.com`

| Endpoint | Purpose |
|----------|---------|
| `/V2/Typeahead/GetAllMatchingCitiesOrZipCodes` | Location autocomplete |
| `/V2/Provider/SearchForAllProviders` | Provider search |
| `/V3/Typeahead/GetAllMatchingInsurance` | Insurance autocomplete |

### GraphQL
**Path:** `{09E26F1A-B72F-4159-B2A7-23195E115BE9}`  
**Purpose:** Dynamic filter options (specialties, gender, languages, etc.)

---

## Dynamic Filters (GraphQL)

All filters are fetched from Sitecore with no static fallbacks:

- **Specialties** (10+ options)
- **Gender** (3 options)
- **Ages Seen** (6 options)
- **Languages Spoken** (10+ options)
- **Hospitals** (10+ options)
- **Sort Options** (4 options)
- **Distance Radius** (5+ options)
- **Results Per Page** (2+ options)

To update filters: Edit items in Sitecore at the GraphQL path above, publish, and changes take effect immediately.

---

## Atom Components Used

### RadioSelect
Dropdown with radio button selection, Apply/Cancel actions, and floating label.

```tsx
<RadioSelect
  id="specialty"
  label="Search by specialty"
  value={filters.specialty}
  options={specialties}
  onChange={handleChange}
/>
```

### InputField
Text input with floating label and fixed height.

```tsx
<InputField
  id="insurance"
  label="Insurance accepted"
  value={insurance}
  onChange={setInsurance}
/>
```

### CTA
Action buttons with consistent styling.

```tsx
<CTA text="Apply" variant="primary" onClick={handleApply} />
```

---

## URL Parameters

Supports deep linking via hash parameters:

```
/find-a-doctor#?key=Primary%20Care&loc=Dallas,%20TX&dist=25&gend=Female
```

| Parameter | Maps To | Example |
|-----------|---------|---------|
| `key` | keyword | "Primary Care" |
| `loc` | location | "Dallas, TX" or "75201" |
| `dist` | distance | 25 |
| `spec` | specialty | "Cardiology" |
| `gend` | gender | "Female" |
| `lang` | language | "Spanish" |
| `sD` | sortBy | "Distance" |
| `pgD` | pageNumber | 1 |

---

## Specialty Redirect

When a user selects a specialty, the component redirects to:

```
Before: /find-a-doctor
Select: "Cardiology"
After:  /find-a-doctor/cardiology
```

This provides SEO-friendly URLs and maintains other query parameters.

---

## Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| Mobile (< 640px) | 1 column, all filters stacked |
| Tablet (640px - 991px) | 2 columns |
| Desktop (≥ 992px) | 3 columns |

---

## Testing

### Quick Test URLs

```bash
# Basic search
/find-a-doctor#?loc=Dallas,%20TX&dist=25

# With specialty
/find-a-doctor#?spec=Cardiology&loc=75201

# With filters
/find-a-doctor#?key=Primary%20Care&loc=Dallas&dist=10&gend=Female
```

### Test Checklist

- [ ] Location autocomplete shows suggestions
- [ ] Specialty redirect works
- [ ] Filters update results
- [ ] Pagination works
- [ ] Mobile shows all filters
- [ ] Loading/error states display
- [ ] No console errors

---

## Files

| File | Purpose |
|------|---------|
| `ProviderListingResults.tsx` | Main component |
| `ProviderFiltersPanel.tsx` | Filter UI |
| `LocationAutocomplete.tsx` | Location search |
| `InsuranceAutocomplete.tsx` | Insurance search |
| `MoreFiltersModal.tsx` | Advanced filters |
| `useProviderSearch.ts` | API integration |
| `useProviderFilters.ts` | GraphQL filters |
| `providerMapper.ts` | Data transformation |
| `COMPLETE_DOCUMENTATION.md` | Full documentation |
| `ProviderListingResults.example.tsx` | Usage examples |

---

## Documentation

📚 **[COMPLETE_DOCUMENTATION.md](./COMPLETE_DOCUMENTATION.md)** - Comprehensive documentation including:
- Architecture details
- Data flow diagrams
- Configuration options
- Troubleshooting guide
- Version history
- Deployment checklist

📝 **[ProviderListingResults.example.tsx](./ProviderListingResults.example.tsx)** - Code examples and usage patterns

---

## Support

For questions or issues:
1. Check [COMPLETE_DOCUMENTATION.md](./COMPLETE_DOCUMENTATION.md)
2. Review atom component docs
3. Test API endpoints directly
4. Contact the development team

---

## Version

**Current Version:** 2.0.0  
**Last Updated:** October 30, 2025  
**Status:** ✅ Production Ready

---

**Made with ❤️ by BSW Development Team**
