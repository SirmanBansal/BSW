# Gradient Banner Component

## Overview

The `GradientBanner` component is a modern, responsive banner component designed for the Baylor Scott & White (BSW) healthcare website. It features dynamic gradient backgrounds, sticky scroll behavior, and responsive call-to-action (CTA) positioning that adapts to different screen sizes and user interactions.

## Features

### 🎨 **Dynamic Gradient Colors**
- **BSW Brand Colors**: Blue, Green, Purple, Red
- **Legacy Support**: Backward compatibility with existing color schemes
- **Random Color Option**: Automatic color selection for variety
- **Smooth Transitions**: Animated gradient changes

### 📱 **Responsive Design**
- **Desktop**: Horizontal CTA layout with diagonal gradient
- **Mobile**: Vertical CTA layout with full-width gradient
- **Tablet**: Optimized scaling and positioning

### 🔄 **Sticky Scroll Behavior**
- **Smart Activation**: Becomes sticky after 100px scroll
- **Content Scaling**: Smooth size reduction when sticky
- **Gradient Adaptation**: Full-width gradient in sticky state
- **Performance Optimized**: Throttled scroll handling

### 🎯 **Interactive CTAs**
- **Desktop**: Horizontal layout, scales with content
- **Mobile**: Fixed bottom position with scroll-based show/hide
- **Smart Hiding**: Hides when scrolling down, shows when scrolling up
- **Accessibility**: Full ARIA support and keyboard navigation

## Usage

### Basic Implementation

```tsx
import GradientBanner from 'src/core/molecules/PageTitleBanner/GradientBanner';

const MyPage = () => {
  const fields = {
    Title: { value: 'Baylor Scott & White Center for Esophageal Diseases' },
    Category: { value: 'Clinical Group' },
    IntroText: { value: 'Expert gastroenterology care for complex esophageal disorders' },
    CalltoActionLinkMain: {
      value: {
        href: '/appointments',
        text: 'Call to Schedule'
      }
    },
    CalltoActionLinkSecondary: {
      value: {
        href: '/learn-more',
        text: 'Learn More'
      }
    }
  };

  const params = {
    GradientColor: 'BSW Blue'
  };

  return (
    <GradientBanner
      fields={fields}
      params={params}
      rendering={{}}
      headerTag="h1"
    />
  );
};
```

### Sitecore Integration

```tsx
// In PageTitleBanner.tsx
const PageTitleBanner = (props: PageTitleBannerProps): JSX.Element => {
  const gradientVariants = ['Default', 'Hero', 'Path'];
  const isGradientVariant = !updatedParams.FieldNames || 
    gradientVariants.includes(updatedParams.FieldNames);

  return (
    <div className={props.params.styles} id={id}>
      {isGradientVariant ? (
        <GradientBanner
          fields={fields}
          params={updatedParams}
          rendering={props.rendering}
          headerTag="h1"
        />
      ) : (
        <PlaceholderBanner {...props} />
      )}
    </div>
  );
};
```

## Configuration

### Gradient Colors

```tsx
type GradientColor = 
  | 'BSW Blue'     // Primary brand blue
  | 'BSW Green'    // Healthcare green
  | 'BSW Purple'   // Specialty purple
  | 'BSW Red'      // Emergency/urgent red
  | 'random'       // Auto-select random color
  | 'bsw-blue'     // Legacy support
  | 'bsw-green'    // Legacy support
  | 'bsw-purple'   // Legacy support
  | 'bsw-red';     // Legacy support
```

### Field Structure

```tsx
interface GradientBannerFields {
  Title: TextField;                    // Required: Main banner title
  Category?: TextField;                // Optional: Category/breadcrumb
  IntroText?: RichTextField;          // Optional: Descriptive text
  CalltoActionLinkMain?: LinkField;   // Optional: Primary CTA
  CalltoActionLinkSecondary?: LinkField; // Optional: Secondary CTA
}
```

### Parameters

```tsx
interface GradientBannerParams {
  GradientColor?: GradientColor;      // Color scheme selection
  HeaderTag?: 'h1' | 'h2' | 'h3';   // SEO heading level
  FieldNames?: string;                // Variant selector
}
```

## Behavior Specifications

### Desktop Experience

1. **Normal State**:
   - Full height banner (300-400px)
   - Diagonal gradient background
   - Large title text (4xl-7xl)
   - Horizontal CTAs on the right
   - Category and intro text visible

