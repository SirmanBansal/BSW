/**
 * CTA Component Unit Tests
 *
 * Tests all variants, states, icon positions, and accessibility features
 */

import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { CTA } from './CTA';

describe('CTA Component', () => {
  // ========== Basic Rendering ==========
  describe('Basic Rendering', () => {
    it('renders with text', () => {
      render(<CTA text="Click Me" />);
      expect(screen.getByText('Click Me')).toBeInTheDocument();
    });

    it('renders as button by default', () => {
      render(<CTA text="Button" />);
      const element = screen.getByRole('button');
      expect(element.tagName).toBe('BUTTON');
    });

    it('renders as link when href is provided', () => {
      render(<CTA text="Link" href="/test" />);
      const element = screen.getByRole('link');
      expect(element.tagName).toBe('A');
      expect(element).toHaveAttribute('href', '/test');
    });
  });

  // ========== Variants ==========
  describe('Variants', () => {
    it('renders primary variant', () => {
      render(<CTA text="Primary" variant="primary" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-primary-b2');
    });

    it('renders secondary variant', () => {
      render(<CTA text="Secondary" variant="secondary" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-secondary-b1');
    });

    it('renders link variant', () => {
      render(<CTA text="Link" variant="link" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('text-primary-a3');
    });

    it('renders outline variant', () => {
      render(<CTA text="Outline" variant="outline" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('border-primary-c1');
    });

    it('renders ghost variant', () => {
      render(<CTA text="Ghost" variant="ghost" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-primary-c1');
    });
  });

  // ========== Icon Positions ==========
  describe('Icon Positions', () => {
    it('renders without icon by default', () => {
      const { container } = render(<CTA text="No Icon" />);
      const icons = container.querySelectorAll('svg');
      expect(icons).toHaveLength(0);
    });

    it('renders with leading icon', () => {
      render(<CTA text="With Icon" iconPosition="leading" icon="arrow-right" />);
      const button = screen.getByRole('button');
      const svg = button.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });

    it('renders with trailing icon', () => {
      render(<CTA text="With Icon" iconPosition="trailing" icon="arrow-right" />);
      const button = screen.getByRole('button');
      const svg = button.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });

    it('rotates trailing icon for external links', () => {
      render(
        <CTA
          text="External"
          href="https://example.com"
          target="_blank"
          iconPosition="trailing"
          icon="arrow-right"
        />
      );
      const link = screen.getByRole('link');
      const iconWrapper = link.querySelector('span[class*="rotate-45"]');
      expect(iconWrapper).toBeInTheDocument();
    });
  });

  // ========== States ==========
  describe('States', () => {
    it('handles disabled state', () => {
      render(<CTA text="Disabled" disabled />);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute('aria-disabled', 'true');
    });

    it('handles loading state', () => {
      render(<CTA text="Loading" loading />);
      const button = screen.getByRole('button');
      expect(screen.getByText('Loading...')).toBeInTheDocument();
      expect(button).toHaveAttribute('aria-disabled', 'true');
    });

    it('shows spinner in loading state', () => {
      const { container } = render(<CTA text="Loading" loading />);
      const spinner = container.querySelector('.animate-spin');
      expect(spinner).toBeInTheDocument();
    });

    it('hides text and icons in loading state', () => {
      render(<CTA text="Submit" loading iconPosition="trailing" icon="arrow-right" />);
      expect(screen.queryByText('Submit')).not.toBeInTheDocument();
      // Only spinner should be visible
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('prevents onClick when disabled', () => {
      const handleClick = vi.fn();
      render(<CTA text="Disabled" disabled onClick={handleClick} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  // ========== Click Handlers ==========
  describe('Click Handlers', () => {
    it('calls onClick when clicked', () => {
      const handleClick = vi.fn();
      render(<CTA text="Click Me" onClick={handleClick} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('does not call onClick when disabled', () => {
      const handleClick = vi.fn();
      render(<CTA text="Disabled" disabled onClick={handleClick} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  // ========== Link Behavior ==========
  describe('Link Behavior', () => {
    it('sets target="_blank" for external links', () => {
      render(<CTA text="External" href="https://example.com" target="_blank" />);
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('target', '_blank');
    });

    it('auto-sets rel="noopener noreferrer" for external links', () => {
      render(<CTA text="External" href="https://example.com" target="_blank" />);
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('announces external links to screen readers', () => {
      render(<CTA text="External" href="https://example.com" target="_blank" />);
      expect(screen.getByText('(opens in new window)')).toBeInTheDocument();
    });

    it('does not render href when disabled', () => {
      render(<CTA text="Disabled Link" href="/test" disabled />);
      const link = screen.getByRole('link');
      expect(link).not.toHaveAttribute('href');
    });
  });

  // ========== Accessibility ==========
  describe('Accessibility', () => {
    it('supports aria-label', () => {
      render(<CTA text="Click" ariaLabel="Custom Label" />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-label', 'Custom Label');
    });

    it('supports aria-describedby', () => {
      render(<CTA text="Click" ariaDescribedBy="description-id" />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-describedby', 'description-id');
    });

    it('announces loading state', () => {
      render(<CTA text="Submit" loading />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-label', 'Submit - Loading');
    });

    it('sets tabIndex to -1 when disabled', () => {
      render(<CTA text="Disabled" disabled />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('tabIndex', '-1');
    });

    it('supports custom tabIndex', () => {
      render(<CTA text="Custom Tab" tabIndex={3} />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('tabIndex', '3');
    });

    it('has focus-visible ring classes', () => {
      render(<CTA text="Focus" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('focus-visible:ring-2');
    });
  });

  // ========== Sizes ==========
  describe('Sizes', () => {
    it('renders small size', () => {
      render(<CTA text="Small" size="small" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('px-size-small');
    });

    it('renders default size', () => {
      render(<CTA text="Default" size="default" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('px-size-medium');
    });

    it('renders large size', () => {
      render(<CTA text="Large" size="large" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('px-size-large');
    });
  });

  // ========== Full Width ==========
  describe('Full Width', () => {
    it('renders full width when specified', () => {
      render(<CTA text="Full Width" fullWidth />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('w-full');
    });

    it('renders auto width by default', () => {
      render(<CTA text="Auto Width" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('w-auto');
    });
  });

  // ========== Custom Class Names ==========
  describe('Custom Class Names', () => {
    it('accepts custom className', () => {
      render(<CTA text="Custom" className="custom-class" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });

    it('merges custom className with variant classes', () => {
      render(<CTA text="Custom" variant="primary" className="custom-class" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
      expect(button).toHaveClass('bg-primary-b2');
    });
  });

  // ========== Button Types ==========
  describe('Button Types', () => {
    it('defaults to type="button"', () => {
      render(<CTA text="Default Type" />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('type', 'button');
    });

    it('supports type="submit"', () => {
      render(<CTA text="Submit" type="submit" />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('type', 'submit');
    });

    it('supports type="reset"', () => {
      render(<CTA text="Reset" type="reset" />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('type', 'reset');
    });
  });

  // ========== Force Render Type ==========
  describe('Force Render Type', () => {
    it('forces render as button with as="button"', () => {
      render(<CTA text="Force Button" href="/test" as="button" />);
      const element = screen.getByRole('button');
      expect(element.tagName).toBe('BUTTON');
    });

    it('forces render as link with as="a"', () => {
      render(<CTA text="Force Link" as="a" href="/test" />);
      const element = screen.getByRole('link');
      expect(element.tagName).toBe('A');
    });
  });
});
