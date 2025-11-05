import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProviderCard } from './ProviderCard';
import { mockCn } from 'src/test-utils';
import type { ProviderData } from './ProviderCard.types';
import type { ImageField, LinkField } from '@sitecore-content-sdk/nextjs';

// Use shared cn mock
mockCn();

// Mock Card components
vi.mock('src/core/ui/card', () => ({
  Card: vi.fn(({ children, className }: any) => (
    <div data-testid="card" className={className}>
      {children}
    </div>
  )),
  CardContent: vi.fn(({ children, className }: any) => (
    <div data-testid="card-content" className={className}>
      {children}
    </div>
  )),
}));

// Mock SitecoreImage
vi.mock('src/core/atom/Images', () => ({
  SitecoreImage: vi.fn(({ field, className }: any) => (
    <img
      data-testid="provider-image"
      src={field?.value?.src || ''}
      alt={field?.value?.alt || ''}
      className={className}
    />
  )),
}));

// Mock CTA
vi.mock('src/core/atom/CTA', () => ({
  CTA: vi.fn(({ field, onClick, ariaLabel, ...props }: any) => (
    <button data-testid="cta-button" onClick={onClick} aria-label={ariaLabel} {...props}>
      {field?.value?.text || 'Schedule Appointment'}
    </button>
  )),
}));

// Mock Next Link
vi.mock('next/link', () => ({
  default: vi.fn(({ href, children, className, ...props }: any) => (
    <a data-testid="next-link" href={href} className={className} {...props}>
      {children}
    </a>
  )),
}));

const mockImageField = (src: string = '/test-image.jpg', alt: string = 'Test Image'): ImageField =>
  ({
    value: {
      src,
      alt,
    },
  } as ImageField);

const mockLinkField = (href: string = '/test-link', text: string = 'Test Link'): LinkField =>
  ({
    value: {
      href,
      text,
      title: text,
      target: '',
    },
  } as LinkField);

const createMockProvider = (overrides?: Partial<ProviderData>): ProviderData => ({
  id: 'provider-123',
  name: 'Dr. John Smith',
  credentials: 'MD',
  profileImage: mockImageField(),
  specialties: [
    { name: 'Cardiology', isPrimary: true },
    { name: 'Internal Medicine', isPrimary: false },
  ],
  locations: [
    {
      address: '123 Main St',
      city: 'Dallas',
      state: 'TX',
      zipCode: '75201',
      distance: 2.5,
      isPrimary: true,
      latitude: 32.7767,
      longitude: -96.797,
    },
  ],
  rating: {
    averageRating: 4.5,
    totalReviews: 125,
  },
  availability: {
    myBSWHealth: true,
    videoVisit: true,
    onlineScheduling: true,
  },
  profileLink: mockLinkField('/provider/john-smith', 'View Profile'),
  schedulingLink: mockLinkField('/schedule/john-smith', 'Schedule Appointment'),
  ...overrides,
});

