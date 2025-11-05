# VideoPlayer Component

## Overview

The VideoPlayer component is a comprehensive video player solution that supports YouTube and Vimeo videos with advanced features including poster images, autoplay, loop functionality, and responsive design. It's built using the Plyr library for consistent video player experience across different platforms.

## Features

### Core Functionality
- **Multi-platform Support**: Works with YouTube and Vimeo videos
- **Flexible URL Handling**: Accepts full URLs or video IDs
- **Poster Image Support**: Optional poster image with play button overlay
- **Autoplay & Loop**: Configurable autoplay and loop functionality
- **Responsive Design**: Mobile-optimized with touch-friendly controls
- **SSR Safe**: Properly handles server-side rendering

### Content Management
- **CMS Integration**: Fully integrated with Sitecore content management
- **Conditional Display**: Title and description shown only in carousel context
- **Flexible Configuration**: Content authors can control autoplay and loop settings

### User Experience
- **Progressive Enhancement**: Graceful fallback for different scenarios
- **Accessibility**: Proper alt text and keyboard navigation support
- **Performance**: Lazy loading and optimized rendering
- **Error Handling**: Graceful error states for missing content

## Props Interface

```typescript
export type VideoPlayerProps = ComponentProps & {
  fields: {
    Titile?: {
      value?: string;
    };
    Description?: {
      value?: string;
    };
    VideoLink: {
      value?: { 
        url?: string;
        href?: string;
        text?: string;
      };
    };
    PosterImage?: {
      value?: {
        src?: string;
        alt?: string;
        width?: string;
        height?: string;
      };
    };
  };
  params?: {
    AutoPlay?: string;
    Loop?: string;
    RenderingIdentifier?: string;
    styles?: string;
  };
};
```

## Usage Examples

### Basic Video Player
```jsx
<VideoPlayer
  fields={{
    VideoLink: {
      value: { url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }
    }
  }}
  params={{
    RenderingIdentifier: 'video-1'
  }}
/>
```

### Video with Poster Image
```jsx
<VideoPlayer
  fields={{
    VideoLink: {
      value: { url: 'https://vimeo.com/736030099' }
    },
    PosterImage: {
      value: {
        src: 'https://example.com/poster.jpg',
        alt: 'Video thumbnail'
      }
    }
  }}
  params={{
    AutoPlay: '1',
    Loop: '1'
  }}
/>
```

### Carousel Context with Title and Description
```jsx
<VideoPlayer
  fields={{
    Titile: {
      value: 'Educational Video'
    },
    Description: {
      value: 'Learn about our latest procedures and techniques'
    },
    VideoLink: {
      value: { url: 'https://www.youtube.com/watch?v=example' }
    }
  }}
  params={{
    styles: 'carousel-item',
    RenderingIdentifier: 'carousel-video-1'
  }}
/>
```

## Supported Video Formats

### YouTube URLs
- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/embed/VIDEO_ID`
- Direct video ID: `VIDEO_ID`

### Vimeo URLs
- `https://vimeo.com/VIDEO_ID`
- `https://player.vimeo.com/video/VIDEO_ID`
- Direct video ID: `VIDEO_ID`

## Behavior Modes

### Poster Image Variant
When a poster image is provided:
1. Video displays with static poster image
2. Play button overlay appears on hover
3. Clicking play button loads and starts video
4. Video replaces poster in same container (no size change)
5. Autoplay is disabled when poster is present

### No Poster Image Variant
When no poster image is provided:
1. Video loads with default player UI
2. Standard controls are immediately visible
3. Autoplay can function normally
4. User must click play to start playback

## Configuration Options

### Autoplay (`AutoPlay: "1"`)
- Videos do not autoplay by default
- When enabled, video starts automatically (browser permitting)
- Disabled automatically when poster image is present
- Respects browser autoplay policies

### Loop (`Loop: "1"`)
- When enabled, video restarts automatically after ending
- Continues until manually paused
- Works with both YouTube and Vimeo

### Carousel Context
- Title and description only display in carousel components
- Detected by `styles` containing 'carousel' or `RenderingIdentifier` containing 'carousel'
- Provides additional context for video content

## Mobile Considerations

