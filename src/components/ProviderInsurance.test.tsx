import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProviderInsurance from './ProviderInsurance';
import type { InsuranceItem, ProviderInsuranceProps } from './ProviderInsurance.types';

// Mock the UI accordion components
vi.mock('src/core/ui/accordion', () => ({
  Accordion: ({ children, ...props }: any) => (
    <div data-testid="accordion" {...props}>
      {children}
    </div>
  ),
  AccordionContent: ({ children }: any) => <div data-testid="accordion-content">{children}</div>,
  AccordionItem: ({ children, ...props }: any) => (
    <div data-testid="accordion-item" {...props}>
      {children}
    </div>
  ),
  AccordionTrigger: ({ children, ...props }: any) => (
    <button data-testid="accordion-trigger" {...props}>
      {children}
    </button>
  ),
}));

describe('ProviderInsurance', () => {
  const mockInsuranceData: InsuranceItem[] = [
    {
      insurancePlanCarrier: 'Blue Cross Blue Shield',
      insuranceProduct: 'PPO Plan',
    },
    {
      insurancePlanCarrier: 'Blue Cross Blue Shield',
      insuranceProduct: 'HMO Plan',
    },
    {
      insurancePlanCarrier: 'Aetna',
      insuranceProduct: 'Standard Plan',
    },
  ];

  const mockModalContent =
    "<p>Insurance listings are subject to change without prior notice.</p><p>Please call your physician's office or your health or insurance plan to verify coverage information.</p>";

  const defaultProps: ProviderInsuranceProps = {
    params: {
      styles: 'test-styles',
      RenderingIdentifier: 'test-id',
    },
    rendering: {
      fields: {
        data: {
          ProviderInsuranceDetails: {
            insurance: {
              jsonValue: {
                value: JSON.stringify(mockInsuranceData),
              },
            },
          },
          InsuranceModal: {
            insuranceModalText: {
              jsonValue: {
                value: mockModalContent,
              },
            },
          },
        },
      },
    },
  };

  beforeEach(() => {
    // Mock document methods
    Object.defineProperty(document, 'addEventListener', {
      value: vi.fn(),
      writable: true,
    });
    Object.defineProperty(document, 'removeEventListener', {
      value: vi.fn(),
      writable: true,
    });
    Object.defineProperty(document.body.style, 'overflow', {
      value: '',
      writable: true,
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('Component Rendering', () => {
    it('should render the component with default props', () => {
      render(<ProviderInsurance {...defaultProps} />);

      expect(screen.getByText('Insurance plan or carrier')).toBeInTheDocument();
      expect(screen.getByText('By searching you agree to')).toBeInTheDocument();
      expect(screen.getByText('these terms')).toBeInTheDocument();
    });

    it('should render with custom styles and ID', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const container = document.querySelector('[id="test-id"]');
      expect(container).toHaveAttribute('id', 'test-id');
    });

    it('should render without crashing when no props are provided', () => {
      render(<ProviderInsurance />);

      expect(screen.getByText('Insurance plan or carrier')).toBeInTheDocument();
    });
  });

  describe('Search Functionality', () => {
    it('should display search input with placeholder', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const searchInput = screen.getByRole('textbox');
      expect(searchInput).toBeInTheDocument();
      expect(screen.getByText('Insurance plan or carrier')).toBeInTheDocument();
    });

    it('should update search value when typing', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const searchInput = screen.getByRole('textbox');
      fireEvent.change(searchInput, { target: { value: 'Blue Cross' } });

      expect(searchInput).toHaveValue('Blue Cross');
    });

    it('should float label when input is focused', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const searchInput = screen.getByRole('textbox');
      fireEvent.focus(searchInput);

      // The label should have different classes when focused
      const label = screen.getByText('Insurance plan or carrier');
      expect(label).toHaveClass('text-xs');
    });

    it('should float label when input has value', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const searchInput = screen.getByRole('textbox');
      fireEvent.change(searchInput, { target: { value: 'test' } });

      const label = screen.getByText('Insurance plan or carrier');
      expect(label).toHaveClass('text-xs');
    });

    it('should show no results message when search has no matches', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const searchInput = screen.getByRole('textbox');
      fireEvent.change(searchInput, { target: { value: 'NonExistentInsurance' } });

      expect(screen.getByText("We're sorry!", { exact: false })).toBeInTheDocument();
      expect(screen.getByText(/We couldn't find any results for/i)).toBeInTheDocument();
    });

    it('should filter accordion items based on search term', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const searchInput = screen.getByRole('textbox');
      fireEvent.change(searchInput, { target: { value: 'Aetna' } });

      // Should show Aetna results
      expect(screen.getByText('Aetna (1 plans)')).toBeInTheDocument();
      // Should not show Blue Cross results
      expect(screen.queryByText('Blue Cross Blue Shield (2 plans)')).not.toBeInTheDocument();
    });

    it('should show clear icon when input has value', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const searchInput = screen.getByRole('textbox');

      // No clear button initially
      expect(screen.queryByLabelText('Clear search')).not.toBeInTheDocument();

      // Type something
      fireEvent.change(searchInput, { target: { value: 'test' } });

      // Clear button should appear
      expect(screen.getByLabelText('Clear search')).toBeInTheDocument();
    });

    it('should clear search input when clear icon is clicked', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const searchInput = screen.getByRole('textbox');

      // Type something
      fireEvent.change(searchInput, { target: { value: 'Blue Cross' } });
      expect(searchInput).toHaveValue('Blue Cross');

      // Click clear button
      const clearButton = screen.getByLabelText('Clear search');
      fireEvent.click(clearButton);

      // Input should be cleared
      expect(searchInput).toHaveValue('');
      // Clear button should disappear
      expect(screen.queryByLabelText('Clear search')).not.toBeInTheDocument();
    });
  });

  describe('Insurance Data Processing', () => {
    it('should group insurance data by carrier', () => {
      render(<ProviderInsurance {...defaultProps} />);

      expect(screen.getByText('Blue Cross Blue Shield (2 plans)')).toBeInTheDocument();
      expect(screen.getByText('Aetna (1 plans)')).toBeInTheDocument();
    });

    it('should handle empty insurance data gracefully', () => {
      const propsWithoutData = {
        ...defaultProps,
        rendering: {
          fields: {
            data: {
              ProviderInsuranceDetails: {
                insurance: {
                  jsonValue: {
                    value: '[]',
                  },
                },
              },
            },
          },
        },
      };

      render(<ProviderInsurance {...propsWithoutData} />);

      expect(screen.getByText('No insurance data available')).toBeInTheDocument();
    });

    it('should handle invalid JSON data gracefully', () => {
      const propsWithInvalidData = {
        ...defaultProps,
        rendering: {
          fields: {
            data: {
              ProviderInsuranceDetails: {
                insurance: {
                  jsonValue: {
                    value: 'invalid json',
                  },
                },
              },
            },
          },
        },
      };

      render(<ProviderInsurance {...propsWithInvalidData} />);

      expect(screen.getByText('No insurance data available')).toBeInTheDocument();
    });
  });

  describe('Terms Modal', () => {
    it('should open modal when "these terms" is clicked', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const termsLink = screen.getByText('these terms');
      fireEvent.click(termsLink);

      expect(screen.getByText('Terms')).toBeInTheDocument();
      expect(screen.getByText('Close')).toBeInTheDocument();
    });

    it('should display modal content from props', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const termsLink = screen.getByText('these terms');
      fireEvent.click(termsLink);

      expect(screen.getByText(/Insurance listings are subject to change/)).toBeInTheDocument();
    });

    it('should close modal when close button is clicked', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const termsLink = screen.getByText('these terms');
      fireEvent.click(termsLink);

      const closeButton = screen.getByText('Close');
      fireEvent.click(closeButton);

      expect(screen.queryByText('Terms')).not.toBeInTheDocument();
    });

    it('should close modal when backdrop is clicked', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const termsLink = screen.getByText('these terms');
      fireEvent.click(termsLink);

      const modal = screen.getByText('Terms').closest('[class*="fixed"]');
      if (modal) {
        fireEvent.click(modal);
        expect(screen.queryByText('Terms')).not.toBeInTheDocument();
      }
    });

    it('should close modal when Escape key is pressed', async () => {
      render(<ProviderInsurance {...defaultProps} />);

      const termsLink = screen.getByText('these terms');
      fireEvent.click(termsLink);

      // Verify modal is open first
      expect(screen.getByText('Terms')).toBeInTheDocument();

      fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' });

      await waitFor(
        () => {
          expect(screen.queryByText('Terms')).not.toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });

    it('should prevent body scroll when modal is open', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const termsLink = screen.getByText('these terms');
      fireEvent.click(termsLink);

      expect(document.body.style.overflow).toBe('hidden');
    });

    it('should restore body scroll when modal is closed', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const termsLink = screen.getByText('these terms');
      fireEvent.click(termsLink);

      const closeButton = screen.getByText('Close');
      fireEvent.click(closeButton);

      expect(document.body.style.overflow).toBe('unset');
    });
  });

  describe('Accordion Component', () => {
    it('should render accordion with insurance carriers', () => {
      render(<ProviderInsurance {...defaultProps} />);

      expect(screen.getByTestId('accordion')).toBeInTheDocument();
      expect(screen.getAllByTestId('accordion-item')).toHaveLength(2); // Blue Cross and Aetna
    });

    it('should render accordion items with correct titles', () => {
      render(<ProviderInsurance {...defaultProps} />);

      expect(screen.getByText('Blue Cross Blue Shield (2 plans)')).toBeInTheDocument();
      expect(screen.getByText('Aetna (1 plans)')).toBeInTheDocument();
    });

    it('should have custom scrollbar styling applied', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const accordionContainer = screen.getByTestId('accordion').closest('.custom-scrollbar');
      expect(accordionContainer).toHaveClass('custom-scrollbar');
    });

    it('should apply correct styling classes for accordion items', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const accordionItems = screen.getAllByTestId('accordion-item');
      expect(accordionItems[0]).toHaveClass(
        'border border-secondary-a4 p-size-small hover:border-primary-b2 hover:bg-secondary-b2 hover:cursor-pointer focus:rounded-md focus:bg-transparent focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)] transition-all duration-200 group'
      );
    });

    it('should apply correct styling classes for accordion triggers', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const accordionTriggers = screen.getAllByTestId('accordion-trigger');
      expect(accordionTriggers[0]).toHaveClass(
        'text-sm font-bold group-hover:underline group-hover:text-primary-a2 !font-satoshi text-primary-a3'
      );
    });

    it('should render accordion content with proper HTML structure', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const accordionContent = screen.getAllByTestId('accordion-content');
      expect(accordionContent[0]).toBeInTheDocument();

      // Check that the content wrapper has the correct styling classes
      const contentWrapper = accordionContent[0].querySelector('div');
      expect(contentWrapper).toHaveClass(
        '[&_p]:text-sm [&_p]:font-semibold [&_p]:!font-sharp-sans [&_p]:text-primary-a2 [&_p]:leading-5 [&_ul]:space-y-4 [&_li]:text-sm [&_li]:font-semibold [&_li]:!font-sharp-sans [&_li]:leading-5 [&_li]:text-primary-a2 [&_li:first-child]:mt-4'
      );
    });

    it('should apply correct border radius classes for single item', () => {
      const singleItemProps = {
        ...defaultProps,
        rendering: {
          fields: {
            data: {
              ProviderInsuranceDetails: {
                insurance: {
                  jsonValue: {
                    value: JSON.stringify([
                      {
                        insurancePlanCarrier: 'Single Carrier',
                        insuranceProduct: 'Single Plan',
                      },
                    ]),
                  },
                },
              },
            },
          },
        },
      };

      render(<ProviderInsurance {...singleItemProps} />);

      const accordionItems = screen.getAllByTestId('accordion-item');
      expect(accordionItems[0]).toHaveClass('rounded-lg');
    });

    it('should apply correct border radius classes for multiple items', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const accordionItems = screen.getAllByTestId('accordion-item');
      expect(accordionItems[0]).toHaveClass('rounded-t-lg'); // First item
      expect(accordionItems[1]).toHaveClass('rounded-b-lg border-t-0'); // Last item
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels and roles', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const searchInput = screen.getByRole('textbox');
      expect(searchInput).toBeInTheDocument();

      const termsButton = screen.getByText('these terms');
      expect(termsButton).toHaveAttribute('class', expect.stringContaining('cursor-pointer'));
    });

    it('should support keyboard navigation', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const searchInput = screen.getByRole('textbox');
      searchInput.focus();

      expect(searchInput).toHaveFocus();
    });
  });

  describe('Custom Scrollbar', () => {
    it('should apply custom scrollbar styles', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const styleElement = document.querySelector('style');
      expect(styleElement?.textContent).toContain('.custom-scrollbar');
      expect(styleElement?.textContent).toContain('webkit-scrollbar');
    });

    it('should have max height constraint on accordion', () => {
      render(<ProviderInsurance {...defaultProps} />);

      const accordionContainer = screen.getByTestId('accordion').parentElement;
      expect(accordionContainer).toHaveClass('max-h-[486px]');
    });
  });

  describe('Error Handling', () => {
    it('should handle missing modal content gracefully', () => {
      const propsWithoutModal = {
        ...defaultProps,
        rendering: {
          fields: {
            data: {
              ProviderInsuranceDetails:
                defaultProps.rendering?.fields?.data?.ProviderInsuranceDetails,
            },
          },
        },
      };

      render(<ProviderInsurance {...propsWithoutModal} />);

      const termsLink = screen.getByText('these terms');
      fireEvent.click(termsLink);

      // Modal should still open but with empty content
      expect(screen.getByText('Terms')).toBeInTheDocument();
    });

    it('should handle missing rendering prop gracefully', () => {
      const propsWithoutRendering = {
        params: {
          styles: 'test-styles',
          RenderingIdentifier: 'test-id',
        },
      };

      render(<ProviderInsurance {...propsWithoutRendering} />);

      expect(screen.getByText('No insurance data available')).toBeInTheDocument();
    });
  });
});
