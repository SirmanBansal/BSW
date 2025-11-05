# PathHalfWidth Banner Component

A specialized banner variant that displays content in a two-column layout with a decorative path element, designed for pages that need to showcase both visual content and detailed information.

## Features

- **Two-Column Layout**: Left section for images, right section for content
- **Decorative Path Element**: Configurable path styling spanning from top to left
- **Static Layout**: No scroll-based behavior or compact states (unlike Gradient variant)
- **Responsive Design**: Mobile-first approach with image stacking on smaller screens
- **Flexible Content**: Supports optional image, category, title, description, and CTAs
- **Accessibility**: WCAG 2.2 AA compliant with proper ARIA labels and semantic markup
- **Configurable Path Width**: Three predefined width options (Low, Mid, High)

## Layout Structure

### Left Section
- Displays an image when provided
- If no image is provided, the text block shifts left to occupy the full space
- Image is responsive and maintains aspect ratio

### Right Section
- **Category Text**: Optional category with support for icons
- **Page Title**: Main heading (h1) with proper semantic markup
- **Description**: Optional supporting copy beneath the title
- **Location Link**: Optional link with location icon (e.g., address link)
- **CTA Buttons**: Primary and secondary call-to-action buttons

## Path Styling

- **Diagonal Accent**: Creates a diagonal accent from top-right corner extending inward
- **Right-Side Positioning**: Path element positioned on the right side of the banner
- **Configurable Colors**: Uses BSW brand colors (Blue, Green, Purple, Red, or Random)
- **Width Options**: Content authors can select from:
  - `Low`: 25% - Small diagonal accent
  - `Mid`: 35% - Medium diagonal accent (default)
  - `High`: 45% - Larger diagonal accent

## Usage

### Basic Implementation

```tsx
import { PathHalfWidthBanner } from 'src/core/molecules/PageTitleBanner/PathHalfWidthBanner';

<PathHalfWidthBanner
  fields={{
    Image: {
      value: {
        src: "/medical-facility.jpg",
        alt: "BSW Medical Facility",
        id: "facility-image"
      }
    },
    Category: { value: "Medical Center" },
    Title: { value: "Baylor Scott & White Center for Excellence" },
    IntroText: { value: "Providing comprehensive healthcare services with state-of-the-art facilities and expert medical professionals." },
    LinkText: { value: "View Location" },
    LinkUrl: {
      value: {
        href: "/locations/center-for-excellence",
        text: "123 Medical Drive, Dallas, TX"
      }
    },
    CalltoActionLinkMain: {
      value: {
        href: "/appointments",
        text: "Schedule Appointment"
      }
    },
    CalltoActionLinkSecondary: {
      value: {
        href: "/services",
        text: "View Services"
      }
    }
  }}
  params={{
    GradientColor: "BSW Blue",
    PathWidth: "Mid"
  }}
  headerTag="h1"
/>
```

### Sitecore Integration

```tsx
// In PageTitleBanner.tsx
const PageTitleBanner = (props: PageTitleBannerProps): JSX.Element => {
  const isPathHalfWidthVariant = updatedParams.FieldNames === 'PathHalfWidth';

  return (
    <div className={props.params.styles} id={id}>
      {isPathHalfWidthVariant ? (
        <PathHalfWidthBanner
          fields={fields}
          params={updatedParams}
          rendering={props.rendering}
          headerTag="h1"
        />
      ) : (
        // Other variants...
      )}
    </div>
  );
};

export const PathHalfWidth = PageTitleBanner;
```

## Configuration Options

### Path Colors
- `BSW Blue` (default): Primary brand blue
- `BSW Green`: Healthcare green
- `BSW Purple`: Specialty purple  
- `BSW Red`: Emergency/urgent red
- `random`: Auto-select random color on each page load

### Path Width Options
- `Low`: 30% - Subtle path accent
- `Mid`: 40% - Balanced visual impact (default)
- `High`: 50% - Bold decorative element

### Field Structure

```tsx
interface PathHalfWidthBannerFields {
  Image?: ImageField;           // Optional hero image
  Category?: TextField;         // Optional category text
  Title: TextField;            // Required page title
  IntroText?: RichTextField;   // Optional description
  LinkText?: TextField;        // Optional link text
  LinkUrl?: LinkField;         // Optional location/address link
  CalltoActionLinkMain?: LinkField;      // Primary CTA
  CalltoActionLinkSecondary?: LinkField; // Secondary CTA
}

interface PathHalfWidthBannerParams {
  GradientColor?: BSWBrandColorWithRandom; // Path color
  PathWidth?: 'Low' | 'Mid' | 'High';     // Path width option
}
```

## Responsive Behavior

### Desktop (1024px+)
- Two-column layout with image on left, content on right
- Image takes up 50% width with proper spacing
- Content section has left padding for visual separation
- Path element maintains proportional styling

### Tablet (768px - 1023px)
- Maintains two-column layout but with adjusted spacing
- Image and content sections stack more closely
- Path adjusts proportionally

### Mobile (< 768px)
- Image stacks above text content vertically
- Full-width layout for better readability
- Path continues to span half-width across available container
- CTA buttons stack vertically with full width

## Accessibility Features

- **Semantic HTML**: Uses proper `<section>`, `<h1>`, and other semantic elements
- **ARIA Labels**: Banner has descriptive `aria-label`
- **Focus Management**: Proper tab order and keyboard navigation
- **Screen Reader Support**: Decorative elements marked with `aria-hidden="true"`
- **Color Contrast**: High contrast text colors meet WCAG AA standards
- **Alternative Text**: Images require proper alt text
- **Heading Hierarchy**: Proper h1 usage with `id` for screen reader navigation

## Content Guidelines

### Image Requirements
- **Aspect Ratio**: 4:3 or 16:9 recommended for best visual results
- **Resolution**: Minimum 800x600px, optimized for web delivery
- **Alt Text**: Required for accessibility compliance
- **File Size**: Optimized for web performance (< 500KB recommended)

### Text Content
- **Title**: Keep concise but descriptive (recommended 40-60 characters)
- **Category**: Short, descriptive category (1-3 words)
- **Description**: Supporting copy, 1-2 sentences maximum
- **CTA Text**: Action-oriented, specific (e.g., "Schedule Appointment" vs "Click Here")

## Performance Considerations

- **Image Optimization**: Uses `loading="eager"` for above-the-fold content
- **Responsive Images**: Implements `sizes` attribute for optimal loading
- **CSS Performance**: Uses CSS transforms and clip-path for efficient rendering
- **Accessibility**: Minimal impact on screen reader performance

## Browser Support

- **Modern Browsers**: Full support in Chrome, Firefox, Safari, Edge
- **CSS Features**: Uses `clip-path` (supported in all modern browsers)
- **Fallbacks**: Graceful degradation for older browsers
- **Mobile**: Full support on iOS Safari and Android Chrome

## Testing

The component includes comprehensive unit tests covering:
- Content rendering with and without images
- Path width configuration options
- Accessibility attributes and ARIA labels
- Responsive behavior simulation
- CTA button functionality
- Error handling for missing content

Run tests with:
```bash
npm test PathHalfWidthBanner.test.tsx
```
