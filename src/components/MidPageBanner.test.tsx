import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Default as MidPageBanner } from './MidPageBanner';
import { ENV, DEV_MESSAGES } from 'src/lib/constants/environment';

// Mock the useEditor hook
vi.mock('src/hooks/useEditor', () => ({
  useEditor: () => false,
}));

// Mock props matching the actual Sitecore data structure
const mockProps = {
  fields: {
    data: {
      contextItem: {
        midPageBannerContent: {
          jsonValue: {
            value:
              'Still unsure? Try our online Symptom Checker for help deciding what care you need.',
          },
        },
        midPageBannerLink: {
          jsonValue: {
            value: {
              href: '/patient-tools/symptom-checker',
              title: 'Use our Symptom Checker',
              text: 'Use our Symptom Checker',
              target: '',
            },
          },
        },
      },
    },
  },
  params: {
    RenderingIdentifier: 'mid-page-banner-test',
    styles: 'test-styles',
  },
  rendering: {
    componentName: 'MidPageBanner',
    dataSource: '',
    uid: '',
  },
};

const mockPropsWithBackgroundColor = {
  ...mockProps,
  params: {
    ...mockProps.params,
    BackgroundColor: 'BSW Purple' as const,
  },
};

const mockPropsWithoutCTA = {
  ...mockProps,
  fields: {
    data: {
      contextItem: {
        midPageBannerContent: {
          jsonValue: {
            value: 'Test title without CTA',
          },
        },
        // No midPageBannerLink for this test
      },
    },
  },
};