2. **Sticky State** (scroll > 100px):
   - Reduced height (100px)
   - Full-width gradient background
   - Smaller title text (xl-3xl)
   - Scaled CTAs (85% size)
   - Category and intro text hidden

### Mobile Experience

1. **Banner**:
   - Full-width gradient
   - Responsive text scaling
   - No desktop CTAs visible

2. **Fixed CTAs**:
   - Fixed at bottom of screen
   - White background with backdrop blur
   - Vertical stacking
   - Hide on scroll down
   - Show on scroll up or at top

### Gradient Width Logic

```tsx
const gradientPosition = 
  hasTwoCTAs ? '65%' :    // Two CTAs need more space
  hasCTA ? '70%' :        // One CTA needs some space
  '80%';                  // No CTAs, maximum content area
```

## Accessibility Features

### ARIA Support
- `role="banner"` for landmark navigation
- `aria-label="Page title banner"` for screen readers
- `aria-describedby` linking intro text to title
- `aria-hidden` for hidden mobile CTAs

### Keyboard Navigation
- Full keyboard support for all interactive elements
- Focus management during state changes
- Proper tab order maintenance

### Screen Reader Support
- Semantic HTML structure
- Descriptive button text
- Status announcements for state changes

## Performance Optimizations

### Scroll Handling
```tsx
// Throttled scroll events using requestAnimationFrame
const handleScroll = () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      // Scroll logic here
      ticking = false;
    });
    ticking = true;
  }
};
```

### Memory Management
- Event listener cleanup on unmount
- Body style cleanup on unmount
- Optimized re-render prevention

## Testing

### Unit Tests Coverage
- ✅ Component rendering with all field combinations
- ✅ Gradient color application and fallbacks
- ✅ CTA layout and responsiveness
- ✅ Scroll behavior and sticky states
- ✅ Mobile CTA show/hide logic
- ✅ Accessibility compliance
- ✅ Error handling and edge cases
- ✅ Performance and cleanup

### Test Command
```bash
npm test GradientBanner.test.tsx
```

## Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **CSS Features**: CSS Grid, Flexbox, Custom Properties, Backdrop Filter
- **JavaScript**: ES2020+ features, Intersection Observer API

## Migration Guide

### From Legacy Banner
```tsx
// Old implementation
<PlaceholderBanner variant="default" />

// New implementation
<GradientBanner 
  params={{ FieldNames: 'Default', GradientColor: 'BSW Blue' }}
  fields={fields}
/>
```

### Color Migration
```tsx
// Legacy colors automatically supported
'bsw-blue' → 'BSW Blue'
'bsw-green' → 'BSW Green'
'bsw-purple' → 'BSW Purple'
'bsw-red' → 'BSW Red'
```

## Troubleshooting

### Common Issues

1. **Gradient Not Showing**
   - Check `GradientColor` parameter is valid
   - Verify Tailwind CSS classes are compiled
   - Ensure no CSS conflicts

2. **Sticky Behavior Not Working**
   - Verify scroll threshold (100px)
   - Check for CSS `position` conflicts
   - Ensure proper z-index stacking

3. **Mobile CTAs Not Hiding**
   - Check scroll direction detection
   - Verify mobile breakpoint classes
   - Ensure proper event listener attachment

### Debug Mode
```tsx
// Add debug logging
useEffect(() => {
  console.log('Scroll state:', { isScrolled, isScrollingDown, lastScrollY });
}, [isScrolled, isScrollingDown, lastScrollY]);
```

## Contributing

### Development Setup
1. Clone repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Run tests: `npm test`

### Code Standards
- TypeScript strict mode
- ESLint + Prettier formatting
- 100% test coverage for new features
- Accessibility compliance (WCAG 2.1 AA)

### Pull Request Process
1. Create feature branch
2. Add comprehensive tests
3. Update documentation
4. Ensure all checks pass
5. Request review from team

## Changelog

### v2.0.0 (Current)
- ✅ BSW brand color integration
- ✅ Horizontal desktop CTA layout
- ✅ Mobile scroll-based CTA behavior
- ✅ Enhanced sticky scroll behavior
- ✅ Full accessibility compliance
- ✅ Comprehensive test coverage

### v1.0.0 (Legacy)
- Basic gradient banner functionality
- Vertical CTA layout
- Limited color options
- Basic sticky behavior

---

**Maintained by**: BSW Development Team  
**Last Updated**: September 2025  
**Component Version**: 2.0.0
