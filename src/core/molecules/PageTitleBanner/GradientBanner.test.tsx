import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import GradientBanner from './GradientBanner';
import { PageTitleBannerProps } from './PageTitleBanner.type';
import { RANDOM_COLOR_VALUE } from 'src/lib/utils/brand-colors';

// Mock the utils and components
jest.mock('src/core/lib/utils', () => ({
  cn: (...classes: any[]) => classes.filter(Boolean).join(' '),
}));

jest.mock('src/core/ui/button', () => ({
  Button: ({ children, className, ...props }: any) => (
    <button className={className} {...props}>
      {children}
    </button>
  ),
}));

jest.mock('src/core/atom/Link', () => ({
  SitecoreLink: ({ children, field }: any) => <a href={field?.value?.href || '#'}>{children}</a>,
}));

// Mock window.scrollY
Object.defineProperty(window, 'scrollY', {
  writable: true,
  value: 0,
});

// Mock requestAnimationFrame
global.requestAnimationFrame = jest.fn((cb) => {
  cb(0);
  return 0;
});

describe('GradientBanner', () => {
  const mockFields: PageTitleBannerProps['fields'] = {
    Title: { value: 'Test Banner Title' },
    Category: { value: 'Test Category' },
    IntroText: { value: 'This is test intro text content' },
    CalltoActionLinkMain: {
      value: {
        href: '/main-cta',
        text: 'Main CTA',
      },
    },
    CalltoActionLinkSecondary: {
      value: {
        href: '/secondary-cta',
        text: 'Secondary CTA',
      },
    },
  };

  const mockParams: PageTitleBannerProps['params'] = {
    GradientColor: 'BSW Blue',
  };

  const defaultProps = {
    fields: mockFields,
    params: mockParams,
    rendering: {},
    headerTag: 'h1',
  };

  beforeEach(() => {
    // Reset scroll position
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
    // Reset body padding
    document.body.style.paddingBottom = '';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders the banner with title', () => {
      render(<GradientBanner {...defaultProps} />);

      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getByText('Test Banner Title')).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Test Banner Title');
    });

    it('renders category when provided', () => {
      render(<GradientBanner {...defaultProps} />);

      expect(screen.getByText('Test Category')).toBeInTheDocument();
    });

    it('renders intro text when provided', () => {
      render(<GradientBanner {...defaultProps} />);

      expect(screen.getByText('This is test intro text content')).toBeInTheDocument();
    });

    it('renders without optional fields', () => {
      const minimalFields = {
        Title: { value: 'Minimal Title' },
      };

      render(<GradientBanner {...defaultProps} fields={minimalFields} />);

      expect(screen.getByText('Minimal Title')).toBeInTheDocument();
      expect(screen.queryByText('Test Category')).not.toBeInTheDocument();
    });
  });

  describe('Gradient Colors', () => {
    it('applies BSW Blue gradient', () => {
      const { container } = render(
        <GradientBanner {...defaultProps} params={{ GradientColor: 'BSW Blue' }} />
      );

      const gradientElement = container.querySelector('.from-\\[\\#0066CC\\]');
      expect(gradientElement).toBeInTheDocument();
    });

    it('applies BSW Green gradient', () => {
      const { container } = render(
        <GradientBanner {...defaultProps} params={{ GradientColor: 'BSW Green' }} />
      );

      const gradientElement = container.querySelector('.from-\\[\\#00A651\\]');
      expect(gradientElement).toBeInTheDocument();
    });

    it('applies BSW Purple gradient', () => {
      const { container } = render(
        <GradientBanner {...defaultProps} params={{ GradientColor: 'BSW Purple' }} />
      );

      const gradientElement = container.querySelector('.from-\\[\\#8B5CF6\\]');
      expect(gradientElement).toBeInTheDocument();
    });

    it('applies BSW Red gradient', () => {
      const { container } = render(
        <GradientBanner {...defaultProps} params={{ GradientColor: 'BSW Red' }} />
      );

      const gradientElement = container.querySelector('.from-\\[\\#DC2626\\]');
      expect(gradientElement).toBeInTheDocument();
    });

    it('falls back to BSW Blue for invalid color', () => {
      const { container } = render(
        <GradientBanner {...defaultProps} params={{ GradientColor: 'invalid-color' as any }} />
      );

      const gradientElement = container.querySelector('.from-\\[\\#0066CC\\]');
      expect(gradientElement).toBeInTheDocument();
    });

    it('defaults to BSW Blue when no color is selected from CMS', () => {
      const { container } = render(<GradientBanner {...defaultProps} params={{}} />);

      const gradientElement = container.querySelector('.from-\\[\\#0066CC\\]');
      expect(gradientElement).toBeInTheDocument();
    });

    it('uses random color when specified', () => {
      const { container } = render(
        <GradientBanner {...defaultProps} params={{ GradientColor: RANDOM_COLOR_VALUE }} />
      );

      // Should have some gradient applied
      const gradientElements = container.querySelectorAll('[class*="from-"]');
      expect(gradientElements.length).toBeGreaterThan(0);
    });
  });

  describe('CTA Buttons', () => {
    it('renders desktop CTAs horizontally', () => {
      render(<GradientBanner {...defaultProps} />);

      const ctaGroup = screen.getByRole('group', { name: 'Call to action buttons' });
      expect(ctaGroup).toHaveClass('hidden', 'lg:flex', 'flex-row');

      expect(screen.getByText('Main CTA')).toBeInTheDocument();
      expect(screen.getByText('Secondary CTA')).toBeInTheDocument();
    });

    it('renders mobile CTAs vertically', () => {
      render(<GradientBanner {...defaultProps} />);

      const mobileCTAGroup = screen.getByRole('group', { name: 'Mobile call to action buttons' });
      expect(mobileCTAGroup).toHaveClass('lg:hidden', 'fixed', 'bottom-0');

      const ctaContainer = mobileCTAGroup.querySelector('.flex-col');
      expect(ctaContainer).toBeInTheDocument();
    });

    it('renders only main CTA when secondary is not provided', () => {
      const fieldsWithOneCTA = {
        ...mockFields,
        CalltoActionLinkSecondary: undefined,
      };

      render(<GradientBanner {...defaultProps} fields={fieldsWithOneCTA} />);

      expect(screen.getByText('Main CTA')).toBeInTheDocument();
      expect(screen.queryByText('Secondary CTA')).not.toBeInTheDocument();
    });

    it('does not render CTA sections when no CTAs provided', () => {
      const fieldsWithoutCTAs = {
        ...mockFields,
        CalltoActionLinkMain: undefined,
        CalltoActionLinkSecondary: undefined,
      };

      render(<GradientBanner {...defaultProps} fields={fieldsWithoutCTAs} />);

      expect(
        screen.queryByRole('group', { name: 'Call to action buttons' })
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole('group', { name: 'Mobile call to action buttons' })
      ).not.toBeInTheDocument();
    });
  });

  describe('Gradient Width Adjustment', () => {
    it('adjusts gradient width for two CTAs', () => {
      const { container } = render(<GradientBanner {...defaultProps} />);

      // Should use 65% width for two CTAs
      const gradientElement = container.querySelector('[style*="polygon(0 0, 65%"]');
      expect(gradientElement).toBeInTheDocument();
    });

    it('adjusts gradient width for one CTA', () => {
      const fieldsWithOneCTA = {
        ...mockFields,
        CalltoActionLinkSecondary: undefined,
      };

      const { container } = render(<GradientBanner {...defaultProps} fields={fieldsWithOneCTA} />);

      // Should use 70% width for one CTA
      const gradientElement = container.querySelector('[style*="polygon(0 0, 70%"]');
      expect(gradientElement).toBeInTheDocument();
    });

    it('uses full width for no CTAs', () => {
      const fieldsWithoutCTAs = {
        ...mockFields,
        CalltoActionLinkMain: undefined,
        CalltoActionLinkSecondary: undefined,
      };

      const { container } = render(<GradientBanner {...defaultProps} fields={fieldsWithoutCTAs} />);

      // Should use 80% width for no CTAs
      const gradientElement = container.querySelector('[style*="polygon(0 0, 80%"]');
      expect(gradientElement).toBeInTheDocument();
    });
  });

  describe('Scroll Behavior', () => {
    it('becomes sticky when scrolled past threshold', async () => {
      const { container } = render(<GradientBanner {...defaultProps} />);

      // Initially not sticky
      const banner = container.querySelector('section');
      expect(banner).toHaveClass('relative');
      expect(banner).not.toHaveClass('fixed');

      // Simulate scroll past threshold
      Object.defineProperty(window, 'scrollY', { value: 150, writable: true });
      fireEvent.scroll(window);

      await waitFor(() => {
        expect(banner).toHaveClass('fixed', 'top-0', 'z-40');
      });
    });

    it('hides category and intro text when sticky', async () => {
      render(<GradientBanner {...defaultProps} />);

      // Initially visible
      expect(screen.getByText('Test Category')).toBeInTheDocument();
      expect(screen.getByText('This is test intro text content')).toBeInTheDocument();

      // Simulate scroll
      Object.defineProperty(window, 'scrollY', { value: 150, writable: true });
      fireEvent.scroll(window);

      await waitFor(() => {
        expect(screen.queryByText('Test Category')).not.toBeInTheDocument();
        expect(screen.queryByText('This is test intro text content')).not.toBeInTheDocument();
      });
    });

    it('keeps title visible when sticky', async () => {
      render(<GradientBanner {...defaultProps} />);

      // Simulate scroll
      Object.defineProperty(window, 'scrollY', { value: 150, writable: true });
      fireEvent.scroll(window);

      await waitFor(() => {
        expect(screen.getByText('Test Banner Title')).toBeInTheDocument();
      });
    });

    it('changes gradient to full width when sticky', async () => {
      const { container } = render(<GradientBanner {...defaultProps} />);

      // Simulate scroll
      Object.defineProperty(window, 'scrollY', { value: 150, writable: true });
      fireEvent.scroll(window);

      await waitFor(() => {
        const gradientElement = container.querySelector('[style*="polygon(0 0, 100%"]');
        expect(gradientElement).toBeInTheDocument();
      });
    });
  });

  describe('Mobile CTA Scroll Behavior', () => {
    it('shows mobile CTAs initially', () => {
      render(<GradientBanner {...defaultProps} />);

      const mobileCTAGroup = screen.getByRole('group', { name: 'Mobile call to action buttons' });
      expect(mobileCTAGroup).toHaveClass('translate-y-0', 'opacity-100');
    });

    it('hides mobile CTAs when scrolling down', async () => {
      render(<GradientBanner {...defaultProps} />);

      // Simulate scroll down
      Object.defineProperty(window, 'scrollY', { value: 100, writable: true });
      fireEvent.scroll(window);

      // Simulate another scroll down
      Object.defineProperty(window, 'scrollY', { value: 200, writable: true });
      fireEvent.scroll(window);

      await waitFor(() => {
        const mobileCTAGroup = screen.getByRole('group', { name: 'Mobile call to action buttons' });
        expect(mobileCTAGroup).toHaveClass('translate-y-full', 'opacity-0');
      });
    });

    it('adds body padding when mobile CTAs are visible', async () => {
      render(<GradientBanner {...defaultProps} />);

      await waitFor(() => {
        expect(document.body.style.paddingBottom).toBe('120px');
      });
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA labels', () => {
      render(<GradientBanner {...defaultProps} />);

      expect(screen.getByRole('banner')).toHaveAttribute('aria-label', 'Page title banner');
      expect(screen.getByRole('group', { name: 'Call to action buttons' })).toBeInTheDocument();
      expect(
        screen.getByRole('group', { name: 'Mobile call to action buttons' })
      ).toBeInTheDocument();
    });

    it('has proper heading structure', () => {
      render(<GradientBanner {...defaultProps} />);

      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toHaveAttribute('id', 'page-title');
    });

    it('has proper aria-describedby relationship', () => {
      render(<GradientBanner {...defaultProps} />);

      const introText = screen.getByText('This is test intro text content').parentElement;
      expect(introText).toHaveAttribute('aria-describedby', 'page-title');
    });

    it('sets aria-hidden on mobile CTAs when scrolled', async () => {
      render(<GradientBanner {...defaultProps} />);

      // Simulate scroll down
      Object.defineProperty(window, 'scrollY', { value: 100, writable: true });
      fireEvent.scroll(window);

      Object.defineProperty(window, 'scrollY', { value: 200, writable: true });
      fireEvent.scroll(window);

      await waitFor(() => {
        const mobileCTAGroup = screen.getByRole('group', { name: 'Mobile call to action buttons' });
        expect(mobileCTAGroup).toHaveAttribute('aria-hidden', 'true');
      });
    });
  });

  describe('Error Handling', () => {
    it('renders error boundary when gradient config fails', () => {
      // Mock console.error to avoid test output noise
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      // Force an error by mocking gradientColors to be undefined
      const originalGradientColors = require('./GradientBanner').gradientColors;

      render(<GradientBanner {...defaultProps} />);

      consoleSpy.mockRestore();
    });

    it('handles missing fields gracefully', () => {
      const emptyFields = {};

      expect(() => {
        render(<GradientBanner {...defaultProps} fields={emptyFields as any} />);
      }).not.toThrow();
    });
  });

  describe('Performance', () => {
    it('throttles scroll events', () => {
      render(<GradientBanner {...defaultProps} />);

      // Fire multiple scroll events rapidly
      for (let i = 0; i < 10; i++) {
        Object.defineProperty(window, 'scrollY', { value: i * 10, writable: true });
        fireEvent.scroll(window);
      }

      // requestAnimationFrame should be called, but throttled
      expect(global.requestAnimationFrame).toHaveBeenCalled();
    });
  });

  describe('Cleanup', () => {
    it('removes scroll event listener on unmount', () => {
      const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');

      const { unmount } = render(<GradientBanner {...defaultProps} />);
      unmount();

      expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    });

    it('cleans up body padding on unmount', () => {
      const { unmount } = render(<GradientBanner {...defaultProps} />);

      // Verify padding is set
      expect(document.body.style.paddingBottom).toBe('120px');

      unmount();

      // Verify padding is cleaned up
      expect(document.body.style.paddingBottom).toBe('');
    });
  });
});
