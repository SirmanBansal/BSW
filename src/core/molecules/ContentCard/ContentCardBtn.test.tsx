import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import ContentCardBtn from './ContentCardBtn';
import { mockCn } from 'src/test-utils';
import type { LinkField } from '@sitecore-content-sdk/nextjs';

// Use shared cn mock
mockCn();

// Mock CardFooter and Button
vi.mock('src/core/ui/card', () => ({
  CardFooter: vi.fn(({ children, className }: any) => (
    <div data-testid="card-footer" className={className}>
      {children}
    </div>
  )),
}));
vi.mock('src/core/ui/button', () => ({
  Button: vi.fn(({ children, ...props }: any) => (
    <button data-testid="button" {...props}>
      {children}
    </button>
  )),
}));
// Mock ArrowRight icon
vi.mock('lucide-react', () => ({
  ArrowRight: () => <svg data-testid="arrow-right" />,
}));
// Mock SitecoreLink
vi.mock('src/core/atom/Link', () => ({
  SitecoreLink: vi.fn(({ field, className, children }: any) => (
    <a data-testid="sitecore-link" href={field?.value?.href} className={className}>
      {children || field?.value?.text || field?.value?.href}
    </a>
  )),
}));

const mockLinkField = (overrides?: Partial<LinkField['value']>): LinkField =>
  ({
    value: {
      href: '/test-link',
      text: 'Test Link',
      title: 'Test Link',
      target: '',
      ...overrides,
    },
  } as LinkField);

