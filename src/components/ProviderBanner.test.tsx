import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ProviderBanner from './ProviderBanner';
import { ProviderBannerCombinedProps } from 'src/core/molecules/ProviderBanner/ProviderBanner.sitecore.types';

// Mock data matching your API structure
const mockProviderData: ProviderBannerCombinedProps = {
  rendering: {
    componentName: 'ProviderBanner',
  },
  fields: {
    ProviderId: { value: 'test-provider-id' },
    BackgroundColor: { value: 'bsw-blue' },
    EnableScrollBehavior: { value: '1' },
    ShowSupportingInfo: { value: '1' },
    MobileCtaPosition: { value: 'bottom' },
    data: {
      contextItem: {
        providerImage: {
          jsonValue: {
            value:
              'https://phyndapi-n9-prod-east2-dgb5gra6fdffawgn.eastus2-01.azurewebsites.net/V1/Photo/1609165919',
          },
        },
        providerName: {
          jsonValue: {
            value: 'Sheena Black, MD',
          },
        },
        providerspeciality: {
          jsonValue: {
            value: JSON.stringify([
              {
                Specialty: 'Orthopedic Sports Medicine',
                id: '15440884',
                specialtyId: '204546',
                typeCode: null,
                isBoardCertified: false,
                aliases: null,
                subSpecialty: '',
                practiceFocus: null,
                isPrimary: true,
              },
              {
                Specialty: 'Hip Surgery',
                id: '15440885',
                specialtyId: '11440',
                typeCode: null,
                isBoardCertified: false,
                aliases: null,
                subSpecialty: '',
                practiceFocus: null,
                isPrimary: false,
              },
            ]),
          },
        },
        providerRating: {
          jsonValue: {
            value: JSON.stringify({
              aggregateRatings: {
                averageRating: 4.8,
                distribution: null,
                ratingCount: 633,
                reviewCount: 298,
                subRatings: [],
              },
              summary: null,
              reviews: [],
            }),
          },
        },
        providerAgeGroupsSeen: {
          jsonValue: {
            value: JSON.stringify([
              {
                id: 741509,
                name: 'Adolescents (ages 12-18)',
                ageGroupId: 15,
                createdDate: '2023-08-07T06:19:12Z',
                modifiedDate: '2025-06-26T14:53:56Z',
                healthSystemID: null,
              },
              {
                id: 700741,
                name: 'Adults',
                ageGroupId: 16,
                createdDate: '2023-08-03T11:17:36Z',
                modifiedDate: '2025-06-26T14:53:56Z',
                healthSystemID: null,
              },
            ]),
          },
        },
        providerLanguage: null,
        providerAcceptingNewPatients: {
          jsonValue: {
            value: true,
          },
        },
        providerReferable: {
          jsonValue: {
            value: false,
          },
        },
        providerOpenSchedulingAvailable: {
          jsonValue: {
            value: false,
          },
        },
        providerconsumerCallCenterNumber: {
          jsonValue: {
            value: '4698007200',
          },
        },
        providerlocations: {
          jsonValue: {
            value: JSON.stringify([
              {
                locationID: '9953',
                locationName: 'Baylor Scott & White Orthopedic Associates of Dallas - McKinney',
                locationPhone: '469.800.7200',
                openSchedules: null,
              },
            ]),
          },
        },
      },
    },
  },
  params: {
    BackgroundColor: 'bsw-blue',
    EnableScrollBehavior: '1',
    ShowSupportingInfo: '1',
    MobileCtaPosition: 'bottom',
    DynamicPlaceholderId: 'provider-banner-test',
  },
};

// Mock window.open for CTA tests
const mockWindowOpen = vi.fn();
Object.defineProperty(window, 'open', {
  writable: true,
  value: mockWindowOpen,
});

// Mock window.location for phone CTA tests
const mockLocation = {
  href: '',
};
Object.defineProperty(window, 'location', {
  writable: true,
  value: mockLocation,
});

