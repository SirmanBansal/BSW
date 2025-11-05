import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { NotificationBannerProps } from 'src/types/NotificationBanner.types';
import { NotificationBanner, Default, Error } from './NotificationBanner';

// Mock Sitecore JSS RichText
vi.mock('@sitecore-content-sdk/nextjs', () => ({
  RichText: vi.fn(({ field, className }: any) => {
    if (!field?.value) return null;
    return (
      <div
        data-testid="rich-text"
        className={className}
        dangerouslySetInnerHTML={{ __html: field.value }}
      />
    );
  }),
}));

// Mock CTA component
vi.mock('src/core/atom', () => ({
  CTA: vi.fn(({ text, variant, href, iconPosition, icon, ...props }: any) => (
    <a
      data-testid="cta-button"
      data-variant={variant}
      data-icon-position={iconPosition}
      data-icon={icon}
      href={href}
      {...props}
    >
      {text}
    </a>
  )),
}));

const createMockProps = (
  overrides?: Partial<NotificationBannerProps>
): NotificationBannerProps => ({
  fields: {
    BackgroundColor: { value: 'Yellow' } as any,
    BannerTitle: { value: 'Test Banner Title' } as any,
    BannerText: { value: '<p>Test banner text content.</p>' } as any,
    BannerIcon: {
      value: {
        src: '/test-icon.svg',
        alt: 'Test Icon',
        width: 24,
        height: 24,
      },
    } as any,
    CloseIcon: {
      value: {
        src: '/close-icon.svg',
        alt: '',
        width: 24,
        height: 24,
      },
    } as any,
    ...overrides?.fields,
  },
  rendering: {
    uid: 'test-banner-001',
    componentName: 'NotificationBanner',
    ...overrides?.rendering,
  } as any,
  params: overrides?.params || {},
});

