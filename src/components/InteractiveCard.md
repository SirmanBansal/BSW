# InteractiveCard Component

A versatile card component designed to highlight key content with optional icon/image, title, description, and CTA link. Supports multiple layout options with configurable styling and interactive hover effects.

## Features

- ✅ Three layout options (Center Aligned, Left Aligned, Top Left Aligned)
- ✅ Configurable background and hover colors (Red, Purple, Green, Yellow, White)
- ✅ Icon/Image support with colored drop shadows
- ✅ Interactive hover effects (zoom, shadow, background/border color change)
- ✅ Entire card clickable when link configured
- ✅ Static CTA text for visual indication
- ✅ Responsive design
- ✅ WCAG 2.2 AA accessibility compliant

## Usage

### Basic Example

```tsx
import InteractiveCard from 'src/components/InteractiveCard';

<InteractiveCard
  fields={{
    Title: { value: '24/7 eVisit' },
    IntroText: { value: 'Answer a few questions to get a treatment plan.' },
    CalltoActionLinkMain: { 
      value: { 
        href: '/evisit',
        text: 'Learn more'
      } 
    },
    Icon: { value: '/icons/phone.svg' },
  }}
  params={{
    FieldNames: 'InteractiveCards',
    IconPosition: 'Center Aligned Icon',
    BackgroundColor: 'BSW Yellow',
    HoverColor: 'Yellow',
    EnableZoomEffect: '1',
  }}
  rendering={{ componentName: 'InteractiveCard' }}
/>
```

## Layout Options

### 1. Center Aligned Icon
Icon on top, all content centered horizontally.

**Configuration:**
```tsx
params={{
  IconPosition: 'Center Aligned Icon'
}}
```

**Layout:**
```
     [Icon]
     Title
   Description
      CTA
```

### 2. Left Aligned Icon
Icon on left side, content on right side.

**Configuration:**
```tsx
params={{
  IconPosition: 'Left Aligned Icon'
}}
```

**Layout:**
```
[Icon]  Title
        Description
        CTA
```

### 3. Top Left Aligned Icon
Icon on top, all content left-aligned.

**Configuration:**
```tsx
params={{
  IconPosition: 'Top Left Aligned Icon'
}}
```

**Layout:**
```
[Icon]
Title
Description
CTA
```

## Props

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `Title` | `Field` | No | Card title text |
| `IntroText` | `RichTextField` | No | Card description (supports rich text) |
| `CalltoActionLinkMain` | `LinkField` | No | CTA link with text and href |
| `Icon` | `IconField` | No | Icon URL (string value) |
| `Image` | `ImageField` | No | Image field object |

### Params

| Param | Type | Default | Options | Description |
|-------|------|---------|---------|-------------|
| `FieldNames` | `string` | - | `'InteractiveCards'` | Identifies the component variant |
| `IconPosition` | `string` | `'left'` | `'Center Aligned Icon'`, `'Left Aligned Icon'`, `'Top Left Aligned Icon'` | Layout configuration |
| `BackgroundColor` | `string` | `'white'` | `'BSW Red'`, `'BSW Purple'`, `'BSW Green'`, `'BSW Yellow'`, `'BSW White'` | Card background color (case-insensitive) |
| `HoverColor` | `string` | Same as BackgroundColor | `'Red'`, `'Purple'`, `'Green'`, `'Yellow'`, `'White'` | Hover state color (case-insensitive) |
| `EnableZoomEffect` | `string` | `'1'` | `'1'`, `'0'` | Enable/disable zoom on hover |
| `RenderingIdentifier` | `string` | - | Any string | Unique ID for the card |
| `styles` | `string` | - | CSS classes | Additional styling classes |

## Color Options

### Background Colors

All color parameters are **case-insensitive** and support keyword matching:

| Color | Keywords | Background | Border |
|-------|----------|------------|--------|
| 🔴 Red | `'red'`, `'Red'`, `'BSW Red'` | `#F9E8EB` | `#B12943` |
| 🟣 Purple | `'purple'`, `'Purple'`, `'BSW Purple'` | `#DACDE0` | `#5F277E` |
| 🟢 Green | `'green'`, `'Green'`, `'BSW Green'` | `#DDF5F2` | `#3F9F90` |
| 🟡 Yellow | `'yellow'`, `'Yellow'`, `'BSW Yellow'` | `#FFF8E6` | `#FFB71B` |
| ⚪ White | `'white'`, `'White'`, `'BSW White'` | `#FFFFFF` | `#FFFFFF` |

### Icon/Image Drop Shadows

Each color theme has matching drop shadows for icons/images:
- **Normal state**: Subtle colored shadow
- **Hover state**: Enhanced colored shadow with 10% scale up

## Examples

### Example 1: Yellow Card with Center Alignment

```tsx
<InteractiveCard
  fields={{
    Title: { value: '24/7 eVisit' },
    IntroText: { value: 'Get treatment within one hour.' },
    CalltoActionLinkMain: { 
      value: { href: '/evisit', text: 'Learn more' } 
    },
    Icon: { value: '/icons/phone.svg' },
  }}
  params={{
    IconPosition: 'Center Aligned Icon',
    BackgroundColor: 'BSW Yellow',
    HoverColor: 'Yellow',
    EnableZoomEffect: '1',
  }}
/>
```

### Example 2: Red Card with Left Alignment

```tsx
<InteractiveCard
  fields={{
    Title: { value: 'Urgent Care' },
    IntroText: { value: 'Find in-person care nearby.' },
    CalltoActionLinkMain: { 
      value: { href: '/urgent-care', text: 'Find location' } 
    },
    Icon: { value: '/icons/hospital.svg' },
  }}
  params={{
    IconPosition: 'Left Aligned Icon',
    BackgroundColor: 'BSW Red',
    HoverColor: 'Red',
    EnableZoomEffect: '1',
  }}
/>
```