describe('ProviderCard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('renders the provider card with all elements', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      expect(screen.getByTestId('card')).toBeInTheDocument();
      expect(screen.getByTestId('card-content')).toBeInTheDocument();
      expect(screen.getByText('Dr. John Smith')).toBeInTheDocument();
      expect(screen.getByText(', MD')).toBeInTheDocument();
    });

    it('renders provider image when available', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      const image = screen.getByTestId('provider-image');
      expect(image).toBeInTheDocument();
    });

    it('renders placeholder when image is not available', () => {
      const provider = createMockProvider({ profileImage: undefined });
      render(<ProviderCard provider={provider} />);

      expect(screen.queryByTestId('provider-image')).not.toBeInTheDocument();
      // Placeholder should have user icon
      const placeholder = screen.getByLabelText('Provider photo not available');
      expect(placeholder).toBeInTheDocument();
    });

    it('applies custom className when provided', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} className="custom-class" />);

      const card = screen.getByTestId('card');
      expect(card).toHaveClass('custom-class');
    });
  });

  describe('Specialty Display', () => {
    it('displays primary specialty', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      expect(screen.getByText('Cardiology')).toBeInTheDocument();
    });

    it('displays additional specialties count', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      expect(screen.getByText(/\+1 Specialty/)).toBeInTheDocument();
    });

    it('displays multiple additional specialties with correct plural', () => {
      const provider = createMockProvider({
        specialties: [
          { name: 'Cardiology', isPrimary: true },
          { name: 'Internal Medicine', isPrimary: false },
          { name: 'Geriatrics', isPrimary: false },
        ],
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.getByText(/\+2 Specialties/)).toBeInTheDocument();
    });

    it('does not display additional count when only one specialty', () => {
      const provider = createMockProvider({
        specialties: [{ name: 'Cardiology', isPrimary: true }],
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.queryByText(/\+/)).not.toBeInTheDocument();
    });

    it('uses first specialty if no primary is marked', () => {
      const provider = createMockProvider({
        specialties: [
          { name: 'First Specialty', isPrimary: false },
          { name: 'Second Specialty', isPrimary: false },
        ],
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.getByText('First Specialty')).toBeInTheDocument();
    });
  });

  describe('Location Display', () => {
    it('displays location address', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      expect(screen.getByText(/123 Main St, Dallas, TX 75201/)).toBeInTheDocument();
    });

    it('displays distance when user location is provided', () => {
      const provider = createMockProvider();
      const userLocation = { latitude: 32.7767, longitude: -96.797 };
      render(<ProviderCard provider={provider} userLocation={userLocation} />);

      // Distance should be calculated and displayed
      expect(screen.getByText(/mi/)).toBeInTheDocument();
    });

    it('displays additional locations count', () => {
      const provider = createMockProvider({
        locations: [
          {
            address: '123 Main St',
            city: 'Dallas',
            state: 'TX',
            zipCode: '75201',
            isPrimary: true,
            latitude: 32.7767,
            longitude: -96.797,
          },
          {
            address: '456 Oak Ave',
            city: 'Fort Worth',
            state: 'TX',
            zipCode: '76102',
            isPrimary: false,
            latitude: 32.7555,
            longitude: -97.3308,
          },
        ],
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.getByText(/\+1 Location/)).toBeInTheDocument();
    });

    it('displays multiple additional locations with correct plural', () => {
      const provider = createMockProvider({
        locations: [
          {
            address: '123 Main St',
            city: 'Dallas',
            state: 'TX',
            zipCode: '75201',
            isPrimary: true,
          },
          {
            address: '456 Oak Ave',
            city: 'Fort Worth',
            state: 'TX',
            zipCode: '76102',
            isPrimary: false,
          },
          {
            address: '789 Elm St',
            city: 'Arlington',
            state: 'TX',
            zipCode: '76010',
            isPrimary: false,
          },
        ],
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.getByText(/\+2 Locations/)).toBeInTheDocument();
    });

    it('renders location as link to Google Maps', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      const locationLink = screen.getByText(/123 Main St, Dallas, TX 75201/);
      expect(locationLink.closest('a')).toHaveAttribute('target', '_blank');
      expect(locationLink.closest('a')).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  describe('Rating Display', () => {
    it('displays star rating when available', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      expect(screen.getByLabelText('4.5 out of 5 stars')).toBeInTheDocument();
      expect(screen.getByText('(125)')).toBeInTheDocument();
    });

    it('does not display rating when not available', () => {
      const provider = createMockProvider({ rating: undefined });
      render(<ProviderCard provider={provider} />);

      expect(screen.queryByLabelText(/out of 5 stars/)).not.toBeInTheDocument();
    });

    it('handles different rating values correctly', () => {
      const provider = createMockProvider({
        rating: { averageRating: 3.5, totalReviews: 50 },
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.getByLabelText('3.5 out of 5 stars')).toBeInTheDocument();
      expect(screen.getByText('(50)')).toBeInTheDocument();
    });
  });

  describe('Availability Indicators', () => {
    it('displays MyBSWHealth badge when available', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      expect(screen.getByText('MyBSWHealth')).toBeInTheDocument();
      expect(screen.getByLabelText('MyBSWHealth available')).toBeInTheDocument();
    });

    it('does not display MyBSWHealth badge when not available', () => {
      const provider = createMockProvider({
        availability: { myBSWHealth: false, videoVisit: true, onlineScheduling: true },
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.queryByText('MyBSWHealth')).not.toBeInTheDocument();
    });

    it('displays Video Visit badge when available', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      expect(screen.getByText('Video Visit')).toBeInTheDocument();
      expect(screen.getByLabelText('Video visit available')).toBeInTheDocument();
    });

    it('does not display Video Visit badge when not available', () => {
      const provider = createMockProvider({
        availability: { myBSWHealth: true, videoVisit: false, onlineScheduling: true },
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.queryByText('Video Visit')).not.toBeInTheDocument();
    });

    it('displays both badges when both are available', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      expect(screen.getByText('MyBSWHealth')).toBeInTheDocument();
      expect(screen.getByText('Video Visit')).toBeInTheDocument();
    });

    it('does not display any badges when none are available', () => {
      const provider = createMockProvider({
        availability: { myBSWHealth: false, videoVisit: false, onlineScheduling: true },
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.queryByText('MyBSWHealth')).not.toBeInTheDocument();
      expect(screen.queryByText('Video Visit')).not.toBeInTheDocument();
    });
  });

  describe('Schedule Appointment CTA', () => {
    it('displays CTA when online scheduling is available', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      expect(screen.getByTestId('cta-button')).toBeInTheDocument();
    });

    it('does not display CTA when online scheduling is not available', () => {
      const provider = createMockProvider({
        availability: { myBSWHealth: true, videoVisit: true, onlineScheduling: false },
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.queryByTestId('cta-button')).not.toBeInTheDocument();
    });

    it('does not display CTA when scheduling link is missing', () => {
      const provider = createMockProvider({ schedulingLink: undefined });
      render(<ProviderCard provider={provider} />);

      expect(screen.queryByTestId('cta-button')).not.toBeInTheDocument();
    });

    it('calls onScheduleClick when CTA is clicked', () => {
      const onScheduleClick = vi.fn();
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} onScheduleClick={onScheduleClick} />);

      const ctaButton = screen.getByTestId('cta-button');
      ctaButton.click();

      expect(onScheduleClick).toHaveBeenCalledWith('provider-123');
    });

    it('CTA has correct aria-label', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      const ctaButton = screen.getByTestId('cta-button');
      expect(ctaButton).toHaveAttribute('aria-label', 'Schedule appointment with Dr. John Smith');
    });
  });

  describe('Profile Link', () => {
    it('renders provider name as link to profile', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      const nameElement = screen.getByText('Dr. John Smith');
      const link = nameElement.closest('a');
      expect(link).toHaveAttribute('href', '/provider/john-smith');
    });

    it('has correct aria-label for profile link', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      const nameElement = screen.getByText('Dr. John Smith');
      const link = nameElement.closest('a');
      expect(link).toHaveAttribute('aria-label', 'View profile of Dr. John Smith, MD');
    });
  });

  describe('Edge Cases', () => {
    it('handles provider with no credentials', () => {
      const provider = createMockProvider({ credentials: '' });
      render(<ProviderCard provider={provider} />);

      expect(screen.getByText('Dr. John Smith')).toBeInTheDocument();
      expect(screen.queryByText(', ')).not.toBeInTheDocument();
    });

    it('handles provider with empty specialties array', () => {
      const provider = createMockProvider({ specialties: [] });
      render(<ProviderCard provider={provider} />);

      // Should not crash, just not display specialty section
      expect(screen.getByTestId('card')).toBeInTheDocument();
    });

    it('handles provider with empty locations array', () => {
      const provider = createMockProvider({ locations: [] });
      render(<ProviderCard provider={provider} />);

      // Should not crash, just not display location section
      expect(screen.getByTestId('card')).toBeInTheDocument();
    });

    it('handles missing user location gracefully', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      // Should still render but without distance
      expect(screen.getByTestId('card')).toBeInTheDocument();
    });

    it('handles provider without latitude/longitude', () => {
      const provider = createMockProvider({
        locations: [
          {
            address: '123 Main St',
            city: 'Dallas',
            state: 'TX',
            zipCode: '75201',
            isPrimary: true,
          },
        ],
      });
      const userLocation = { latitude: 32.7767, longitude: -96.797 };
      render(<ProviderCard provider={provider} userLocation={userLocation} />);

      // Should render without distance
      expect(screen.getByText(/123 Main St, Dallas, TX 75201/)).toBeInTheDocument();
    });

    it('handles zero rating', () => {
      const provider = createMockProvider({
        rating: { averageRating: 0, totalReviews: 0 },
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.getByLabelText('0 out of 5 stars')).toBeInTheDocument();
      expect(screen.getByText('(0)')).toBeInTheDocument();
    });

    it('handles perfect 5-star rating', () => {
      const provider = createMockProvider({
        rating: { averageRating: 5, totalReviews: 200 },
      });
      render(<ProviderCard provider={provider} />);

      expect(screen.getByLabelText('5 out of 5 stars')).toBeInTheDocument();
      expect(screen.getByText('(200)')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper semantic structure', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      // Check for heading
      const heading = screen.getByRole('heading', { level: 3 });
      expect(heading).toHaveTextContent('Dr. John Smith');
    });

    it('has aria-hidden on decorative icons', () => {
      const provider = createMockProvider();
      const { container } = render(<ProviderCard provider={provider} />);

      // Icons should be aria-hidden
      const icons = container.querySelectorAll('i');
      icons.forEach((icon) => {
        expect(icon).toHaveAttribute('aria-hidden', 'true');
      });
    });

    it('has descriptive labels for interactive elements', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      expect(screen.getByLabelText(/View profile of/)).toBeInTheDocument();
      expect(screen.getByLabelText(/Schedule appointment with/)).toBeInTheDocument();
    });

    it('has proper link attributes for external links', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      const locationLink = screen.getByText(/123 Main St, Dallas, TX 75201/).closest('a');
      expect(locationLink).toHaveAttribute('rel', 'noopener noreferrer');
      expect(locationLink).toHaveAttribute('target', '_blank');
    });
  });

  describe('Responsive Behavior', () => {
    it('applies correct flex layout classes', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      const card = screen.getByTestId('card');
      expect(card).toHaveClass('flex', 'flex-col', 'h-full');
    });

    it('card content has proper spacing classes', () => {
      const provider = createMockProvider();
      render(<ProviderCard provider={provider} />);

      const cardContent = screen.getByTestId('card-content');
      expect(cardContent).toHaveClass('p-size-medium', 'flex', 'flex-col', 'gap-size-medium');
    });
  });
});