describe('NotificationBanner Component', () => {
  let localStorageStore: Record<string, string> = {};

  beforeEach(() => {
    localStorageStore = {};

    // Mock localStorage
    vi.stubGlobal('localStorage', {
      getItem: vi.fn((key: string) => localStorageStore[key] ?? null),
      setItem: vi.fn((key: string, value: string) => {
        localStorageStore[key] = value;
      }),
      removeItem: vi.fn((key: string) => {
        delete localStorageStore[key];
      }),
      clear: vi.fn(() => {
        localStorageStore = {};
      }),
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('should render with all required props', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
      });

      expect(screen.getByText('Test Banner Title')).toBeInTheDocument();
      expect(screen.getByTestId('rich-text')).toBeInTheDocument();
      expect(screen.getByAltText('Test Icon')).toBeInTheDocument();
      expect(screen.getByLabelText('Dismiss notification')).toBeInTheDocument();
    });

    it('should render without localStorage if not dismissed', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
      });
    });

    it('should not render if previously dismissed', async () => {
      localStorageStore['notification_banner_dismissed:test-banner-001'] = 'true';
      const props = createMockProps();

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.queryByRole('region')).not.toBeInTheDocument();
      });
    });

    it('should render with generated ID if uid is not provided', async () => {
      const props = createMockProps({
        rendering: { componentName: 'NotificationBanner' } as any,
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
      });
    });

    it('should have correct aria-label with title', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toHaveAttribute(
          'aria-label',
          'Notification: Test Banner Title'
        );
      });
    });

    it('should have default aria-label without title', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerTitle: undefined,
        },
      });
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toHaveAttribute('aria-label', 'Notification banner');
      });
    });
  });

  describe('Variant System', () => {
    const variants = [
      { input: 'Yellow', expected: 'bg-[#fff8e6]' },
      { input: 'Light Yellow', expected: 'bg-[#fff8e6]' },
      { input: 'Dark Yellow', expected: 'bg-[#fee9bc]' },
      { input: 'Pink', expected: 'bg-[#f9e8eb]' },
      { input: 'Dark Pink', expected: 'bg-[#d5647a]' },
      { input: 'Green', expected: 'bg-[#ddf5f2]' },
      { input: 'Dark Green', expected: 'bg-[#3F9F90]' },
    ];

    variants.forEach(({ input, expected }) => {
      it(`should apply correct styles for "${input}" variant`, async () => {
        const props = createMockProps({
          fields: {
            BackgroundColor: { value: input } as any,
          },
        });

        render(<NotificationBanner {...props} />);

        await waitFor(() => {
          const section = screen.getByRole('region');
          expect(section).toHaveClass(expected);
        });
      });
    });

    it('should default to yellow variant for unknown background color', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'UnknownColor' } as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const section = screen.getByRole('region');
        expect(section).toHaveClass('bg-[#fff8e6]'); // yellow variant
      });
    });

    it('should handle undefined background color', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: undefined as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const section = screen.getByRole('region');
        expect(section).toHaveClass('bg-[#fff8e6]'); // default yellow variant
      });
    });
  });

  describe('Dismiss Functionality', () => {
    it('should dismiss banner when close button is clicked', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
      });

      const dismissButton = screen.getByLabelText('Dismiss notification');
      await userEvent.click(dismissButton);

      await waitFor(() => {
        expect(localStorage.setItem).toHaveBeenCalledWith(
          'notification_banner_dismissed:test-banner-001',
          'true'
        );
      });

      await waitFor(() => {
        expect(screen.queryByRole('region')).not.toBeInTheDocument();
      });
    });

    it('should persist dismiss state across re-renders', async () => {
      const props = createMockProps();
      const { unmount } = render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
      });

      const dismissButton = screen.getByLabelText('Dismiss notification');
      await userEvent.click(dismissButton);

      await waitFor(() => {
        expect(screen.queryByRole('region')).not.toBeInTheDocument();
      });

      unmount();

      // Re-render component
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.queryByRole('region')).not.toBeInTheDocument();
      });
    });

    it('should handle localStorage errors gracefully', async () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      vi.stubGlobal('localStorage', {
        getItem: vi.fn(() => {
          // eslint-disable-next-line @typescript-eslint/no-throw-literal
          throw 'localStorage error';
        }),
        setItem: vi.fn(() => {
          // eslint-disable-next-line @typescript-eslint/no-throw-literal
          throw 'localStorage error';
        }),
      });

      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
      });

      const dismissButton = screen.getByLabelText('Dismiss notification');
      await userEvent.click(dismissButton);

      // Should still dismiss visually even if localStorage fails
      await waitFor(() => {
        expect(screen.queryByRole('region')).not.toBeInTheDocument();
      });

      consoleErrorSpy.mockRestore();
    });
  });

  describe('Icon Rendering', () => {
    it('should render banner icon when provided', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const icon = screen.getByAltText('Test Icon');
        expect(icon).toHaveAttribute('src', '/test-icon.svg');
        expect(icon).toHaveAttribute('width', '24');
        expect(icon).toHaveAttribute('height', '24');
      });
    });

    it('should not render banner icon when not provided', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerIcon: undefined,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.queryByAltText('Test Icon')).not.toBeInTheDocument();
      });
    });

    it('should render close icon when provided', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const closeButton = screen.getByLabelText('Dismiss notification');
        const closeIcon = within(closeButton).getByAltText('');
        expect(closeIcon).toHaveAttribute('src', '/close-icon.svg');
        expect(closeIcon).toHaveAttribute('aria-hidden', 'true');
      });
    });

    it('should not render close icon when not provided', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          CloseIcon: undefined,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const closeButton = screen.getByLabelText('Dismiss notification');
        expect(within(closeButton).queryByRole('img')).not.toBeInTheDocument();
      });
    });

    it('should handle missing icon source', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerIcon: { value: {} } as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
        expect(screen.queryByAltText('Test Icon')).not.toBeInTheDocument();
      });
    });
  });

  describe('CTA (Call-to-Action)', () => {
    it('should render CTA when BannerLink is provided', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerLink: {
            value: {
              href: '/test-link',
              text: 'Learn More',
              target: '_self',
            },
          } as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const ctaButtons = screen.getAllByTestId('cta-button');
        expect(ctaButtons).toHaveLength(2); // One for mobile, one for desktop

        ctaButtons.forEach((cta) => {
          expect(cta).toHaveTextContent('Learn More');
          expect(cta).toHaveAttribute('data-variant', 'link');
          expect(cta).toHaveAttribute('data-icon-position', 'trailing');
          expect(cta).toHaveAttribute('data-icon', 'arrow');
        });
      });
    });

    it('should not render CTA when BannerLink is not provided', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerLink: undefined,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.queryByTestId('cta-button')).not.toBeInTheDocument();
      });
    });

    it('should not render CTA when href is missing', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerLink: {
            value: {
              text: 'Learn More',
            },
          } as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.queryByTestId('cta-button')).not.toBeInTheDocument();
      });
    });

    it('should use link text from BannerLink value', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerLink: {
            value: {
              href: '/test-link',
              text: 'Custom CTA Text',
              target: '_blank',
            },
          } as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const ctaButtons = screen.getAllByTestId('cta-button');
        ctaButtons.forEach((cta) => {
          expect(cta).toHaveTextContent('Custom CTA Text');
        });
      });
    });
  });

  describe('Rich Text Content', () => {
    it('should render rich text description', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerText: {
            value: '<p>Rich text <strong>content</strong> with formatting.</p>',
          } as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const richText = screen.getByTestId('rich-text');
        expect(richText).toBeInTheDocument();
        expect(richText.innerHTML).toContain('<strong>content</strong>');
      });
    });

    it('should render lists in rich text', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerText: {
            value: '<ul><li>Item 1</li><li>Item 2</li><li>Item 3</li></ul>',
          } as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const richText = screen.getByTestId('rich-text');
        expect(richText.innerHTML).toContain('<ul>');
        expect(richText.innerHTML).toContain('<li>Item 1</li>');
      });
    });

    it('should not render rich text when not provided', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerText: undefined,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.queryByTestId('rich-text')).not.toBeInTheDocument();
      });
    });

    it('should apply custom rich text styling classes', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const richText = screen.getByTestId('rich-text');
        expect(richText).toHaveClass('font-sharp-sans-semibold');
      });
    });
  });

  describe('Title Rendering', () => {
    it('should render title when provided', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const title = screen.getByText('Test Banner Title');
        expect(title.tagName).toBe('H2');
        expect(title).toHaveClass('font-bold');
      });
    });

    it('should not render title when not provided', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerTitle: undefined,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.queryByRole('heading')).not.toBeInTheDocument();
      });
    });

    it('should handle empty title value', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerTitle: { value: '' } as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.queryByRole('heading')).not.toBeInTheDocument();
      });
    });
  });

  describe('Edge Cases and Error Handling', () => {
    it('should render with minimal props', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
      });
    });

    it('should handle undefined fields', async () => {
      const props = {
        fields: undefined as any,
        rendering: { uid: 'test-001', componentName: 'NotificationBanner' } as any,
        params: {},
      };

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
      });
    });

    it('should handle null field values', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerTitle: { value: null } as any,
          BannerText: { value: null } as any,
          BannerIcon: { value: null } as any,
          CloseIcon: { value: null } as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
      });
    });

    it('should handle icon with missing width and height', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerIcon: {
            value: {
              src: '/test-icon.svg',
              alt: 'Test Icon',
            },
          } as any,
        },
      });

      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const icon = screen.getByAltText('Test Icon');
        expect(icon).toHaveAttribute('width', '24'); // default value
        expect(icon).toHaveAttribute('height', '24'); // default value
      });
    });
  });

  describe('Component Structure', () => {
    it('should have correct semantic structure', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const section = screen.getByRole('region');
        expect(section.tagName).toBe('SECTION');
        expect(section).toHaveClass('w-full', 'border', 'rounded-[10px]');
      });
    });

    it('should have correct button accessibility', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const button = screen.getByLabelText('Dismiss notification');
        expect(button.tagName).toBe('BUTTON');
        expect(button).toHaveAttribute('type', 'button');
        expect(button).toHaveAttribute('aria-label', 'Dismiss notification');
      });
    });

    it('should render with proper grid layout classes', async () => {
      const props = createMockProps();
      const { container } = render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const gridDiv = container.querySelector('.grid');
        expect(gridDiv).toHaveClass('grid-cols-[auto,1fr,auto,auto]');
        expect(gridDiv).toHaveClass('items-start');
        expect(gridDiv).toHaveClass('px-[16px]');
        expect(gridDiv).toHaveClass('py-[12px]');
      });
    });
  });

  describe('Back-compat Named Exports', () => {
    it('should render Default export', async () => {
      const props = createMockProps();
      render(<Default {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
      });
    });

    it('should render Error export', async () => {
      const props = createMockProps();
      render(<Error {...props} />);

      await waitFor(() => {
        expect(screen.getByRole('region')).toBeInTheDocument();
      });
    });

    it('should behave identically to main export', async () => {
      const props = createMockProps();

      const { container: defaultContainer } = render(<Default {...props} />);
      const { container: errorContainer } = render(<Error {...props} />);

      await waitFor(() => {
        expect(defaultContainer.querySelector('[role="region"]')).toBeInTheDocument();
        expect(errorContainer.querySelector('[role="region"]')).toBeInTheDocument();
      });
    });
  });

  describe('Responsive Behavior', () => {
    it('should render CTA in both mobile and desktop positions', async () => {
      const props = createMockProps({
        fields: {
          BackgroundColor: { value: 'Yellow' } as any,
          BannerLink: {
            value: {
              href: '/test-link',
              text: 'Learn More',
              target: '_self',
            },
          } as any,
        },
      });

      const { container } = render(<NotificationBanner {...props} />);

      await waitFor(() => {
        // One CTA should be in mobile view (md:hidden)
        const mobileCta = container.querySelector('.md\\:hidden [data-testid="cta-button"]');
        expect(mobileCta).toBeInTheDocument();

        // One CTA should be in desktop view (hidden md:flex)
        const desktopCta = container.querySelector('.hidden.md\\:flex [data-testid="cta-button"]');
        expect(desktopCta).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA attributes', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const section = screen.getByRole('region');
        expect(section).toHaveAttribute('aria-label');
        expect(section).toHaveAttribute('id');
      });
    });

    it('should mark close icon as decorative', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const closeButton = screen.getByLabelText('Dismiss notification');
        const closeIcon = within(closeButton).getByAltText('');
        expect(closeIcon).toHaveAttribute('aria-hidden', 'true');
      });
    });

    it('should have accessible button text', async () => {
      const props = createMockProps();
      render(<NotificationBanner {...props} />);

      await waitFor(() => {
        const button = screen.getByLabelText('Dismiss notification');
        expect(button).toBeInTheDocument();
      });
    });
  });
});
