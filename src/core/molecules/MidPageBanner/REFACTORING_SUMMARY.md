# MidPageBanner Color System Refactoring

## What Was Changed

### Before: Duplicated Color Definitions
The component was redefining color mappings that already existed in the brand color system:

```typescript
// ❌ Duplicated definitions
const BSW_COLORS: BSWColor[] = ['primary', 'secondary', 'tertiary', 'quaternary'];

const mapBSWColorName = (colorName?: string): BSWColor => {
  const colorMap: Record<string, BSWColor> = {
    'BSW Green': 'tertiary',
    'BSW Blue': 'primary', 
    'BSW Red': 'quaternary',
    'BSW Purple': 'secondary',
  };
  return colorMap[colorName || ''] || 'primary';
};

const getRandomColor = (): BSWColor => {
  return BSW_COLORS[Math.floor(Math.random() * BSW_COLORS.length)];
};
```

### After: Reusing Existing Brand Color System
Now uses the centralized brand color utilities:

```typescript
// ✅ Imports existing utilities
import { BSWPrimaryBrandColor } from 'src/types/brand-colors.types';
import { getRandomBrandColor } from 'src/lib/utils/brand-colors';

// ✅ Unified mapping function
const mapBrandColorToInternal = (colorName: string): BSWColor => {
  const colorMap: Record<string, BSWColor> = {
    'BSW Blue': 'primary',
    'bsw-blue': 'primary',
    'BSW Purple': 'secondary',
    'bsw-purple': 'secondary',
    'BSW Green': 'tertiary',
    'bsw-green': 'tertiary',
    'BSW Red': 'quaternary',
    'bsw-red': 'quaternary',
  };
  return colorMap[colorName] || 'primary';
};

// ✅ Simplified functions using existing utilities
const mapBSWPrimaryColorToInternal = (colorName?: BSWPrimaryBrandColor): BSWColor => {
  return colorName ? mapBrandColorToInternal(colorName) : 'primary';
};

const getRandomColor = (): BSWColor => {
  const randomBrandColor = getRandomBrandColor();
  return mapBrandColorToInternal(randomBrandColor);
};
```

## Benefits

### 1. **Single Source of Truth**
- All brand colors are now defined in `src/lib/utils/brand-colors.ts`
- No more duplicate color definitions across components

### 2. **Type Safety**
- Uses `BSWPrimaryBrandColor` type from `src/types/brand-colors.types.ts`
- Ensures consistency with the global brand color system

### 3. **Maintainability**
- Changes to brand colors only need to be made in one place
- Easier to add new colors or modify existing ones

### 4. **Consistency**
- All components using brand colors will have the same behavior
- Random color generation uses the same utility across the app

### 5. **Legacy Support**
- Handles both capitalized ('BSW Blue') and lowercase ('bsw-blue') formats
- Maintains backward compatibility

## Files Modified

1. **MidPageBannerContent.tsx**
   - Added imports for existing brand color utilities
   - Replaced duplicate color mapping with reusable functions
   - Updated random color generation to use existing utility

2. **MidPageBanner.type.ts**
   - Already using `BSWPrimaryBrandColor` type (no changes needed)

## Usage Examples

### Component Props
```typescript
// Uses BSWPrimaryBrandColor type
params: {
  BackgroundColor: 'BSW Blue' | 'BSW Green' | 'BSW Purple' | 'BSW Red'
}
```

### Color Mapping
```typescript
// Automatically maps to internal color system
'BSW Blue' → 'primary' → 'bg-primary-a3'
'BSW Green' → 'tertiary' → 'bg-tertiary-c1'
'BSW Purple' → 'secondary' → 'bg-secondary-e1'
'BSW Red' → 'quaternary' → 'bg-system-b1'
```

### Random Colors
```typescript
// Uses centralized random color utility
const randomColor = getRandomBrandColor(); // Returns any BSW brand color
const internalColor = mapBrandColorToInternal(randomColor); // Maps to internal system
```

---

**Result**: The component now properly reuses the existing brand color system instead of duplicating definitions, making it more maintainable and consistent with the rest of the application.