describe('ProviderBanner', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockLocation.href = '';
  });

  describe('Basic Rendering', () => {
    it('renders provider name correctly', () => {
      render(<ProviderBanner {...mockProviderData} />);
      expect(screen.getAllByText('Sheena Black, MD')).toHaveLength(3); // Mobile, tablet, and desktop
    });

    it('renders provider specialties in description', () => {
      render(<ProviderBanner {...mockProviderData} />);
      expect(screen.getAllByText(/Orthopedic Sports Medicine/)).toHaveLength(3); // Mobile, tablet, and desktop
    });

    it('renders provider image with correct alt text', () => {
      render(<ProviderBanner {...mockProviderData} />);
      const images = screen.getAllByAltText('Sheena Black, MD - Healthcare Provider');
      expect(images).toHaveLength(3); // Mobile, tablet, and desktop
      expect(images[0]).toHaveAttribute('src', expect.stringContaining('1609165919'));
    });

    it('applies correct section ID from params', () => {
      const { container } = render(<ProviderBanner {...mockProviderData} />);
      const section = container.querySelector('section');
      expect(section).toHaveAttribute('id', 'provider-banner-test');
    });
  });

  describe('Supporting Information', () => {
    it('displays supporting information on desktop when not sticky', () => {
      render(<ProviderBanner {...mockProviderData} />);
      expect(screen.getAllByText('4.8 Rating')).toHaveLength(1); // Desktop only
      expect(screen.getAllByText('Accepting new patients')).toHaveLength(1); // Desktop only
      expect(screen.getAllByText(/Ages seen 12\+ yrs/)).toHaveLength(1); // Desktop only
    });

    it('hides supporting info when ShowSupportingInfo is disabled', () => {
      const propsWithoutSupporting = {
        ...mockProviderData,
        params: { ...mockProviderData.params, ShowSupportingInfo: '0' },
      };
      render(<ProviderBanner {...propsWithoutSupporting} />);
      expect(screen.queryByText('4.8 Rating')).not.toBeInTheDocument();
    });
  });

  describe('CTA Functionality', () => {
    it('renders primary CTA button when phone number is available', () => {
      render(<ProviderBanner {...mockProviderData} />);
      expect(screen.getAllByText('Call to Schedule')).toHaveLength(2); // Desktop + Mobile (no tablet CTA)
    });

    it('renders secondary CTA button', () => {
      render(<ProviderBanner {...mockProviderData} />);
      expect(screen.getAllByText('Secondary Button')).toHaveLength(2); // Desktop + Mobile (no tablet CTA)
    });

    it('handles primary CTA click correctly', () => {
      render(<ProviderBanner {...mockProviderData} />);
      const primaryButtons = screen.getAllByText('Call to Schedule');
      const desktopButton = primaryButtons[0]; // Desktop button

      fireEvent.click(desktopButton);

      expect(mockLocation.href).toBe('tel:4698007200');
    });

    it('handles secondary CTA click correctly', () => {
      render(<ProviderBanner {...mockProviderData} />);
      const secondaryButtons = screen.getAllByText('Secondary Button');
      const desktopButton = secondaryButtons[0]; // Desktop button

      fireEvent.click(desktopButton);

      // Secondary button click should not throw errors
      expect(desktopButton).toBeInTheDocument();
    });

    it('renders desktop CTA buttons with correct styling', () => {
      render(<ProviderBanner {...mockProviderData} />);

      // Primary button styling (desktop version)
      const primaryButtons = screen.getAllByText('Call to Schedule');
      const desktopPrimaryButton = primaryButtons[0];
      expect(desktopPrimaryButton).toHaveClass('bg-primary-b2');
      expect(desktopPrimaryButton).toHaveClass('text-secondary-a1');
      expect(desktopPrimaryButton).toHaveClass('font-sharp-sans-bold');

      // Secondary button styling (desktop version)
      const secondaryButtons = screen.getAllByText('Secondary Button');
      const desktopSecondaryButton = secondaryButtons[0];
      expect(desktopSecondaryButton).toHaveClass('bg-secondary-b1');
      expect(desktopSecondaryButton).toHaveClass('text-secondary-a1');
      expect(desktopSecondaryButton).toHaveClass('font-sharp-sans-bold');
    });

    it('renders mobile CTA when available', () => {
      const { container } = render(<ProviderBanner {...mockProviderData} />);
      const mobileCTA = container.querySelector('.fixed.bottom-0');

      expect(mobileCTA).toBeInTheDocument();
    });

    it('renders both buttons in mobile CTA', () => {
      render(<ProviderBanner {...mockProviderData} />);

      // Check that both buttons exist in mobile view
      const mobileButtons = screen.getAllByText('Secondary Button');
      const mobilePrimaryButtons = screen.getAllByText('Call to Schedule');

      // Should have both desktop and mobile versions (no tablet CTA)
      expect(mobileButtons).toHaveLength(2); // Desktop + Mobile
      expect(mobilePrimaryButtons).toHaveLength(2); // Desktop + Mobile
    });

    it('mobile CTA buttons have correct flex layout', () => {
      const { container } = render(<ProviderBanner {...mockProviderData} />);
      const mobileCTA = container.querySelector('.fixed.bottom-0');
      const mobileButtonContainer = mobileCTA?.querySelector('.flex.flex-col.gap-3.w-full');

      expect(mobileButtonContainer).toBeInTheDocument();
    });

    it('both CTA buttons have correct height', () => {
      render(<ProviderBanner {...mockProviderData} />);

      const primaryButtons = screen.getAllByText('Call to Schedule');
      const secondaryButtons = screen.getAllByText('Secondary Button');

      // Both desktop and mobile buttons don't have h-11 class (user removed it)
      // But they should have proper padding and styling
      expect(primaryButtons[0]).toHaveClass('px-4', 'py-2');
      expect(secondaryButtons[0]).toHaveClass('px-4', 'py-2');
      expect(primaryButtons[1]).toHaveClass('px-4', 'py-2');
      expect(secondaryButtons[1]).toHaveClass('px-4', 'py-2');
    });

    it('CTA buttons have correct border radius', () => {
      render(<ProviderBanner {...mockProviderData} />);

      const primaryButtons = screen.getAllByText('Call to Schedule');
      const secondaryButtons = screen.getAllByText('Secondary Button');

      // Check desktop buttons
      expect(primaryButtons[0]).toHaveClass('rounded-sm');
      expect(secondaryButtons[0]).toHaveClass('rounded-sm');

      // Check mobile buttons
      expect(primaryButtons[1]).toHaveClass('rounded-sm');
      expect(secondaryButtons[1]).toHaveClass('rounded-sm');
    });

    it('handles missing CTA gracefully', () => {
      const propsWithoutCTA = {
        ...mockProviderData,
        fields: {
          ...mockProviderData.fields,
          data: {
            ...mockProviderData.fields.data!,
            contextItem: {
              ...mockProviderData.fields.data!.contextItem,
              providerconsumerCallCenterNumber: { jsonValue: { value: '' } },
            },
          },
        },
      };

      render(<ProviderBanner {...propsWithoutCTA} />);

      expect(screen.queryByText('Call to Schedule')).not.toBeInTheDocument();
      expect(screen.queryByText('Secondary Button')).not.toBeInTheDocument();
    });
  });

  describe('Background and Gradient', () => {
    it('applies correct background color variant', () => {
      const { container } = render(<ProviderBanner {...mockProviderData} />);
      const backgroundDiv = container.querySelector('[style*="--color-bsw-blue"]');

      expect(backgroundDiv).toBeInTheDocument();
    });

    it('applies gradient separator with correct clip-path', () => {
      const { container } = render(<ProviderBanner {...mockProviderData} />);
      const gradientDiv = container.querySelector('[style*="clip-path"]');

      expect(gradientDiv).toBeInTheDocument();
      expect(gradientDiv).toHaveAttribute('style', expect.stringContaining('clip-path'));
    });

    it('uses different gradient colors based on params', () => {
      const redVariantProps = {
        ...mockProviderData,
        params: { ...mockProviderData.params, BackgroundColor: 'bsw-red' as const },
      };

      const { container } = render(<ProviderBanner {...redVariantProps} />);
      const backgroundDiv = container.querySelector('[style*="--color-bsw-red"]');

      expect(backgroundDiv).toBeInTheDocument();
    });
  });

  describe('Fallback Scenarios', () => {
    it('renders with Sitecore fields when API data is not available', () => {
      const sitecoreProps: ProviderBannerCombinedProps = {
        rendering: {
          componentName: 'ProviderBanner',
        },
        fields: {
          ProviderId: { value: 'test-provider-id' },
          BackgroundColor: { value: 'bsw-blue' },
          EnableScrollBehavior: { value: '1' },
          ShowSupportingInfo: { value: '1' },
          MobileCtaPosition: { value: 'bottom' },
          CustomTitle: { value: 'Dr. John Doe' },
          CustomDescription: { value: 'Family Medicine' },
          CustomImage: {
            value: {
              src: '/test-image.jpg',
              alt: 'Test Image',
            },
          },
          CustomLanguages: { value: 'English, Spanish' },
        },
        params: mockProviderData.params,
      };

      render(<ProviderBanner {...sitecoreProps} />);

      expect(screen.getAllByText('Dr. John Doe')).toHaveLength(3); // Mobile, tablet, and desktop
      expect(screen.getAllByText('Family Medicine')).toHaveLength(3); // Mobile, tablet, and desktop
    });

    it('handles missing provider image gracefully', () => {
      const propsWithoutImage = {
        ...mockProviderData,
        fields: {
          ...mockProviderData.fields,
          data: {
            ...mockProviderData.fields.data!,
            contextItem: {
              ...mockProviderData.fields.data!.contextItem,
              providerImage: { jsonValue: { value: '' } },
            },
          },
        },
      };

      render(<ProviderBanner {...propsWithoutImage} />);

      const images = screen.getAllByAltText('Sheena Black, MD - Healthcare Provider');
      expect(images).toHaveLength(3); // Mobile, tablet, and desktop
      expect(images[0]).toHaveAttribute('src', expect.stringContaining('data:image/svg+xml'));
    });

    it('handles missing phone number gracefully', () => {
      const propsWithoutPhone = {
        ...mockProviderData,
        fields: {
          ...mockProviderData.fields,
          data: {
            ...mockProviderData.fields.data!,
            contextItem: {
              ...mockProviderData.fields.data!.contextItem,
              providerconsumerCallCenterNumber: { jsonValue: { value: '' } },
            },
          },
        },
      };

      render(<ProviderBanner {...propsWithoutPhone} />);

      expect(screen.queryByText('Call to Schedule')).not.toBeInTheDocument();
    });
  });

  describe('Responsive Behavior', () => {
    it('applies correct responsive classes for image sizing', () => {
      render(<ProviderBanner {...mockProviderData} />);
      const imageContainers = screen.getAllByAltText('Sheena Black, MD - Healthcare Provider');
      const imageContainer = imageContainers[0].parentElement; // Use first instance

      // Check mobile layout (first instance) - vertical stack with 100px size
      // Note: Using inline styles for 100px dimensions
      expect(imageContainer).toHaveStyle('width: 100px');
      expect(imageContainer).toHaveStyle('height: 100px');

      // Check tablet layout (second instance) - same 100px dimensions
      const tabletContainer = imageContainers[1].parentElement;
      expect(tabletContainer).toHaveStyle('width: 100px');
      expect(tabletContainer).toHaveStyle('height: 100px');

      // Check desktop layout (third instance) - 180px dimensions
      const desktopContainer = imageContainers[2].parentElement;
      expect(desktopContainer).toHaveStyle('width: 180px');
      expect(desktopContainer).toHaveStyle('height: 180px');
    });

    it('hides desktop CTA on mobile and tablet screens', () => {
      render(<ProviderBanner {...mockProviderData} />);
      const desktopCTAContainer = screen
        .getAllByText('Call to Schedule')[0]
        .closest('.hidden.md\\:flex');

      expect(desktopCTAContainer).toBeInTheDocument();
    });

    it('shows mobile CTA only on mobile and tablet screens', () => {
      const { container } = render(<ProviderBanner {...mockProviderData} />);
      const mobileCTAContainer = container.querySelector('.md\\:hidden');

      expect(mobileCTAContainer).toBeInTheDocument();
    });

    it('mobile CTA buttons use w-full for full width distribution', () => {
      const { container } = render(<ProviderBanner {...mockProviderData} />);
      const mobileCTA = container.querySelector('.fixed.bottom-0');
      const mobileButtons = mobileCTA?.querySelectorAll('button.w-full');

      expect(mobileButtons).toHaveLength(2);
    });
  });

  describe('Error Handling', () => {
    it('handles image load error gracefully', () => {
      render(<ProviderBanner {...mockProviderData} />);
      const images = screen.getAllByAltText(
        'Sheena Black, MD - Healthcare Provider'
      ) as HTMLImageElement[];
      const image = images[0]; // Use first instance

      // Simulate image load error
      fireEvent.error(image);

      expect(image.src).toContain('data:image/svg+xml');
    });

    it('handles malformed JSON in provider data gracefully', () => {
      const propsWithBadJSON = {
        ...mockProviderData,
        fields: {
          ...mockProviderData.fields,
          data: {
            ...mockProviderData.fields.data!,
            contextItem: {
              ...mockProviderData.fields.data!.contextItem,
              providerspeciality: { jsonValue: { value: 'invalid-json' } },
            },
          },
        },
      };

      expect(() => {
        render(<ProviderBanner {...propsWithBadJSON} />);
      }).not.toThrow();
    });
  });
});

export default mockProviderData;