- Touch-optimized controls
- Responsive poster images
- Smaller play button on mobile devices
- Native video player integration on mobile platforms
- Proper aspect ratio maintenance

## Accessibility Features

- Proper alt text for poster images
- Keyboard navigation support
- Screen reader compatible
- High contrast play button
- Semantic HTML structure

## Error Handling

The component gracefully handles various error scenarios:

- **Missing Video URL**: Displays clear error message
- **Invalid URLs**: Falls back to HTML5 player
- **Network Issues**: Relies on Plyr's built-in error handling
- **Autoplay Blocked**: Silently fails with console log
- **Missing Fields**: Provides sensible defaults

## Performance Considerations

- **SSR Safe**: Uses dynamic import for Plyr to prevent SSR issues
- **Lazy Loading**: Player only initializes when component mounts
- **Optimized Rendering**: Conditional rendering based on state
- **Memory Management**: Proper cleanup of event listeners

## Styling

The component includes comprehensive CSS-in-JS styling:

- Responsive design patterns
- Mobile-first approach
- Hover effects and transitions
- Proper aspect ratio maintenance
- Dark theme compatibility

### CSS Classes
- `.video-player-container`: Main container
- `.video-player-wrapper`: Video wrapper with aspect ratio
- `.video-poster-overlay`: Poster image overlay
- `.video-play-button`: Play button styling
- `.video-player-info`: Title and description container

## Integration with Other Components

### Content Section (50-50 Layout)
- Works seamlessly in split-content layouts
- Maintains proper aspect ratios
- Responsive behavior in grid systems

### Carousel Component
- Automatic title/description display
- Swipe-friendly controls
- Proper focus management

### Multiple Video Scenarios
- Each instance maintains independent state
- No conflicts between multiple players
- Proper resource management

## Browser Support

- Modern browsers with ES6+ support
- Mobile Safari and Chrome
- Desktop Chrome, Firefox, Safari, Edge
- Graceful degradation for older browsers

## Testing

The component includes comprehensive unit tests covering:

- Basic rendering scenarios
- URL parsing and video ID extraction
- Poster image functionality
- Autoplay and loop behavior
- Error handling
- Accessibility features
- Mobile responsiveness
- Event handling

Run tests with:
```bash
npm test VideoPlayer.test.tsx
```

## Content Authoring in Sitecore

### Editable Fields

1. **Video Source** (mandatory)
   - YouTube or Vimeo URL
   - Supports various URL formats
   - Can accept direct video IDs

2. **Poster Image** (optional)
   - Upload custom thumbnail
   - Automatic alt text support
   - Responsive image handling

3. **Title** (optional)
   - Displays only in carousel context
   - SEO-friendly heading structure

4. **Description** (optional)
   - Displays only in carousel context
   - Rich text support

5. **Autoplay** (checkbox)
   - Enable/disable autoplay
   - Respects browser policies

6. **Loop** (checkbox)
   - Enable/disable loop functionality
   - Works with all video types

### Best Practices for Content Authors

1. **Video Selection**
   - Use high-quality source videos
   - Ensure videos are publicly accessible
   - Test playback before publishing

2. **Poster Images**
   - Use 16:9 aspect ratio images
   - Optimize for web (WebP recommended)
   - Include descriptive alt text

3. **Accessibility**
   - Provide meaningful titles and descriptions
   - Use descriptive alt text for poster images
   - Consider closed captions for videos

4. **Performance**
   - Avoid autoplay for multiple videos on same page
   - Use poster images to reduce initial load
   - Consider video file sizes and quality

## Troubleshooting

### Common Issues

1. **Video Not Loading**
   - Check video URL format
   - Verify video is publicly accessible
   - Ensure video ID is correct

2. **Autoplay Not Working**
   - Browser autoplay policies may block
   - Remove poster image for autoplay to work
   - Check browser console for errors

3. **Poster Image Not Displaying**
   - Verify image URL is accessible
   - Check image format compatibility
   - Ensure proper alt text is provided

4. **Mobile Issues**
   - Test on actual devices
   - Check touch event handling
   - Verify responsive behavior

### Debug Mode

Enable debug logging by setting:
```javascript
window.DEBUG_VIDEO_PLAYER = true;
```

This will log video player events and state changes to the console.
