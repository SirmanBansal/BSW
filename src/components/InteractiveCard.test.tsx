import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom';
import InteractiveCard from './InteractiveCard';
import { ContentCardFields } from 'src/core/molecules/ContentCard/ContentCard.type';

// Mock Next.js router
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));

// Mock the useEditor hook
vi.mock('src/hooks/useEditor', () => ({
  useEditor: vi.fn(() => false),
}));

// Mock Next.js Link component
vi.mock('next/link', () => ({
  default: ({ children, href, className, 'aria-label': ariaLabel }: any) => (
    <a href={href} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  ),
}));

// Mock Sitecore SDK components
vi.mock('@sitecore-content-sdk/nextjs', () => ({
  Text: ({ field, tag: Tag = 'span', className }: any) => {
    const Component = Tag;
    return <Component className={className}>{field.value}</Component>;
  },
  RichText: ({ field, className }: any) => (
    <div className={className} dangerouslySetInnerHTML={{ __html: field.value }} />
  ),
  LinkField: vi.fn(),
}));

// Mock SitecoreImage component
vi.mock('src/core/atom/Images', () => ({
  SitecoreImage: ({ field, className }: any) => (
    <img src={field.value?.src || field.value || ''} alt="" className={className} />
  ),
}));

// Helper function to create test props
const createProps = (overrides?: Partial<ContentCardFields>): ContentCardFields => ({
  fields: {
    Title: { value: 'Test Card Title' },
    IntroText: { value: 'Test description text' },
    CalltoActionLinkMain: {
      value: {
        href: '/test-link',
        text: 'Learn more',
      },
    },
    Icon: { value: '/icons/test-icon.svg' },
    ...overrides?.fields,
  },
  params: {
    FieldNames: 'InteractiveCards',
    IconPosition: 'Center Aligned Icon',
    BackgroundColor: 'BSW Yellow',
    HoverColor: 'Yellow',
    EnableZoomEffect: '1',
    RenderingIdentifier: 'test-card',
    styles: 'test-style-class',
    ...overrides?.params,
  },
  rendering: {
    componentName: 'InteractiveCard',
    ...overrides?.rendering,
  },
});

