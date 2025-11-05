# Provider Card Molecule

A comprehensive card component for displaying provider information in search results and listings.

## Quick Start

```tsx
import { ProviderCard } from 'src/core/molecules/ProviderCard';

<ProviderCard
  provider={providerData}
  userLocation={userLocation}
  onScheduleClick={handleScheduleClick}
/>;
```

## Features

✅ **Responsive Design** - Adapts from mobile to desktop (1, 2, or 3 columns)  
✅ **Dynamic Data** - All information pulled from provider API  
✅ **Distance Calculation** - Automatic distance calculation from user location  
✅ **Conditional Elements** - Shows/hides based on data availability  
✅ **Accessibility Compliant** - WCAG 2.2 AA standards  
✅ **Interactive States** - Hover, focus, and active states  
✅ **Google Maps Integration** - Location links open in Google Maps  
✅ **Scheduling Integration** - CTA triggers scheduling dialog

## Components Included

- `ProviderCard.tsx` - Main component
- `ProviderCard.types.ts` - TypeScript interfaces
- `ProviderCard.test.tsx` - Comprehensive test suite
- `ProviderCard.example.tsx` - Usage examples
- `index.ts` - Barrel export

## Props

### `provider` (required)

Provider data object containing all provider information.

**Type:** `ProviderData`

**Required Fields:**

- `id` - Unique provider identifier
- `name` - Provider full name
- `credentials` - Professional credentials (MD, DO, NP, etc.)
- `specialties` - Array of specialties
- `locations` - Array of practice locations
- `availability` - Availability indicators object
- `profileLink` - Link to provider profile page

**Optional Fields:**

- `profileImage` - Provider photo (shows placeholder if missing)
- `rating` - Rating information (hidden if not available)
- `schedulingLink` - Scheduling link (required if onlineScheduling is true)

### `userLocation` (optional)

User's current location for distance calculation.

**Type:** `{ latitude: number; longitude: number }`

**Effect:** When provided, calculates and displays distance to provider's primary location.

### `onScheduleClick` (optional)

Callback function triggered when Schedule Appointment CTA is clicked.

**Type:** `(providerId: string) => void`

**Usage:** Open scheduling modal/dialog with provider context.

### `className` (optional)

Additional CSS classes for custom styling.

**Type:** `string`

## Data Structure

```typescript
interface ProviderData {
  id: string;
  name: string;
  credentials: string;
  profileImage?: ImageField;
  specialties: ProviderSpecialty[];
  locations: ProviderLocation[];
  rating?: ProviderRating;
  availability: ProviderAvailability;
  profileLink: LinkField;
  schedulingLink?: LinkField;
}
```

See `ProviderCard.types.ts` for complete interface definitions.

## Styling

All styles use design tokens from:

- `tailwind.config.ts` - Color palette, spacing, typography
- `main.css` - Custom utilities and font definitions

### Key Color Variables

- `text-primary-a3` - Blue link color (#007eb4)
- `text-primary-a3-hover` - Blue hover color (#004f6a)
- `text-secondary-a2` - Gray text color (#586f78)
- `bg-primary-b2` - Yellow star color (#ffc342)
- `bg-secondary-b1` - MyBSWHealth badge background (#fee9bc)
- `bg-secondary-c1` - Video Visit badge background (#e5f5fb)

### Spacing Tokens

- `gap-size-medium` - 1.5rem (24px) - Major sections
- `gap-size-small` - 1rem (16px) - Related elements
- `gap-size-xsmall` - 0.5rem (8px) - Inline content
- `gap-size-xxsmall` - 0.25rem (4px) - Tight spacing
- `p-size-medium` - 1.5rem (24px) - Card padding

## Responsive Breakpoints

- **Mobile:** `< 992px` - 1 column
- **Tablet:** `992px - 1199px` - 2 columns
- **Desktop:** `≥ 1200px` - 3 columns

## Grid Layout Example

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-size-medium">
  {providers.map((provider) => (
    <ProviderCard key={provider.id} provider={provider} />
  ))}
</div>
```

## Accessibility

- ✅ Semantic HTML with proper heading hierarchy
- ✅ Descriptive ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Screen reader friendly
- ✅ Color contrast meets WCAG AA standards
- ✅ Touch-friendly target sizes (44px minimum)
- ✅ Icons paired with text labels
- ✅ External links properly marked

## Icons Used

Make sure these BSW icons are available in your icon font:

- `bsw-icon-user` - User placeholder
- `bsw-icon-location` - Location pin
- `bsw-icon-star` - Filled star
- `bsw-icon-star-half` - Half star
- `bsw-icon-star-outline` - Empty star
- `bsw-icon-check` - Check mark
- `bsw-icon-video` - Video icon

## Testing

Run tests with:

```bash
npm test ProviderCard.test.tsx
```

Test coverage includes:

- Basic rendering
- Specialty display logic
- Location display logic
- Rating display
- Availability indicators
- CTA behavior
- Profile links
- Edge cases
- Accessibility features
- Responsive behavior

## Integration

### With Provider Listing Component

```tsx
import { ProviderCard } from 'src/core/molecules/ProviderCard';

function ProviderListing({ providers, userLocation }) {
  const [schedulingProviderId, setSchedulingProviderId] = useState(null);

  return (
    <>
      <h2>All locations near Dallas, TX 75201</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-size-medium">
        {providers.map((provider) => (
          <ProviderCard
            key={provider.id}
            provider={provider}
            userLocation={userLocation}
            onScheduleClick={setSchedulingProviderId}
          />
        ))}
      </div>

      {schedulingProviderId && <SchedulingModal providerId={schedulingProviderId} />}
    </>
  );
}
```

### With Sitecore Integration

```tsx
// API would provide provider data
const providerData = await fetchProviderData(providerId);

<ProviderCard provider={providerData} />;
```

## Common Patterns

### Loading State

```tsx
{
  isLoading ? (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-size-medium">
      {[...Array(6)].map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  ) : (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-size-medium">
      {providers.map((provider) => (
        <ProviderCard key={provider.id} provider={provider} />
      ))}
    </div>
  );
}
```

### No Results

```tsx
{
  providers.length === 0 ? (
    <div className="text-center py-12">
      <p>No providers found matching your criteria.</p>
    </div>
  ) : (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-size-medium">
      {providers.map((provider) => (
        <ProviderCard key={provider.id} provider={provider} />
      ))}
    </div>
  );
}
```

## Documentation

For complete specifications and implementation details, see:

- [Provider Card Documentation](../../../../docs/pages/library/components/provider-card.md)
- [Usage Examples](./ProviderCard.example.tsx)
- [Type Definitions](./ProviderCard.types.ts)

## Support

For questions or issues:

1. Check the examples in `ProviderCard.example.tsx`
2. Review the comprehensive documentation
3. Run the test suite to see expected behavior
4. Contact the development team

## Version History

- **v1.0.0** - Initial release with all core features
  - Responsive grid layout
  - Dynamic data display
  - Distance calculation
  - Rating system
  - Availability indicators
  - Scheduling integration
  - Full accessibility support