describe('ContentCardBtn', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders nothing if href is missing', () => {
    const props = { CalltoActionLinkMain: mockLinkField({ href: '' }), LinkType: 'Button' };
    const { container } = render(<ContentCardBtn {...props} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders nothing if href is "/"', () => {
    const props = { CalltoActionLinkMain: mockLinkField({ href: '/' }), LinkType: 'Button' };
    const { container } = render(<ContentCardBtn {...props} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders nothing if LinkType is missing', () => {
    const props = { CalltoActionLinkMain: mockLinkField() };
    const { container } = render(<ContentCardBtn {...(props as any)} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders a button with SitecoreLink and ArrowRight when LinkType is "Button"', () => {
    const props = { CalltoActionLinkMain: mockLinkField(), LinkType: 'Button' };
    render(<ContentCardBtn {...props} />);
    expect(screen.getByTestId('card-footer')).toBeInTheDocument();
    expect(screen.getByTestId('button')).toBeInTheDocument();
    expect(screen.getByTestId('sitecore-link')).toBeInTheDocument();
    expect(screen.getByTestId('arrow-right')).toBeInTheDocument();
    // Button should have correct class
    expect(screen.getByTestId('button')).toHaveClass('w-full', 'gap-6', 'px-3');
  });

  it('renders a SitecoreLink when LinkType is not "Button"', () => {
    const props = { CalltoActionLinkMain: mockLinkField(), LinkType: 'Link' };
    render(<ContentCardBtn {...props} />);
    expect(screen.getByTestId('card-footer')).toBeInTheDocument();
    expect(screen.getByTestId('sitecore-link')).toBeInTheDocument();
    expect(screen.queryByTestId('button')).not.toBeInTheDocument();
    expect(screen.queryByTestId('arrow-right')).not.toBeInTheDocument();
    // SitecoreLink should have correct class
    expect(screen.getByTestId('sitecore-link')).toHaveClass('underline', 'text-foreground');
  });

  it('passes correct props to SitecoreLink', () => {
    const props = {
      CalltoActionLinkMain: mockLinkField({ href: '/foo', text: 'Foo' }),
      LinkType: 'Link',
    };
    render(<ContentCardBtn {...props} />);
    const link = screen.getByTestId('sitecore-link');
    expect(link).toHaveAttribute('href', '/foo');
    expect(link).toHaveTextContent('Foo');
  });

  it('passes correct props to Button and SitecoreLink when LinkType is "Button"', () => {
    const props = {
      CalltoActionLinkMain: mockLinkField({ href: '/bar', text: 'Bar' }),
      LinkType: 'Button',
    };
    render(<ContentCardBtn {...props} />);
    const button = screen.getByTestId('button');
    expect(button).toBeInTheDocument();
    const link = screen.getByTestId('sitecore-link');
    expect(link).toHaveAttribute('href', '/bar');
    expect(link).toHaveTextContent('Bar');
  });

  it('handles edge case: CalltoActionLinkMain.value is undefined', () => {
    const props = { CalltoActionLinkMain: { value: undefined } as any, LinkType: 'Button' };
    const { container } = render(<ContentCardBtn {...props} />);
    expect(container.firstChild).toBeNull();
  });

  it('handles edge case: CalltoActionLinkMain is undefined', () => {
    const props = { CalltoActionLinkMain: undefined as any, LinkType: 'Button' };
    const { container } = render(<ContentCardBtn {...props} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders with additional props combinations', () => {
    // LinkType: "Button" with minimal link
    render(
      <ContentCardBtn
        CalltoActionLinkMain={mockLinkField({ href: '/baz', text: '' })}
        LinkType="Button"
      />
    );
    expect(screen.getByTestId('button')).toBeInTheDocument();
    // LinkType: "Link" with minimal link
    render(
      <ContentCardBtn
        CalltoActionLinkMain={mockLinkField({ href: '/baz', text: '' })}
        LinkType="Link"
      />
    );
    expect(screen.getAllByTestId('sitecore-link').length).toBeGreaterThan(0);
  });

  it('renders correct structure for LinkType "Button"', () => {
    const props = { CalltoActionLinkMain: mockLinkField(), LinkType: 'Button' };
    render(<ContentCardBtn {...props} />);
    // Structure: CardFooter > Button > div > SitecoreLink + ArrowRight
    const footer = screen.getByTestId('card-footer');
    const button = screen.getByTestId('button');
    const div = button.querySelector('div.flex.items-center.gap-2');
    expect(footer).toContainElement(button);
    expect(div).toBeTruthy();
    expect(div?.querySelector('[data-testid="sitecore-link"]')).toBeTruthy();
    expect(div?.querySelector('[data-testid="arrow-right"]')).toBeTruthy();
  });

  it('does not render anything for invalid prop combinations', () => {
    // No CalltoActionLinkMain
    render(<ContentCardBtn CalltoActionLinkMain={undefined as any} LinkType="Button" />);
    expect(screen.queryByTestId('card-footer')).not.toBeInTheDocument();
    // No LinkType
    render(<ContentCardBtn CalltoActionLinkMain={mockLinkField()} LinkType={undefined} />);
    expect(screen.queryByTestId('card-footer')).not.toBeInTheDocument();
    // href is missing
    render(<ContentCardBtn CalltoActionLinkMain={mockLinkField({ href: '' })} LinkType="Button" />);
    expect(screen.queryByTestId('card-footer')).not.toBeInTheDocument();
  });

  // Interactions: Button is not interactive in this component, but check structure
  it('button is rendered as a button element', () => {
    const props = { CalltoActionLinkMain: mockLinkField(), LinkType: 'Button' };
    render(<ContentCardBtn {...props} />);
    const button = screen.getByTestId('button');
    expect(button.tagName.toLowerCase()).toBe('button');
  });

  // New tests for UseTitleAsLinkText functionality
  describe('UseTitleAsLinkText functionality', () => {
    it('uses title text when useTitleAsLinkText is true for Button type', () => {
      const props = {
        CalltoActionLinkMain: mockLinkField(),
        LinkType: 'Button',
        useTitleAsLinkText: true,
        titleText: 'Custom Title Text',
      };
      render(<ContentCardBtn {...props} />);

      const link = screen.getByTestId('sitecore-link');
      expect(link).toHaveTextContent('Custom Title Text');
    });

    it('uses title text when useTitleAsLinkText is true for Link type', () => {
      const props = {
        CalltoActionLinkMain: mockLinkField(),
        LinkType: 'Link',
        useTitleAsLinkText: true,
        titleText: 'Custom Title Text',
      };
      render(<ContentCardBtn {...props} />);

      const link = screen.getByTestId('sitecore-link');
      expect(link).toHaveTextContent('Custom Title Text');
    });

    it('uses normal link text when useTitleAsLinkText is false', () => {
      const props = {
        CalltoActionLinkMain: mockLinkField({ text: 'Original Link Text' }),
        LinkType: 'Button',
        useTitleAsLinkText: false,
        titleText: 'Custom Title Text',
      };
      render(<ContentCardBtn {...props} />);

      const link = screen.getByTestId('sitecore-link');
      expect(link).toHaveTextContent('Original Link Text');
    });

    it('uses normal link text when useTitleAsLinkText is not provided', () => {
      const props = {
        CalltoActionLinkMain: mockLinkField({ text: 'Original Link Text' }),
        LinkType: 'Button',
      };
      render(<ContentCardBtn {...props} />);

      const link = screen.getByTestId('sitecore-link');
      expect(link).toHaveTextContent('Original Link Text');
    });

    it('handles empty titleText gracefully', () => {
      const props = {
        CalltoActionLinkMain: mockLinkField({ text: 'Fallback Text' }),
        LinkType: 'Button',
        useTitleAsLinkText: true,
        titleText: '',
      };
      render(<ContentCardBtn {...props} />);

      const link = screen.getByTestId('sitecore-link');
      expect(link).toHaveTextContent('');
    });

    it('handles undefined titleText gracefully', () => {
      const props = {
        CalltoActionLinkMain: mockLinkField({ text: 'Fallback Text' }),
        LinkType: 'Button',
        useTitleAsLinkText: true,
        titleText: undefined,
      };
      render(<ContentCardBtn {...props} />);

      const link = screen.getByTestId('sitecore-link');
      // Should be empty or undefined, not the fallback text
      expect(link.textContent).not.toBe('Fallback Text');
    });
  });
});