describe('InteractiveCard', () => {
  describe('Rendering', () => {
    it('should render the component with all content', () => {
      const props = createProps();
      render(<InteractiveCard {...props} />);

      expect(screen.getByText('Test Card Title')).toBeInTheDocument();
      expect(screen.getByText('Test description text')).toBeInTheDocument();
      expect(screen.getByText('Learn more')).toBeInTheDocument();
    });

    it('should render without icon', () => {
      const props = createProps({
        fields: {
          Icon: { value: '' },
        },
      });
      render(<InteractiveCard {...props} />);

      expect(screen.getByText('Test Card Title')).toBeInTheDocument();
    });

    it('should render without CTA', () => {
      const props = createProps({
        fields: {
          CalltoActionLinkMain: {
            value: {
              href: '',
              text: '',
            },
          },
        },
      });
      render(<InteractiveCard {...props} />);

      expect(screen.getByText('Test Card Title')).toBeInTheDocument();
      expect(screen.queryByText('Learn more')).not.toBeInTheDocument();
    });

    it('should render with image instead of icon', () => {
      const props = createProps({
        fields: {
          Icon: { value: '' },
          Image: {
            value: {
              src: '/images/test-image.jpg',
              alt: 'Test Image',
            },
          },
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      const image = container.querySelector('img');
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', '/images/test-image.jpg');
    });
  });

  describe('Layout Options', () => {
    it('should apply center-aligned layout classes', () => {
      const props = createProps({
        params: {
          IconPosition: 'Center Aligned Icon',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      const cardContent = container.querySelector('.items-center.text-center');
      expect(cardContent).toBeInTheDocument();
    });

    it('should apply left-aligned layout classes', () => {
      const props = createProps({
        params: {
          IconPosition: 'Left Aligned Icon',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      const cardContent = container.querySelector('.items-start');
      expect(cardContent).toBeInTheDocument();
    });

    it('should apply top-left-aligned layout classes', () => {
      const props = createProps({
        params: {
          IconPosition: 'Top Left Aligned Icon',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      const cardContent = container.querySelector('.items-start');
      expect(cardContent).toBeInTheDocument();
    });

    it('should default to left alignment when IconPosition is not recognized', () => {
      const props = createProps({
        params: {
          IconPosition: 'Unknown Position',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      const cardContent = container.querySelector('.items-start');
      expect(cardContent).toBeInTheDocument();
    });
  });

  describe('Color Themes', () => {
    it('should apply red color theme', () => {
      const props = createProps({
        params: {
          BackgroundColor: 'BSW Red',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.bg-system-b3')).toBeInTheDocument();
      expect(container.querySelector('.border-system-b1')).toBeInTheDocument();
    });

    it('should apply purple color theme', () => {
      const props = createProps({
        params: {
          BackgroundColor: 'BSW Purple',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.bg-tertiary-b2')).toBeInTheDocument();
      expect(container.querySelector('.border-tertiary-b1')).toBeInTheDocument();
    });

    it('should apply green color theme', () => {
      const props = createProps({
        params: {
          BackgroundColor: 'BSW Green',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.bg-system-a2')).toBeInTheDocument();
      expect(container.querySelector('.border-system-a1')).toBeInTheDocument();
    });

    it('should apply yellow color theme', () => {
      const props = createProps({
        params: {
          BackgroundColor: 'BSW Yellow',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.bg-secondary-b2')).toBeInTheDocument();
      expect(container.querySelector('.border-primary-b1')).toBeInTheDocument();
    });

    it('should apply white color theme by default', () => {
      const props = createProps({
        params: {
          BackgroundColor: '',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.bg-primary-c1')).toBeInTheDocument();
      expect(container.querySelector('.border-primary-c1')).toBeInTheDocument();
    });

    it('should be case-insensitive for color names', () => {
      const props = createProps({
        params: {
          BackgroundColor: 'red',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.bg-system-b3')).toBeInTheDocument();
    });

    it('should use HoverColor when provided', () => {
      const props = createProps({
        params: {
          BackgroundColor: 'BSW Yellow',
          HoverColor: 'Red',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.hover\\:bg-system-b3')).toBeInTheDocument();
    });
  });

  describe('Clickable Behavior', () => {
    it('should wrap card in link when href is provided', () => {
      const props = createProps();
      render(<InteractiveCard {...props} />);

      const link = screen.getByRole('link');
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/test-link');
    });

    it('should have proper aria-label on link', () => {
      const props = createProps();
      render(<InteractiveCard {...props} />);

      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('aria-label', 'Learn more');
    });

    it('should not wrap card in link when href is missing', () => {
      const props = createProps({
        fields: {
          CalltoActionLinkMain: {
            value: {
              href: '',
              text: 'Learn more',
            },
          },
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      const links = container.querySelectorAll('a');
      expect(links.length).toBe(0);
    });

    it('should apply cursor-pointer class when link exists', () => {
      const props = createProps();
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.cursor-pointer')).toBeInTheDocument();
    });
  });

  describe('Hover Effects', () => {
    it('should apply zoom effect when enabled', () => {
      const props = createProps({
        params: {
          EnableZoomEffect: '1',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.hover\\:scale-105')).toBeInTheDocument();
      expect(container.querySelector('.hover\\:shadow-lg')).toBeInTheDocument();
    });

    it('should not apply zoom effect when disabled', () => {
      const props = createProps({
        params: {
          EnableZoomEffect: '0',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.hover\\:scale-105')).not.toBeInTheDocument();
      expect(container.querySelector('.hover\\:shadow-lg')).not.toBeInTheDocument();
    });

    it('should apply icon shadow classes', () => {
      const props = createProps({
        params: {
          BackgroundColor: 'BSW Red',
          HoverColor: 'Red',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      // Check if the icon container has the shadow classes
      const iconContainer = container.querySelector('.w-16.h-16');
      expect(iconContainer).toBeInTheDocument();
      // Icon should have red shadow since we set both BG and Hover to red
      expect(iconContainer?.className).toContain('group-hover:drop-shadow-icon-red-hover');
      expect(iconContainer?.className).toContain('group-hover:scale-110');
    });

    it('should apply scale to icons on hover', () => {
      const props = createProps();
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.group-hover\\:scale-110')).toBeInTheDocument();
    });
  });

  describe('Shadow Styling', () => {
    it('should apply interactive card shadow', () => {
      const props = createProps();
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.shadow-interactive-card-shadow')).toBeInTheDocument();
    });

    it('should apply rounded corners', () => {
      const props = createProps();
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.rounded-lg')).toBeInTheDocument();
    });

    it('should apply border', () => {
      const props = createProps();
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.border')).toBeInTheDocument();
    });
  });

  describe('Content Alignment', () => {
    it('should center-align text for center layout', () => {
      const props = createProps({
        params: {
          IconPosition: 'Center Aligned Icon',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.text-center')).toBeInTheDocument();
    });

    it('should left-align text for left layout', () => {
      const props = createProps({
        params: {
          IconPosition: 'Left Aligned Icon',
        },
      });
      render(<InteractiveCard {...props} />);

      const title = screen.getByText('Test Card Title');
      expect(title).toHaveClass('text-left');
    });

    it('should left-align text for top-left layout', () => {
      const props = createProps({
        params: {
          IconPosition: 'Top Left Aligned Icon',
        },
      });
      render(<InteractiveCard {...props} />);

      const title = screen.getByText('Test Card Title');
      expect(title).toHaveClass('text-left');
    });
  });

  describe('CTA Styling', () => {
    it('should render CTA with arrow icon', () => {
      const props = createProps();
      const { container } = render(<InteractiveCard {...props} />);

      const arrow = container.querySelector('.bsw-icon-arrow');
      expect(arrow).toBeInTheDocument();
    });

    it('should apply correct CTA text styling', () => {
      const props = createProps();
      render(<InteractiveCard {...props} />);

      const ctaText = screen.getByText('Learn more');
      expect(ctaText).toHaveClass('font-sharp-sans-semibold');
      expect(ctaText).toHaveClass('font-bold');
      expect(ctaText).toHaveClass('text-primary-a2');
    });

    it('should adjust CTA padding based on icon presence', () => {
      // Use Left Aligned Icon to see padding (Center aligned uses justify-center instead)
      const propsWithIcon = createProps({
        params: {
          IconPosition: 'Left Aligned Icon',
        },
      });
      const { container: containerWithIcon } = render(<InteractiveCard {...propsWithIcon} />);

      // Check for the CTA container with padding
      const ctaContainerWithIcon = containerWithIcon.querySelector(
        '.flex.w-full.transition-colors'
      );
      expect(ctaContainerWithIcon?.className).toContain('pl-16');
      expect(ctaContainerWithIcon?.className).toContain('ml-4');

      const propsWithoutIcon = createProps({
        params: {
          IconPosition: 'Left Aligned Icon',
        },
        fields: {
          Icon: { value: '' },
          Image: undefined,
        },
      });
      const { container: containerWithoutIcon } = render(<InteractiveCard {...propsWithoutIcon} />);

      const ctaContainerWithoutIcon = containerWithoutIcon.querySelector(
        '.flex.w-full.transition-colors'
      );
      expect(ctaContainerWithoutIcon?.className).toContain('pl-0');
    });
  });

  describe('Accessibility', () => {
    it('should use semantic heading tag for title', () => {
      const props = createProps();
      render(<InteractiveCard {...props} />);

      const heading = screen.getByRole('heading', { level: 3 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent('Test Card Title');
    });

    it('should have proper aria-label on clickable card', () => {
      const props = createProps();
      render(<InteractiveCard {...props} />);

      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('aria-label');
    });

    it('should hide decorative arrow from screen readers', () => {
      const props = createProps();
      const { container } = render(<InteractiveCard {...props} />);

      const arrow = container.querySelector('.bsw-icon-arrow');
      expect(arrow).toHaveAttribute('aria-hidden', 'true');
    });

    it('should apply proper rendering identifier', () => {
      const props = createProps({
        params: {
          RenderingIdentifier: 'unique-card-id',
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      const wrapper = container.querySelector('#unique-card-id');
      expect(wrapper).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should handle missing title gracefully', () => {
      const props = createProps({
        fields: {
          Title: { value: '' },
        },
      });
      render(<InteractiveCard {...props} />);

      expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    });

    it('should handle missing description gracefully', () => {
      const props = createProps({
        fields: {
          IntroText: { value: '' },
        },
      });
      render(<InteractiveCard {...props} />);

      expect(screen.getByText('Test Card Title')).toBeInTheDocument();
    });

    it('should handle both icon and image present', () => {
      const props = createProps({
        fields: {
          Icon: { value: '/icons/test-icon.svg' },
          Image: {
            value: {
              src: '/images/test-image.jpg',
              alt: 'Test Image',
            },
          },
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      const images = container.querySelectorAll('img');
      expect(images.length).toBe(2);
    });

    it('should handle empty params gracefully', () => {
      const props = createProps({
        params: {},
      });
      render(<InteractiveCard {...props} />);

      expect(screen.getByText('Test Card Title')).toBeInTheDocument();
    });

    it('should handle undefined IconPosition', () => {
      const props = createProps({
        params: {
          IconPosition: undefined,
        },
      });
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.items-start')).toBeInTheDocument();
    });
  });

  describe('Transition Classes', () => {
    it('should apply transition classes to card', () => {
      const props = createProps();
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.transition-all')).toBeInTheDocument();
      expect(container.querySelector('.duration-300')).toBeInTheDocument();
    });

    it('should apply group class for nested hover effects', () => {
      const props = createProps();
      const { container } = render(<InteractiveCard {...props} />);

      expect(container.querySelector('.group')).toBeInTheDocument();
    });
  });
});
