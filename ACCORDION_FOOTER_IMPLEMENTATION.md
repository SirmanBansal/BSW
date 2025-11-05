# Accordion Footer Implementation

## Overview
Implemented responsive accordion functionality for the footer LinkList component on mobile and iPad/tablet devices, following the Figma design requirements.

## Changes Made

### 1. Created Mobile Detection Hook (`src/hooks/useIsMobile.tsx`)
- `useIsMobile()`: Detects screens below 768px (mobile)
- `useIsTablet()`: Detects screens below 992px (mobile + iPad/tablet) 
- `useIsMobileOrTablet()`: Detects screens below 992px (mobile + tablet)

**Breakpoints used:**
- Mobile: < 768px (below `sm` breakpoint) - **Accordion layout**
- iPad/Tablet: 768px - 991px (between `sm` and `md` breakpoints) - **Accordion layout**
- Desktop: ≥ 992px (above `md` breakpoint) - **Regular layout**

### 2. Updated LinkList Component (`src/components/sxa/LinkList.tsx`)
- Added accordion functionality for mobile and iPad/tablet devices
- Maintains original layout for desktop screens only
- Uses Radix UI Accordion components for accessibility
- Preserves existing styling and functionality

**Key Features:**
- **Responsive Behavior**: Shows accordion on mobile and iPad/tablet, regular list on desktop only
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Styling**: Consistent with existing footer design
- **Animation**: Smooth expand/collapse transitions

### 3. Enhanced Footer Styling (`src/Layout.tsx`)
- Added specific CSS classes for accordion footer elements
- Ensures proper styling for accordion triggers and content
- Maintains white text color and proper spacing
- Added hover and focus states for better UX

## Technical Implementation

### Accordion Structure
```tsx
<Accordion type="single" collapsible>
  <AccordionItem value="item-{accordionId}">
    <AccordionTrigger>
      <Text field={title} />
    </AccordionTrigger>
    <AccordionContent>
      <ul>{links}</ul>
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

### Responsive Logic
- Uses `useIsTablet()` hook to detect mobile and iPad/tablet screen size (< 992px)
- Renders accordion when `isTablet && title` is true
- Falls back to original layout for desktop only

### Styling Classes
- Accordion triggers: White text, proper padding, border styling
- Accordion content: Proper spacing and layout
- Maintains existing global footer classes for consistency

## Browser Support
- Modern browsers with CSS Grid and Flexbox support
- Responsive design works across all device sizes
- Graceful fallback to desktop layout if JavaScript is disabled

## Testing
- **Mobile (< 768px)**: Should show accordion layout
- **iPad/Tablet (768px-991px)**: Should show accordion layout
- **Desktop (≥ 992px)**: Should show regular expanded layout
- Verify accordion expand/collapse functionality on mobile and iPad/tablet
- Check keyboard navigation and accessibility
- Ensure styling consistency across all breakpoints

## Files Modified
1. `src/hooks/useIsMobile.tsx` - New mobile detection hook
2. `src/components/sxa/LinkList.tsx` - Updated with accordion functionality
3. `src/Layout.tsx` - Enhanced footer styling for accordion