### Example 3: Purple Card with Top-Left Alignment

```tsx
<InteractiveCard
  fields={{
    Title: { value: 'Primary Care' },
    IntroText: { value: 'Schedule routine checkups.' },
    CalltoActionLinkMain: { 
      value: { href: '/primary-care', text: 'Book appointment' } 
    },
    Icon: { value: '/icons/doctor.svg' },
  }}
  params={{
    IconPosition: 'Top Left Aligned Icon',
    BackgroundColor: 'BSW Purple',
    HoverColor: 'Purple',
    EnableZoomEffect: '1',
  }}
/>
```

### Example 4: Without Icon

```tsx
<InteractiveCard
  fields={{
    Title: { value: 'Health Resources' },
    IntroText: { value: 'Access helpful health information.' },
    CalltoActionLinkMain: { 
      value: { href: '/resources', text: 'View resources' } 
    },
  }}
  params={{
    BackgroundColor: 'BSW Green',
    HoverColor: 'Green',
  }}
/>
```

## Hover Effects

When hovering over the card:

1. **Background Color**: Changes to hover color (if specified)
2. **Border Color**: Changes to match hover theme
3. **Card Zoom**: Scales up to 105% (if enabled)
4. **Card Shadow**: Increases shadow depth
5. **Icon/Image Shadow**: Colored drop shadow appears and intensifies
6. **Icon/Image Scale**: Scales up to 110%

## Click Behavior

- **With Link**: Entire card becomes clickable, cursor changes to pointer
- **Without Link**: Card remains static, no pointer cursor
- **Edit Mode**: Card is not clickable to allow content editing

## Accessibility

The component follows WCAG 2.2 AA guidelines:

- ✅ Proper semantic HTML structure (`<h3>` for titles)
- ✅ ARIA labels on clickable cards
- ✅ Keyboard navigation support (NextLink handles this)
- ✅ Color contrast compliance
- ✅ Screen reader friendly (CTA text visible, decorative arrow)
- ✅ Focus states handled by browser/framework

## Responsive Behavior

The component is fully responsive and adapts to:
- **Mobile**: Stack vertically, adjust padding
- **Tablet**: Maintain layout, optimize spacing
- **Desktop**: Full layout with all effects

Use within a responsive grid for best results:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <InteractiveCard {...props} />
  <InteractiveCard {...props} />
  <InteractiveCard {...props} />
</div>
```

## Styling Customization

### Shadow Classes

The component uses custom shadow classes from Tailwind config:

**Card Shadow:**
- `shadow-interactive-card-shadow` - Main card elevation

**Icon Drop Shadows:**
- `drop-shadow-icon-red` / `drop-shadow-icon-red-hover`
- `drop-shadow-icon-purple` / `drop-shadow-icon-purple-hover`
- `drop-shadow-icon-green` / `drop-shadow-icon-green-hover`
- `drop-shadow-icon-yellow` / `drop-shadow-icon-yellow-hover`
- `drop-shadow-icon-white` / `drop-shadow-icon-white-hover`

### CSS Variables

All shadows and colors use CSS variables defined in `main.css`:

```css
--interactive-card-shadow: 2px 8px 10px #3a445526;
--drop-shadow-icon-red: -4px 4px 0px rgba(177, 41, 67, 0.4);
--drop-shadow-icon-red-hover: -4px 4px 0px rgba(177, 41, 67, 0.6);
/* ... and more */
```

## Integration with ContentCard

The InteractiveCard is used as a variant of the ContentCard component:

```tsx
// In ContentCard.tsx
const isInteractiveVariant = FieldNames === 'InteractiveCards';
const wrappedCard = isInteractiveVariant ? <InteractiveCard {...props} /> : card;
```

## Browser Support

- ✅ Modern browsers (Chrome, Firefox, Safari, Edge)
- ✅ CSS Grid support required
- ✅ CSS Custom Properties (CSS Variables) support required
- ✅ ES6+ JavaScript support required

## Performance Notes

- Uses CSS transitions for smooth animations
- Leverages GPU acceleration for transforms (scale, shadow)
- Optimized for 60fps hover effects
- Minimal re-renders with React hooks

## Known Limitations

1. Icon field expects a string URL, Image field expects Sitecore ImageField object
2. Maximum of one icon AND one image per card
3. CTA text is static (not clickable independently) when entire card is clickable
4. Color keywords must contain the color name (case-insensitive)

## Troubleshooting

### Card not clickable
- Check that `CalltoActionLinkMain.value.href` has a value
- Verify not in edit mode (use `useEditor` hook)

### Icon shadow not appearing
- Ensure `HoverColor` or `BackgroundColor` is set
- Check that icon/image field has a value
- Verify CSS variables are loaded

### Layout not changing
- Check `IconPosition` parameter spelling
- Ensure parameter includes correct keywords ('center', 'left', 'top')

### Colors not applying
- Verify color keywords are correct (case-insensitive)
- Check CSS variables in `main.css`
- Ensure Tailwind config is up to date

## Related Components

- `ContentCard` - Parent component that routes to InteractiveCard
- `CTA` - Used internally for CTA styling reference
- `SitecoreImage` - Handles image rendering
- `Text` / `RichText` - Handles text content rendering

## Version History

- **v1.0** - Initial release with three layouts and five color themes
- Features: Hover effects, drop shadows, accessibility compliance

---

**Component Path:** `src/components/InteractiveCard.tsx`  
**Documentation:** `src/components/InteractiveCard.md`  
**Tests:** `src/components/InteractiveCard.test.tsx`