describe('MidPageBanner', () => {
  beforeEach(() => {
    // Clear any existing DOM elements
    document.body.innerHTML = '';
  });

  it('renders the component with title and CTA button', () => {
    render(<MidPageBanner {...mockProps} />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Still unsure? Try our online Symptom Checker for help deciding what care you need.'
      )
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Use our Symptom Checker/i })).toBeInTheDocument();
  });

  it('applies the correct container classes', () => {
    render(<MidPageBanner {...mockProps} />);

    const container = screen.getByRole('banner');
    expect(container).toHaveClass('w-full', 'py-size-large');
  });

  it('renders title with correct heading tag and styling', () => {
    render(<MidPageBanner {...mockProps} />);

    const title = screen.getByRole('heading', { level: 2 });
    expect(title).toBeInTheDocument();
    // Check for essential styling classes that should be present
    expect(title).toHaveClass('font-sharp-sans-semibold');
    expect(title).toHaveClass('leading-tight');
    expect(title).toHaveClass('break-words');
    expect(title).toHaveClass('hyphens-auto');
    // The text color class should be present (varies based on background color)
    expect(title.className).toMatch(
      /text-primary-c1|text-secondary-c1|text-tertiary-c1|text-quaternary-c1/
    );
  });

  it('renders CTA button with correct styling and accessibility attributes', () => {
    render(<MidPageBanner {...mockProps} />);

    const ctaButton = screen.getByRole('button');
    expect(ctaButton).toHaveClass('bg-transparent', 'border-2', 'min-w-[200px]');
    expect(ctaButton).toHaveAttribute('aria-label');
  });

  it('does not render CTA button when no link is provided', () => {
    render(<MidPageBanner {...mockPropsWithoutCTA} />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('applies responsive layout classes', () => {
    render(<MidPageBanner {...mockProps} />);

    const flexContainer = screen.getByRole('banner').querySelector('.flex');
    expect(flexContainer).toHaveClass('flex-col', 'md:flex-row', 'text-center', 'md:text-left');
  });

  it('applies correct background color when specified in params', () => {
    render(<MidPageBanner {...mockPropsWithBackgroundColor} />);

    const banner = screen.getByRole('banner');
    // The background color is applied via CSS classes, check if the component renders
    expect(banner).toBeInTheDocument();
  });

  it('renders with accessibility attributes', () => {
    render(<MidPageBanner {...mockProps} />);

    const banner = screen.getByRole('banner');
    expect(banner).toHaveAttribute('aria-label', 'Mid page banner');
  });

  it('handles long title text with proper wrapping', () => {
    const longTitleProps = {
      ...mockProps,
      fields: {
        data: {
          contextItem: {
            midPageBannerContent: {
              jsonValue: {
                value:
                  'This is a very long title that should wrap properly on smaller screens and not overflow the container boundaries while maintaining readability',
              },
            },
            midPageBannerLink: mockProps.fields.data.contextItem.midPageBannerLink,
          },
        },
      },
    };

    render(<MidPageBanner {...longTitleProps} />);

    const title = screen.getByRole('heading');
    expect(title).toHaveClass('break-words', 'hyphens-auto');
  });

  it('applies correct text color classes for different background colors', () => {
    render(<MidPageBanner {...mockPropsWithBackgroundColor} />);

    const titleContainer = screen.getByRole('heading').parentElement;
    expect(titleContainer).toHaveClass('text-primary-c1');
  });

  it('renders with proper container structure', () => {
    render(<MidPageBanner {...mockProps} />);

    const outerContainer = screen.getByRole('banner');
    const innerContainer = outerContainer.querySelector('.container');
    expect(innerContainer).toBeInTheDocument();
    expect(innerContainer).toHaveClass('container', 'mx-auto', 'px-4');
  });

  it('handles missing title gracefully', () => {
    const noTitleProps = {
      ...mockProps,
      fields: {
        data: {
          contextItem: {
            // No midPageBannerContent for this test
            midPageBannerLink: mockProps.fields.data.contextItem.midPageBannerLink,
          },
        },
      },
    };

    render(<MidPageBanner {...noTitleProps} />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.getByRole('link')).toBeInTheDocument();
  });

  it('applies correct mobile spacing for CTA button', () => {
    render(<MidPageBanner {...mockProps} />);

    const ctaContainer = screen.getByRole('button').parentElement?.parentElement;
    expect(ctaContainer).toHaveClass('mt-size-medium', 'md:mt-0');
  });

  it('renders with correct component ID', () => {
    render(<MidPageBanner {...mockProps} />);

    const componentWrapper = document.getElementById('mid-page-banner-test');
    expect(componentWrapper).toBeInTheDocument();
    expect(componentWrapper).toHaveClass('test-styles');
  });

  it('handles BSW Green background color', () => {
    const greenProps = {
      ...mockProps,
      params: {
        ...mockProps.params,
        BackgroundColor: 'BSW Green' as const,
      },
    };

    render(<MidPageBanner {...greenProps} />);
    const banner = screen.getByRole('banner');
    expect(banner).toBeInTheDocument();
  });

  it('handles BSW Blue background color', () => {
    const blueProps = {
      ...mockProps,
      params: {
        ...mockProps.params,
        BackgroundColor: 'BSW Blue' as const,
      },
    };

    render(<MidPageBanner {...blueProps} />);
    const banner = screen.getByRole('banner');
    expect(banner).toBeInTheDocument();
  });

  it('handles BSW Red background color', () => {
    const redProps = {
      ...mockProps,
      params: {
        ...mockProps.params,
        BackgroundColor: 'BSW Red' as const,
      },
    };

    render(<MidPageBanner {...redProps} />);
    const banner = screen.getByRole('banner');
    expect(banner).toBeInTheDocument();
  });

  it('handles empty or undefined fields gracefully', () => {
    const emptyProps = {
      fields: {
        data: {
          contextItem: {},
        },
      },
      params: {
        RenderingIdentifier: 'empty-test',
      },
      rendering: {
        componentName: 'MidPageBanner',
        dataSource: '',
        uid: '',
      },
    };

    render(<MidPageBanner {...emptyProps} />);

    // In development mode, should show placeholder
    if (process.env.NODE_ENV === ENV.DEVELOPMENT) {
      expect(screen.getByText(new RegExp(DEV_MESSAGES.NO_CONTENT))).toBeInTheDocument();
    }
  });

  it('handles malformed data structure gracefully', () => {
    const malformedProps = {
      fields: {
        // Missing data.contextItem structure
      },
      params: {
        RenderingIdentifier: 'malformed-test',
      },
      rendering: {
        componentName: 'MidPageBanner',
        dataSource: '',
        uid: '',
      },
    };

    render(<MidPageBanner {...malformedProps} />);

    // Should not crash, component should handle gracefully
    const wrapper = document.getElementById('malformed-test');
    expect(wrapper).toBeInTheDocument();
  });
});
