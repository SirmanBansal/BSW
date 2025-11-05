# Component Map Configuration Fix

## Problem
The Sitecore component map was auto-generating with non-component files, causing duplicate identifier errors:
- `Module parse failed: Identifier 'index' has already been declared`
- Type definition files (`.types.ts`)
- Example files (`.example.tsx`)
- Utility files (`utils/*`)
- Hook files (`hooks/*`)
- Index/barrel export files (`index.ts`, `index.tsx`)

## Root Cause
The `sitecore.cli.config.ts` file's component map configuration had insufficient exclusion patterns, causing the Sitecore CLI tool to register non-component files when running:
```bash
npm run sitecore-tools:generate-map
```

## Permanent Solution
Updated `sitecore.cli.config.ts` with comprehensive exclusion patterns:

```typescript
componentMap: {
  paths: ['src/components'],
  // Exclude content-sdk auxillary components, types, examples, utilities, hooks, and index files
  exclude: [
    'src/components/content-sdk/*',
    'src/components/*.test.tsx',
    'src/components/**/*.types.ts',
    'src/components/**/*.types.tsx',
    'src/components/**/*.example.tsx',
    'src/components/**/utils/**',
    'src/components/**/hooks/**',
    'src/components/**/index.ts',
    'src/components/**/index.tsx',
    'src/components/ui/**',
    'src/components/types/**',
    'src/components/**/wrapper/**',
    'src/components/**/types.ts',
    'src/components/**/types.tsx',
    'src/components/ProviderInsurance.types.ts',
    'src/components/LocalizedTabSwitcher/CustomScrollbar.tsx',
  ],
},
```

### What's Excluded:
1. **Type Files**: `*.types.ts`, `*.types.tsx`, `types.ts`, `types.tsx`
2. **Example Files**: `*.example.tsx`
3. **Utility Directories**: `**/utils/**`
4. **Hook Directories**: `**/hooks/**`
5. **Index Files**: `**/index.ts`, `**/index.tsx` (barrel exports)
6. **UI Components**: `ui/**` (not Sitecore components)
7. **Type Directories**: `types/**`
8. **Wrapper Directories**: `**/wrapper/**`
9. **Specific Files**: `ProviderInsurance.types.ts`, `CustomScrollbar.tsx`

## Generated Component Map
After regeneration, `.sitecore/component-map.ts` now only contains:
- ✅ Actual renderable Sitecore components
- ✅ No duplicate identifiers
- ✅ No type files
- ✅ No utility/helper files
- ✅ No example files

## How to Regenerate
If the component map needs to be regenerated in the future:

```bash
# Clear Next.js cache (optional but recommended)
npm run sitecore-tools:generate-map

# Or as part of the dev/build process
npm run dev
npm run build
```

The exclusion patterns will automatically prevent problematic files from being included.

## Before & After

### Before (Problematic)
```typescript
import * as ProviderListingResultstypes from 'src/components/ProviderListingResults/ProviderListingResults.types';
import * as ProviderListingResults from 'src/components/ProviderListingResults/ProviderListingResults';
import * as ProviderListingResultsexample from 'src/components/ProviderListingResults/ProviderListingResults.example';
import * as index from 'src/components/ProviderListingResults/index';
import * as providerMapper from 'src/components/ProviderListingResults/utils/providerMapper';
import * as useProviderSearch from 'src/components/ProviderListingResults/hooks/useProviderSearch';
import * as types from 'src/components/LocalizedTabSwitcher/types';
import * as CustomScrollbar from 'src/components/LocalizedTabSwitcher/CustomScrollbar';
import * as index from 'src/components/LocalizedTabSwitcher/wrapper/CustomScrollbar/index'; // ❌ DUPLICATE

export const componentMap = new Map([
  // ... many non-component entries
  ['ProviderListingResultstypes', ProviderListingResultstypes], // ❌ Type file
  ['ProviderListingResultsexample', ProviderListingResultsexample], // ❌ Example file
  ['index', index], // ❌ Duplicate
  ['providerMapper', providerMapper], // ❌ Utility
  ['useProviderSearch', useProviderSearch], // ❌ Hook
]);
```

### After (Clean)
```typescript
import * as ProviderListingResults from 'src/components/ProviderListingResults';
import * as LocalizedTabSwitcher from 'src/components/LocalizedTabSwitcher/LocalizedTabSwitcher';

export const componentMap = new Map([
  // ... only actual components
  ['ProviderListingResults', ProviderListingResults], // ✅ Component only
  ['LocalizedTabSwitcher', LocalizedTabSwitcher], // ✅ Component only
]);
```

## Important Notes

1. **Auto-Generated File**: `.sitecore/component-map.ts` is auto-generated. Don't manually edit it - edit `sitecore.cli.config.ts` instead.

2. **When Adding New Components**: The exclusion patterns will automatically filter out non-component files. Just ensure your component follows the naming conventions:
   - Component files: `ComponentName.tsx`
   - Type files: `ComponentName.types.ts`
   - Example files: `ComponentName.example.tsx`
   - Utilities: Place in `utils/` directory
   - Hooks: Place in `hooks/` directory

3. **Cache Issues**: If you see old errors after regeneration, clear the Next.js cache:
   ```bash
   rm -rf .next
   npm run sitecore-tools:generate-map
   ```

## Files Modified
- ✅ `sitecore.cli.config.ts` - Added comprehensive exclusion patterns
- ✅ `.sitecore/component-map.ts` - Auto-regenerated with clean output

This fix is permanent and will persist across future component map regenerations.

