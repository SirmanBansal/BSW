# MidPageBanner Component

A responsive mid-page banner component that displays a title and optional CTA button with configurable BSW brand colors.

## Features

- **Responsive Design**: Stacks vertically on mobile, horizontal on desktop
- **Color Variants**: Supports BSW Green, Purple, Blue, and Red backgrounds
- **Smart Color Selection**: Priority-based color selection system
- **Accessibility**: WCAG 2.2 AA compliant with proper ARIA labels
- **Content Card Variant**: Uses content card styling patterns

## Color Priority System

1. **Page Title Banner Component**: If present, matches its color
2. **Content Author Selection**: Uses CMS-selected color
3. **Random Color**: Randomizes on each page load if no selection

## Color Mapping

- `primary` → BSW Blue (`bg-primary-a3`)
- `secondary` → BSW Purple (`bg-secondary-e1`)
- `tertiary` → BSW Green (`bg-tertiary-c1`)
- `quaternary` → BSW Red (`bg-system-b1`)

## Usage

```tsx
import { MidPageBanner } from 'src/components/MidPageBanner';

<MidPageBanner
  fields={{
    Title: { value: "Still unsure? Try our online Symptom Checker" },
    CalltoActionLinkMain: {
      value: {
        href: "/symptom-checker",
        title: "Use our Symptom Checker",
        text: "Use our Symptom Checker"
      }
    }
  }}
  params={{
    BackgroundColor: "secondary", // Optional
    RenderingIdentifier: "banner-1"
  }}
/>
```

## Responsive Behavior

- **Desktop**: Title left-aligned, CTA button right-aligned
- **Mobile**: Both elements centered and stacked vertically
- **Text Wrapping**: Titles wrap gracefully with proper hyphenation

## Accessibility Features

- Semantic `<section>` with `role="banner"`
- Proper heading hierarchy (h2)
- ARIA labels for CTA buttons
- Focus management and keyboard navigation
- High contrast text colors on colored backgrounds
