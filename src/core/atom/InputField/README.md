# InputField Atom - Complete Documentation

**Version:** 1.0  
**Last Updated:** October 30, 2025  
**Status:** Production Ready

A reusable text input component with floating label design, matching the RadioSelect atom for visual consistency.

---

## Table of Contents

1. [Features](#features)
2. [Quick Start](#quick-start)
3. [Props](#props)
4. [Usage Examples](#usage-examples)
5. [Visual States](#visual-states)
6. [Icon Usage](#icon-usage)
7. [Styling](#styling)
8. [Behavior](#behavior)
9. [Accessibility](#accessibility)
10. [Implementation Details](#implementation-details)
11. [Comparison with RadioSelect](#comparison-with-radioselect)
12. [Integration](#integration)

---

## Features

✅ **Fixed Height Design** - Consistent height in all states (no layout shifting)  
✅ **Floating Label** - Label animates to the top when focused or has value  
✅ **Smart Label Display** - Intelligently shows/hides label based on context  
✅ **Icon Support** - Optional left and right icons  
✅ **Multiple Input Types** - text, email, tel, search, url, password  
✅ **Error States** - Built-in error styling and message display  
✅ **Accessibility** - Full ARIA support and keyboard navigation  
✅ **Design System Integration** - Matches BSW design tokens and RadioSelect styling  
✅ **Perfect Vertical Alignment** - Text and icons centered consistently  
✅ **No Layout Shifting** - Prevents Cumulative Layout Shift (CLS)

---

## Quick Start

### Installation

```tsx
import { InputField } from 'src/core/atom';
```

### Basic Usage

```tsx
function MyComponent() {
  const [value, setValue] = useState('');

  return (
    <InputField
      id="my-input"
      label="Email Address"
      value={value}
      onChange={setValue}
      type="email"
      placeholder="Enter your email"
    />
  );
}
```

---

## Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `id` | `string` | Yes | - | Unique identifier for the input |
| `label` | `string` | Yes | - | Label text displayed in the input |
| `value` | `string` | Yes | - | Current input value |
| `onChange` | `(value: string) => void` | Yes | - | Callback when value changes |
| `type` | `'text' \| 'email' \| 'tel' \| 'search' \| 'url' \| 'password'` | No | `'text'` | Input type |
| `placeholder` | `string` | No | - | Placeholder text when no value |
| `disabled` | `boolean` | No | `false` | Whether the input is disabled |
| `readOnly` | `boolean` | No | `false` | Whether the input is read-only |
| `className` | `string` | No | - | Optional CSS class name |
| `leftIcon` | `string \| React.ReactNode` | No | - | Icon on the left side |
| `rightIcon` | `string \| React.ReactNode` | No | - | Icon on the right side |
| `onFocus` | `() => void` | No | - | Callback when input is focused |
| `onBlur` | `() => void` | No | - | Callback when input loses focus |
| `onKeyDown` | `(e: React.KeyboardEvent) => void` | No | - | Callback for key down events |
| `autoComplete` | `string` | No | `'off'` | Autocomplete attribute |
| `ariaLabel` | `string` | No | - | ARIA label for accessibility |
| `ariaDescribedBy` | `string` | No | - | ARIA described by |
| `error` | `boolean` | No | `false` | Whether to show error state |
| `errorMessage` | `string` | No | - | Error message to display |

---

## Usage Examples

### 1. Basic Text Input

```tsx
<InputField
  id="name"
  label="Full Name"
  value={name}
  onChange={setName}
/>
```

### 2. With Placeholder (Recommended)

```tsx
<InputField
  id="insurance"
  label="Insurance accepted"
  value={insurance}
  onChange={setInsurance}
  placeholder="Insurance accepted"
/>
```

**Smart Label Behavior:**
- When empty & not focused: Only placeholder shows (label hidden)
- When focused or has value: Label appears at top

### 3. Email Input with Validation

```tsx
const [email, setEmail] = useState('');
const [emailError, setEmailError] = useState('');

<InputField
  id="email"
  label="Email Address"
  value={email}
  onChange={setEmail}
  type="email"
  autoComplete="email"
  error={!!emailError}
  errorMessage={emailError}
/>
```

### 4. With Left Icon

```tsx
<InputField
  id="search"
  label="Search"
  value={searchTerm}
  onChange={setSearchTerm}
  type="search"
  leftIcon="search"
  placeholder="Search providers..."
/>
```

### 5. With Right Icon (Custom React Element)

```tsx
<InputField
  id="location"
  label="Location"
  value={location}
  onChange={setLocation}
  rightIcon={
    <svg className="w-4 h-4 text-secondary-a3" fill="none" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9..." />
    </svg>
  }
/>
```

### 6. With Both Icons

```tsx
<InputField
  id="search-location"
  label="Search Location"
  value={searchLocation}
  onChange={setSearchLocation}
  leftIcon="search"
  rightIcon={<LocationPinIcon />}
/>
```

### 7. Password Input

```tsx
<InputField
  id="password"
  label="Password"
  value={password}
  onChange={setPassword}
  type="password"
  autoComplete="current-password"
/>
```

### 8. Telephone Input

```tsx
<InputField
  id="phone"
  label="Phone Number"
  value={phone}
  onChange={setPhone}
  type="tel"
  autoComplete="tel"
  placeholder="(555) 123-4567"
/>
```

### 9. Disabled State

```tsx
<InputField
  id="readonly-field"
  label="Read Only"
  value="Cannot edit"
  onChange={() => {}}
  disabled
/>
```

### 10. Read-Only State

```tsx
<InputField
  id="readonly-field"
  label="Display Only"
  value={displayValue}
  onChange={() => {}}
  readOnly
/>
```

---

## Visual States

### With Placeholder (Recommended Pattern)

```
State 1: No value, Not focused (Height: 48px - Fixed)
┌─────────────────────────────┐
│                              │  ← Label hidden (opacity-0)
│ Insurance accepted           │  ← Only placeholder visible
└─────────────────────────────┘

State 2: No value, Focused (Height: 48px - Same)
┌─────────────────────────────┐
│ Insurance accepted           │  ← Label appears at top (opacity-100)
│ |                            │  ← Cursor visible, placeholder hidden
└─────────────────────────────┘

State 3: Value entered (Height: 48px - Same)
┌─────────────────────────────┐
│ Insurance accepted           │  ← Label at top
│ Blue Cross Blue Shield       │  ← Value displayed
└─────────────────────────────┘

✅ All states have IDENTICAL height (48px) - no visual jumping!
```

### Without Placeholder (Traditional Floating Label)

```
State 1: No value, Not focused
┌─────────────────────────────┐
│                              │
│ Email Address                │  ← Label centered
└─────────────────────────────┘

State 2: Focused or Has Value
┌─────────────────────────────┐
│ Email Address                │  ← Label at top
│ user@example.com             │  ← Value/cursor
└─────────────────────────────┘
```

### With Icons

```
Left Icon:
┌─────────────────────────────┐
│ Label                        │
│ 🔍 Search text here          │
└─────────────────────────────┘

Right Icon:
┌─────────────────────────────┐
│ Label                        │
│ Location text here       📍  │
└─────────────────────────────┘

Both Icons:
┌─────────────────────────────┐
│ Label                        │
│ 🔍 Search location       📍  │
└─────────────────────────────┘
```

### Error State

```
┌─────────────────────────────┐
│ Email Address                │  ← Label at top
│ invalid-email                │  ← Value in error state
└─────────────────────────────┘  ← Red border
  ⚠️ Please enter a valid email   ← Error message
```

---

## Icon Usage

### BSW Icon (String)

Pass a BSW icon class name as a string:

```tsx
leftIcon="search"  // Renders: <i class="bsw-icon-search" />
leftIcon="bsw-icon-search"  // Also valid (auto-prefixed)
```

### Custom React Element

Pass any React element for custom icons:

```tsx
leftIcon={<CustomIconComponent />}
rightIcon={
  <svg className="w-4 h-4 text-secondary-a3">
    {/* SVG path */}
  </svg>
}
```

### Icon Positioning

Icons are automatically centered vertically using:
```css
position: absolute;
top: 50%;
transform: translateY(-50%);
```

---

## Styling

### BSW Design Tokens

The component uses BSW design system tokens:

**Colors:**
- `text-primary-a2` - Input text (#003b5c)
- `text-primary-a3` - Focus ring (#007eb4)
- `text-secondary-a3` - Label, placeholder, icons (#869faa)
- `text-system-b1` - Error text (#d32f2f)
- `bg-primary-c1` - Input background (#ffffff)
- `border-secondary-a4` - Default border (#cfdce2)
- `border-primary-a3` - Focus border (#007eb4)
- `border-system-b1` - Error border (#d32f2f)

**Spacing:**
- `pt-6` - Top padding (24px)
- `pb-2` - Bottom padding (8px)
- Fixed height: 48px total

**Typography:**
- `font-sharp-sans` - Font family
- `text-sm` - Input text (14px)
- `text-xs` - Label when floating (12px)
- `leading-normal` - Line height for perfect alignment

**Borders & Effects:**
- `rounded` - Border radius (4px)
- `focus:ring-2` - Focus ring width
- `transition-all duration-200` - Smooth animations

---

## Behavior

### Label Display Logic

1. **With Placeholder:**
   - Empty & Not Focused: Label hidden (opacity-0), placeholder visible
   - Focused: Label shows at top, placeholder hidden
   - Has Value: Label shows at top, value visible

2. **Without Placeholder:**
   - Empty & Not Focused: Label centered
   - Focused or Has Value: Label at top

### Interaction Flow

```
1. User clicks input
   ↓
2. Input receives focus
   ↓
3. Label animates to top (if not already)
   ↓
4. User types text
   ↓
5. Value updates via onChange
   ↓
6. User clicks outside (blur)
   ↓
7. If empty + has placeholder → Label fades out
   If has value → Label stays at top
```

### Fixed Height Mechanism

**Problem:** Traditional floating labels cause height changes, creating visual distortion.

**Solution:**
- Fixed padding: `py-4` in all states
- Label always in DOM (visibility via opacity, not display)
- No conditional rendering of label
- Total height: 48px constant

---

## Accessibility

### WCAG Compliance

✅ **AA Level Compliant** - Meets WCAG 2.1 AA standards

### Semantic HTML

```tsx
<div> {/* Container */}
  <input id="email" type="email" /> {/* Native input */}
  <label htmlFor="email">Email</label> {/* Associated label */}
</div>
```

### ARIA Attributes

```tsx
<InputField
  id="email"
  label="Email Address"
  ariaLabel="Enter your email address"
  ariaDescribedBy="email-help"
  error={!!error}
  // Renders: aria-invalid="true" when error=true
/>
```

### Keyboard Navigation

- ✅ Tab to focus
- ✅ Shift+Tab to focus previous
- ✅ Type to input text
- ✅ Escape to clear (browser default)
- ✅ Enter to submit form (if in form)

### Screen Reader Support

- Label properly announced
- Error messages announced
- Focus states communicated
- Placeholder text announced

---

## Implementation Details

### Technical Architecture

**File Structure:**
```
InputField/
├── InputField.tsx           # Main component
├── InputField.types.ts      # TypeScript definitions
├── index.ts                 # Barrel export
├── README.md                # This file
└── InputField.example.tsx   # Usage examples
```

### Component Structure

```tsx
<div className="relative"> {/* Container */}
  
  <input /> {/* Main input element */}
  
  <label /> {/* Floating label - always in DOM */}
  
  {leftIcon && <div>{/* Left icon */}</div>}
  
  {rightIcon && <div>{/* Right icon */}</div>}
  
  {error && errorMessage && <p>{/* Error message */}</p>}
  
</div>
```

### Key Implementation Patterns

1. **Fixed Height:**
   - Consistent `py-4` padding
   - No conditional padding changes
   - Label opacity instead of display

2. **Smart Label:**
   ```tsx
   const showLabel = hasValue || isFocused || !placeholder;
   // ...
   className={!showLabel && 'opacity-0'}
   ```

3. **Icon Positioning:**
   ```tsx
   className="absolute top-1/2 -translate-y-1/2"
   ```

4. **Dynamic Padding:**
   ```tsx
   className={cn(
     'px-4', // Default
     leftIcon && 'pl-10', // Space for left icon
     rightIcon && 'pr-10'  // Space for right icon
   )}
   ```

### State Management

```tsx
const [isFocused, setIsFocused] = useState(false);

const handleFocus = () => {
  setIsFocused(true);
  onFocus?.();
};

const handleBlur = () => {
  setIsFocused(false);
  onBlur?.();
};
```

### Dependencies

**Internal:**
- `cn` utility from `src/core/lib/utils`

**External:**
- React 18+ (`useState` hook)
- TypeScript 5+

**No External UI Libraries** - Pure React implementation

---

## Comparison with RadioSelect

| Feature | RadioSelect | InputField |
|---------|-------------|------------|
| **Fixed Height** | ✅ py-4 | ✅ py-4 |
| **Floating Label** | ✅ | ✅ |
| **Placeholder Support** | ✅ | ✅ |
| **Smart Label Hiding** | ✅ | ✅ |
| **Icon Support** | Chevron only | ✅ Left & Right |
| **User Interaction** | Click & Select | Type & Input |
| **Apply/Cancel** | ✅ | ❌ (Not needed) |
| **Dropdown Menu** | ✅ | ❌ |
| **Error State** | ❌ | ✅ |
| **Multiple Types** | ❌ | ✅ (text, email, etc.) |
| **Vertical Alignment** | ✅ | ✅ |
| **Height Consistency** | ✅ 48px | ✅ 48px |

**Visual Consistency:** Both atoms use identical:
- Padding (`py-4`)
- Border styling
- Focus states
- Color tokens
- Typography
- Height (48px)

---

## Integration

### Used In

**ProviderListingResults Component:**
- `ProviderFiltersPanel.tsx` - Insurance input fields
- Mobile and desktop layouts

**Potential Use Cases:**
- Any form requiring text input
- Search boxes
- Filter inputs
- Contact forms
- User profile forms
- Settings pages

### Before Integration

```tsx
// 30+ lines of duplicate code
<div className="relative">
  <input
    id="insurance"
    type="text"
    value={filters.insurance || ''}
    onChange={(e) => handleFilterChange('insurance', e.target.value)}
    className={cn(
      'peer w-full px-4 py-4',
      'bg-white border border-gray-300 rounded-lg',
      'font-sharp-sans text-sm text-gray-900',
      'focus:outline-none focus:ring-2 focus:ring-blue-500',
      'transition-all'
    )}
  />
  <label
    htmlFor="insurance"
    className={cn(
      'absolute left-4 transition-all duration-200 pointer-events-none',
      'font-sharp-sans text-gray-500',
      filters.insurance
        ? 'top-1.5 text-xs'
        : 'top-1/2 -translate-y-1/2 text-sm peer-focus:top-1.5 peer-focus:text-xs'
    )}
  >
    Insurance accepted
  </label>
</div>
```

### After Integration

```tsx
// Clean, simple, reusable
<InputField
  id="insurance"
  label="Insurance accepted"
  value={filters.insurance || ''}
  onChange={(value) => handleFilterChange('insurance', value)}
  placeholder="Insurance accepted"
/>
```

**Line Reduction:** ~60 lines saved in ProviderFiltersPanel.tsx

---

## Benefits

### Code Quality

✅ **DRY Principle** - No duplicate input code  
✅ **Reusability** - Single component, multiple uses  
✅ **Maintainability** - Update once, apply everywhere  
✅ **Type Safety** - Full TypeScript coverage  
✅ **Documentation** - Comprehensive with examples  

### Developer Experience

✅ **Easy to Use** - Simple, intuitive API  
✅ **Well Documented** - This README + examples  
✅ **Self-Contained** - No external dependencies  
✅ **Icon Support** - Built-in, flexible  
✅ **Error Handling** - Built-in error states  

### User Experience

✅ **Visual Consistency** - Matches RadioSelect  
✅ **No Layout Shifting** - Fixed height prevents CLS  
✅ **Smooth Animations** - Professional feel  
✅ **Accessible** - WCAG compliant  
✅ **Responsive** - Works on all devices  

### Design System

✅ **Token-Based** - Uses BSW design tokens  
✅ **Scalable** - Easy to update globally  
✅ **Consistent** - Matches other atoms  
✅ **Professional** - Production-ready quality  

---

## Future Enhancements

Potential features for future versions:

- [ ] Character count display
- [ ] Input masking (phone, credit cards)
- [ ] Prefix/suffix text (e.g., "$", ".com")
- [ ] Clear button (X icon to clear value)
- [ ] Loading state (spinner while validating)
- [ ] Success state (green border, checkmark)
- [ ] Autocomplete dropdown integration
- [ ] Textarea variant (multiline)
- [ ] Number input with increment/decrement
- [ ] Date/time picker integration

---

## Related Components

### Atom Components
- **RadioSelect** - Dropdown select with radio buttons
- **CTA** - Call-to-action buttons
- **Toggle** - On/off switch

### Complex Components
- **LocationAutocomplete** - Location search with autocomplete
- **InsuranceAutocomplete** - Insurance search with autocomplete

---

## Testing

### Manual Testing Checklist

- [x] Input accepts text
- [x] Label floats to top on focus
- [x] Label floats to top with value
- [x] Placeholder shows when empty (if provided)
- [x] Icons display correctly (left/right)
- [x] Error state displays correctly
- [x] Error message shows below input
- [x] Disabled state works
- [x] Read-only state works
- [x] Height remains constant in all states
- [x] Focus states work
- [x] Keyboard navigation works
- [x] Screen reader announces correctly
- [x] No console errors
- [x] No linter errors

### Test Cases

```tsx
// Test all input types
<InputField type="text" />
<InputField type="email" />
<InputField type="tel" />
<InputField type="search" />
<InputField type="url" />
<InputField type="password" />

// Test with/without placeholder
<InputField placeholder="With placeholder" />
<InputField /> // Without placeholder

// Test with icons
<InputField leftIcon="search" />
<InputField rightIcon="location" />
<InputField leftIcon="search" rightIcon="location" />

// Test states
<InputField disabled />
<InputField readOnly />
<InputField error errorMessage="Error text" />
```

---

## Version History

### v1.0.0 (Current) - October 30, 2025

**Created:**
- Initial implementation
- Fixed height design
- Floating label with smart hiding
- Icon support (left & right)
- Error states
- Multiple input types
- Full accessibility
- Comprehensive documentation

**Integrated:**
- ProviderFiltersPanel.tsx (insurance inputs)
- Barrel export in src/core/atom/index.ts

---

## Summary

The InputField atom is **production-ready** with:

✅ **Fixed Height Design** - No layout shifting (48px constant)  
✅ **Smart Label Display** - Intelligently shows/hides based on context  
✅ **Icon Support** - Flexible left/right icon positioning  
✅ **Error States** - Built-in validation styling  
✅ **Type Safety** - Full TypeScript coverage  
✅ **Accessibility** - WCAG compliant  
✅ **Documentation** - Comprehensive with examples  
✅ **Design System** - Matches BSW tokens  
✅ **Tested** - No linter errors  
✅ **Integrated** - Already in use  

**Ready for use throughout the application!** 🎉

---

## Support & Contact

For questions or issues:
1. Check this documentation
2. Review `InputField.example.tsx`
3. Compare with `RadioSelect` atom
4. Contact the development team

---

**Document Version:** 1.0  
**Component Version:** 1.0  
**Last Updated:** October 30, 2025  
**Maintained By:** BSW Development Team
