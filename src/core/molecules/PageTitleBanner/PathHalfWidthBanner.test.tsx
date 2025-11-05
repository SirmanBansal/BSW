import React from 'react';
import { render, screen } from '@testing-library/react';
import PathHalfWidthBanner from './PathHalfWidthBanner';
import { PageTitleBannerProps } from './PageTitleBanner.type';

// Mock Sitecore components
jest.mock('@sitecore-content-sdk/nextjs', () => ({
  Text: ({ field, tag: Tag = 'div', children, ...props }: any) => (
    <Tag {...props}>{field?.value || children}</Tag>
  ),
  RichText: ({ field, ...props }: any) => <div {...props}>{field?.value}</div>,
  useSitecore: () => ({
    page: {
      mode: { isEditing: false },
    },
  }),
}));

jest.mock('src/core/atom/Link', () => ({
  SitecoreLink: ({ field, children, ...props }: any) => (
    <a href={field?.value?.href} {...props}>
      {children || field?.value?.text}
    </a>
  ),
}));

jest.mock('src/core/atom/Images', () => ({
  SitecoreImage: ({ field, ...props }: any) => (
    <img src={field?.value?.src} alt={field?.value?.alt} {...props} />
  ),
}));

jest.mock('src/core/ui/button', () => ({
  Button: ({ children, asChild, ...props }: any) =>
    asChild ? children : <button {...props}>{children}</button>,
}));

describe('PathHalfWidthBanner', () => {
  const mockFields = {
    Title: { value: 'Test Page Title' },
    Category: { value: 'Test Category' },
    IntroText: { value: 'This is test intro text' },
    Image: {
      value: {
        src: '/test-image.jpg',
        alt: 'Test image',
        id: 'test-image-id',
      },
    },
    LinkText: { value: 'View Location' },
    LinkUrl: {
      value: {
        href: '/test-location',
        text: 'Test Location',
      },
    },
    CalltoActionLinkMain: {
      value: {
        href: '/book-appointment',
        text: 'Book Appointment',
      },
    },
    CalltoActionLinkSecondary: {
      value: {
        href: '/learn-more',
        text: 'Learn More',
      },
    },
  };

  const mockParams = {
    GradientColor: 'BSW Blue' as const,
    PathWidth: 'Mid' as const,
  };

  const defaultProps: PageTitleBannerProps & { headerTag: string } = {
    fields: mockFields,
    params: mockParams,
    rendering: {},
    headerTag: 'h1',
  };

  it('renders the component with all content elements', () => {
    render(<PathHalfWidthBanner {...defaultProps} />);

    // Check for main content elements
    expect(screen.getByText('Test Page Title')).toBeInTheDocument();
    expect(screen.getByText('Test Category')).toBeInTheDocument();
    expect(screen.getByText('This is test intro text')).toBeInTheDocument();
    expect(screen.getByText('View Location')).toBeInTheDocument();
    expect(screen.getByText('Book Appointment')).toBeInTheDocument();
    expect(screen.getByText('Learn More')).toBeInTheDocument();
  });

  it('renders the image when provided', () => {
    render(<PathHalfWidthBanner {...defaultProps} />);

    const image = screen.getByAltText('Test image');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', '/test-image.jpg');
  });

  it('hides image section when no valid image is provided', () => {
    const propsWithoutImage = {
      ...defaultProps,
      fields: {
        ...mockFields,
        Image: undefined,
      },
    };

    render(<PathHalfWidthBanner {...propsWithoutImage} />);

    // Image section should be hidden
    expect(screen.queryByAltText('Test image')).not.toBeInTheDocument();
    // Content should still be visible
    expect(screen.getByText('Test Page Title')).toBeInTheDocument();
  });

  it('renders with different path width options', () => {
    const { rerender } = render(<PathHalfWidthBanner {...defaultProps} />);

    // Test with High path width
    rerender(
      <PathHalfWidthBanner {...defaultProps} params={{ ...mockParams, PathWidth: 'High' }} />
    );

    expect(screen.getByText('Test Page Title')).toBeInTheDocument();

    // Test with Low path width
    rerender(
      <PathHalfWidthBanner {...defaultProps} params={{ ...mockParams, PathWidth: 'Low' }} />
    );

    expect(screen.getByText('Test Page Title')).toBeInTheDocument();
  });

  it('renders without CTA buttons when not provided', () => {
    const propsWithoutCTA = {
      ...defaultProps,
      fields: {
        ...mockFields,
        CalltoActionLinkMain: undefined,
        CalltoActionLinkSecondary: undefined,
      },
    };

    render(<PathHalfWidthBanner {...propsWithoutCTA} />);

    expect(screen.queryByText('Book Appointment')).not.toBeInTheDocument();
    expect(screen.queryByText('Learn More')).not.toBeInTheDocument();
    expect(screen.getByText('Test Page Title')).toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    render(<PathHalfWidthBanner {...defaultProps} />);

    // Check for banner role
    const banner = screen.getByRole('banner');
    expect(banner).toHaveAttribute('aria-label', 'Page title banner with path decoration');

    // Check for proper heading
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Test Page Title');
    expect(heading).toHaveAttribute('id', 'page-title');

    // Check for decorative path element
    const pathElement = banner.querySelector('[aria-hidden="true"]');
    expect(pathElement).toBeInTheDocument();
  });

  it('renders location link with icon when provided', () => {
    render(<PathHalfWidthBanner {...defaultProps} />);

    const locationLink = screen.getByText('View Location').closest('a');
    expect(locationLink).toHaveAttribute('href', '/test-location');

    // Check for location icon (SVG)
    const svg = locationLink?.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  it('handles random gradient color', () => {
    const propsWithRandomColor = {
      ...defaultProps,
      params: {
        ...mockParams,
        GradientColor: 'random' as const,
      },
    };

    render(<PathHalfWidthBanner {...propsWithRandomColor} />);

    // Component should still render without errors
    expect(screen.getByText('Test Page Title')).toBeInTheDocument();
  });

  it('applies default path width when not specified', () => {
    const propsWithoutPathWidth = {
      ...defaultProps,
      params: {
        GradientColor: 'BSW Blue' as const,
        // PathWidth not specified
      },
    };

    render(<PathHalfWidthBanner {...propsWithoutPathWidth} />);

    // Should render without errors (defaults to 'Mid')
    expect(screen.getByText('Test Page Title')).toBeInTheDocument();
  });
});
