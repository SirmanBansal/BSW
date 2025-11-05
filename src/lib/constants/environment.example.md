# Dynamic Component Display Names - Examples

This document shows how the new dynamic component display names work with different rendering configurations.

## Example Scenarios

### 1. Basic Component (No Variant)
```json
{
  "rendering": {
    "componentName": "MidPageBanner"
  },
  "params": {}
}
```
**Display**: `MidPageBanner: No content configured. Check console for debug info.`

### 2. Component with Variant
```json
{
  "rendering": {
    "componentName": "PageTitleBanner"
  },
  "params": {
    "FieldNames": "PathHalfWidth"
  }
}
```
**Display**: `PageTitleBanner (PathHalfWidth): No content configured. Check console for debug info.`

### 3. Complex Component with Multiple Params
```json
{
  "rendering": {
    "componentName": "PageTitleBanner"
  },
  "params": {
    "PathSize": "large",
    "FieldNames": "PathHalfWidth",
    "DynamicPlaceholderId": "6"
  }
}
```
**Display**: `PageTitleBanner (PathHalfWidth): No content configured. Check console for debug info.`

### 4. Fallback (No Component Name)
```json
{
  "rendering": {},
  "params": {
    "FieldNames": "SomeVariant"
  }
}
```
**Display**: `Component (SomeVariant): No content configured. Check console for debug info.`

### 5. Minimal Fallback
```json
{
  "rendering": {},
  "params": {}
}
```
**Display**: `Component: No content configured. Check console for debug info.`

## Benefits

1. **Dynamic**: Uses actual component name from Sitecore rendering
2. **Informative**: Shows variant name when available
3. **Consistent**: Same message format across all components
4. **Maintainable**: Common messages defined in one place
5. **User-Friendly**: Clear identification of which component/variant has issues

## Usage in Other Components

Any component can now use this pattern:

```tsx
import { ENV, DEV_MESSAGES, getComponentDisplayName } from 'src/lib/constants/environment';

// In your component
if (!hasContent && process.env.NODE_ENV === ENV.DEVELOPMENT) {
  const displayName = getComponentDisplayName(
    rendering?.componentName,
    params?.FieldNames
  );
  
  return (
    <div className="dev-placeholder">
      {displayName}: {DEV_MESSAGES.NO_CONTENT}
    </div>
  );
}
```
