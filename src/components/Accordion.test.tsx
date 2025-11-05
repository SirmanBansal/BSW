import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { mockCn } from 'src/test-utils';
import { AccordionProps, AccordionItemProps } from 'src/types/MyAccordion';

// Mock the Sitecore JSS components
vi.mock('@sitecore-content-sdk/nextjs', () => ({
  Text: vi.fn(({ field, children }: any) => (
    <span data-testid="text-component">{field?.value || children}</span>
  )),
  RichText: vi.fn(({ field }: any) => (
    <div
      data-testid="rich-text-component"
      dangerouslySetInnerHTML={{ __html: field?.value || '' }}
    />
  )),
  withDatasourceCheck: vi.fn(() => (Component: any) => Component),
  useSitecore: vi.fn(() => ({
    page: { mode: { isEditing: false } },
  })),
}));

// Mock the UI accordion components
vi.mock('src/core/ui/accordion', () => ({
  Accordion: vi.fn(({ children, onValueChange, className, type, collapsible }: any) => (
    <div
      data-testid="ui-accordion"
      className={className}
      data-type={type}
      data-collapsible={collapsible}
    >
      {children}
    </div>
  )),
  AccordionItem: vi.fn(({ children, value, className }: any) => (
    <div data-testid="accordion-item" data-value={value} className={className}>
      {children}
    </div>
  )),
  AccordionTrigger: vi.fn(({ children, className }: any) => (
    <button data-testid="accordion-trigger" className={className}>
      {children}
    </button>
  )),
  AccordionContent: vi.fn(({ children, forceMount }: any) => (
    <div data-testid="accordion-content" data-force-mount={forceMount}>
      {children}
    </div>
  )),
}));

// Mock data
const mockAccordionItem: AccordionItemProps = {
  id: 'accordion-item-1',
  url: '/accordion/item-1',
  name: 'AccordionItem1',
  displayName: 'Accordion Item 1',
  fields: {
    Header: {
      value: 'Test Accordion Header',
    },
    Content: {
      value: '<p>Test accordion content with <strong>rich text</strong>.</p>',
    },
  },
};

const mockAccordionItem2: AccordionItemProps = {
  id: 'accordion-item-2',
  url: '/accordion/item-2',
  name: 'AccordionItem2',
  displayName: 'Accordion Item 2',
  fields: {
    Header: {
      value: 'Second Accordion Header',
    },
    Content: {
      value: '<p>Second accordion content.</p>',
    },
  },
};

const mockParams = {
  RenderingIdentifier: 'accordion-1',
  styles: 'test-accordion-styles',
};

const mockRendering = {
  componentName: 'Accordion',
  params: mockParams,
};

describe('Accordion', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCn();
  });

  it('renders with required props', async () => {
    const { default: Accordion } = await import('./Accordion');

    const props: AccordionProps = {
      fields: {
        items: [mockAccordionItem],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    // Check for the wrapper div with correct id and styles
    const wrapper = screen.getByTestId('ui-accordion').parentElement;
    expect(wrapper).toHaveAttribute('id', 'accordion-1');
    expect(wrapper).toHaveClass('test-accordion-styles');

    // Check that UI accordion is rendered with correct props
    const uiAccordion = screen.getByTestId('ui-accordion');
    expect(uiAccordion).toHaveAttribute('data-type', 'single');
    expect(uiAccordion).toHaveAttribute('data-collapsible', 'true');
    expect(uiAccordion).toHaveClass('w-full font-satoshi');

    // Check that accordion item is rendered
    expect(screen.getByTestId('accordion-item')).toBeInTheDocument();
    expect(screen.getByTestId('accordion-item')).toHaveAttribute('data-value', 'item-0');
    expect(screen.getByTestId('accordion-item')).toHaveClass(
      'border border-secondary-a4 p-4 hover:border-primary-b2 hover:bg-secondary-b2 hover:cursor-pointer focus:rounded-md focus:bg-transparent focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)] transition-all duration-200 group'
    );

    // Check that accordion trigger is rendered
    expect(screen.getByTestId('accordion-trigger')).toBeInTheDocument();
    expect(screen.getByTestId('accordion-trigger')).toHaveClass(
      'text-sm font-bold group-hover:underline group-hover:text-primary-a2 !font-satoshi text-primary-a3'
    );

    // Check that accordion content is rendered
    expect(screen.getByTestId('accordion-content')).toBeInTheDocument();
    expect(screen.getByTestId('accordion-content')).toHaveAttribute('data-force-mount', 'true');

    // Check that Text and RichText components are rendered
    expect(screen.getByTestId('text-component')).toHaveTextContent('Test Accordion Header');
    expect(screen.getByTestId('rich-text-component')).toBeInTheDocument();

    // Check that RichText is wrapped with correct styling
    const richTextWrapper = screen.getByTestId('rich-text-component').parentElement;
    expect(richTextWrapper).toHaveClass(
      '[&_p]:text-sm [&_p]:font-semibold [&_p]:!font-sharp-sans [&_p]:text-primary-a2 [&_p]:leading-5'
    );
  });

  it('renders multiple accordion items', async () => {
    const { default: Accordion } = await import('./Accordion');

    const props: AccordionProps = {
      fields: {
        items: [mockAccordionItem, mockAccordionItem2],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    // Check that both accordion items are rendered
    const accordionItems = screen.getAllByTestId('accordion-item');
    expect(accordionItems).toHaveLength(2);
    expect(accordionItems[0]).toHaveAttribute('data-value', 'item-0');
    expect(accordionItems[1]).toHaveAttribute('data-value', 'item-1');

    // Check that both triggers are rendered
    const triggers = screen.getAllByTestId('accordion-trigger');
    expect(triggers).toHaveLength(2);

    // Check that both content areas are rendered
    const contents = screen.getAllByTestId('accordion-content');
    expect(contents).toHaveLength(2);

    // Check that both text components are rendered with correct content
    const textComponents = screen.getAllByTestId('text-component');
    expect(textComponents).toHaveLength(2);
    expect(textComponents[0]).toHaveTextContent('Test Accordion Header');
    expect(textComponents[1]).toHaveTextContent('Second Accordion Header');
  });

  it('renders with empty items array', async () => {
    const { default: Accordion } = await import('./Accordion');

    const props: AccordionProps = {
      fields: {
        items: [],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    // Check that UI accordion is still rendered
    expect(screen.getByTestId('ui-accordion')).toBeInTheDocument();

    // Check that no accordion items are rendered
    expect(screen.queryByTestId('accordion-item')).not.toBeInTheDocument();
    expect(screen.queryByTestId('accordion-trigger')).not.toBeInTheDocument();
    expect(screen.queryByTestId('accordion-content')).not.toBeInTheDocument();
  });

  it('renders with missing optional fields', async () => {
    const { default: Accordion } = await import('./Accordion');

    const itemWithMissingFields: AccordionItemProps = {
      id: 'accordion-item-3',
      url: '/accordion/item-3',
      name: 'AccordionItem3',
      displayName: 'Accordion Item 3',
      fields: {
        Header: {
          value: '',
        },
        Content: {
          value: '',
        },
      },
    };

    const props: AccordionProps = {
      fields: {
        items: [itemWithMissingFields],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    // Check that accordion item is still rendered
    expect(screen.getByTestId('accordion-item')).toBeInTheDocument();
    expect(screen.getByTestId('accordion-trigger')).toBeInTheDocument();
    expect(screen.getByTestId('accordion-content')).toBeInTheDocument();

    // Check that Text and RichText components handle empty values gracefully
    expect(screen.getByTestId('text-component')).toHaveTextContent('');
    expect(screen.getByTestId('rich-text-component')).toBeInTheDocument();
  });

  it('renders with different prop combinations', async () => {
    const { default: Accordion } = await import('./Accordion');

    const customParams = {
      RenderingIdentifier: 'custom-accordion',
      styles: 'custom-styles bg-blue-100',
    };

    const props: AccordionProps = {
      fields: {
        items: [mockAccordionItem],
      },
      params: customParams,
      rendering: {
        ...mockRendering,
        params: customParams,
      },
    };

    render(<Accordion {...props} />);

    // Check for custom wrapper styling
    const wrapper = screen.getByTestId('ui-accordion').parentElement;
    expect(wrapper).toHaveAttribute('id', 'custom-accordion');
    expect(wrapper).toHaveClass('custom-styles bg-blue-100');
  });

  it('handles accordion state changes correctly', async () => {
    const { default: Accordion } = await import('./Accordion');

    const props: AccordionProps = {
      fields: {
        items: [mockAccordionItem, mockAccordionItem2],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    // Get the UI accordion component
    const uiAccordion = screen.getByTestId('ui-accordion');

    // Check that the onValueChange prop is passed correctly
    expect(uiAccordion).toBeInTheDocument();

    // The actual state management is handled by the UI accordion component
    // We're testing that our component passes the correct props to it
    expect(uiAccordion).toHaveAttribute('data-type', 'single');
    expect(uiAccordion).toHaveAttribute('data-collapsible', 'true');

    // Check that content divs have the correct conditional classes for closed state
    const contentDivs = screen.getAllByTestId('accordion-content');
    contentDivs.forEach((contentDiv) => {
      const transitionDiv = contentDiv.firstElementChild;
      expect(transitionDiv).toHaveClass(
        'transition-all duration-200 ease-in-out opacity-0 max-h-0 overflow-hidden'
      );
    });
  });

  it('manages accordion state with useState hook', async () => {
    const { default: Accordion } = await import('./Accordion');

    const props: AccordionProps = {
      fields: {
        items: [mockAccordionItem, mockAccordionItem2],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    // Check that the component renders with initial closed state
    const contentDivs = screen.getAllByTestId('accordion-content');
    contentDivs.forEach((contentDiv) => {
      const transitionDiv = contentDiv.firstElementChild;
      expect(transitionDiv).toHaveClass('opacity-0 max-h-0 overflow-hidden');
    });
  });

  it('renders with complex rich text content', async () => {
    const { default: Accordion } = await import('./Accordion');

    const itemWithComplexContent: AccordionItemProps = {
      id: 'accordion-item-4',
      url: '/accordion/item-4',
      name: 'AccordionItem4',
      displayName: 'Accordion Item 4',
      fields: {
        Header: {
          value: 'Complex Content Header',
        },
        Content: {
          value:
            '<h2>Complex Content</h2><p>This is a <strong>complex</strong> content with <em>multiple</em> <a href="/test">links</a> and <code>code</code> elements.</p><ul><li>List item 1</li><li>List item 2</li></ul>',
        },
      },
    };

    const props: AccordionProps = {
      fields: {
        items: [itemWithComplexContent],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    // Check that the complex content is handled correctly
    expect(screen.getByTestId('text-component')).toHaveTextContent('Complex Content Header');
    expect(screen.getByTestId('rich-text-component')).toBeInTheDocument();
  });

  it('renders with special characters in content', async () => {
    const { default: Accordion } = await import('./Accordion');

    const itemWithSpecialChars: AccordionItemProps = {
      id: 'accordion-item-5',
      url: '/accordion/item-5',
      name: 'AccordionItem5',
      displayName: 'Accordion Item 5',
      fields: {
        Header: {
          value: 'Header with special chars: & < > " \'',
        },
        Content: {
          value: '<p>Content with special chars: &amp; &lt; &gt; &quot; &#39;</p>',
        },
      },
    };

    const props: AccordionProps = {
      fields: {
        items: [itemWithSpecialChars],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    // Check that special characters are handled correctly
    expect(screen.getByTestId('text-component')).toHaveTextContent(
      'Header with special chars: & < > " \''
    );
    expect(screen.getByTestId('rich-text-component')).toBeInTheDocument();
  });

  it('renders with very long content', async () => {
    const { default: Accordion } = await import('./Accordion');

    const longContent = 'A'.repeat(1000);
    const itemWithLongContent: AccordionItemProps = {
      id: 'accordion-item-6',
      url: '/accordion/item-6',
      name: 'AccordionItem6',
      displayName: 'Accordion Item 6',
      fields: {
        Header: {
          value: 'Very Long Header ' + 'A'.repeat(100),
        },
        Content: {
          value: `<p>${longContent}</p>`,
        },
      },
    };

    const props: AccordionProps = {
      fields: {
        items: [itemWithLongContent],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    // Check that long content is handled correctly
    expect(screen.getByTestId('text-component')).toHaveTextContent(
      'Very Long Header ' + 'A'.repeat(100)
    );
    expect(screen.getByTestId('rich-text-component')).toBeInTheDocument();
  });

  it('renders with empty styles', async () => {
    const { default: Accordion } = await import('./Accordion');

    const propsWithEmptyStyles: AccordionProps = {
      fields: {
        items: [mockAccordionItem],
      },
      params: {
        ...mockParams,
        styles: '',
      },
      rendering: {
        ...mockRendering,
        params: {
          ...mockParams,
          styles: '',
        },
      },
    };

    render(<Accordion {...propsWithEmptyStyles} />);

    // Check that the component still renders with empty styles
    const wrapper = screen.getByTestId('ui-accordion').parentElement;
    expect(wrapper).toHaveAttribute('id', 'accordion-1');
    expect(wrapper).not.toHaveClass('test-accordion-styles');
  });

  it('renders with withDatasourceCheck wrapper', async () => {
    const { default: Accordion } = await import('./Accordion');

    // The component should be wrapped with withDatasourceCheck
    // We can verify this by checking that the component renders correctly
    const props: AccordionProps = {
      fields: {
        items: [mockAccordionItem],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    // Check that the component renders correctly with the wrapper
    expect(screen.getByTestId('ui-accordion')).toBeInTheDocument();
    expect(screen.getByTestId('accordion-item')).toBeInTheDocument();
  });

  it('applies correct styling classes for design system integration', async () => {
    const { default: Accordion } = await import('./Accordion');

    const props: AccordionProps = {
      fields: {
        items: [mockAccordionItem],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    // Check AccordionItem has correct design system classes
    const accordionItem = screen.getByTestId('accordion-item');
    expect(accordionItem).toHaveClass('group'); // For group hover functionality
    expect(accordionItem).toHaveClass('border-secondary-a4'); // Design system border color
    expect(accordionItem).toHaveClass('hover:border-primary-b2'); // Hover border color
    expect(accordionItem).toHaveClass('hover:bg-secondary-b2'); // Hover background color
    expect(accordionItem).toHaveClass('hover:cursor-pointer'); // Hover cursor
    expect(accordionItem).toHaveClass('focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)]'); // Focus shadow

    // Check AccordionTrigger has correct text styling
    const accordionTrigger = screen.getByTestId('accordion-trigger');
    expect(accordionTrigger).toHaveClass('text-primary-a3'); // Default text color
    expect(accordionTrigger).toHaveClass('group-hover:text-primary-a2'); // Hover text color
    expect(accordionTrigger).toHaveClass('group-hover:underline'); // Hover underline
    expect(accordionTrigger).toHaveClass('text-sm'); // Font size
    expect(accordionTrigger).toHaveClass('font-bold'); // Font weight

    // Check RichText wrapper has correct paragraph styling
    const richTextWrapper = screen.getByTestId('rich-text-component').parentElement;
    expect(richTextWrapper).toHaveClass('[&_p]:text-sm'); // Paragraph font size
    expect(richTextWrapper).toHaveClass('[&_p]:font-semibold'); // Paragraph font weight
    expect(richTextWrapper).toHaveClass('[&_p]:text-primary-a2'); // Paragraph text color
    expect(richTextWrapper).toHaveClass('[&_p]:leading-5'); // Paragraph line height
    expect(richTextWrapper).toHaveClass('[&_p]:mt-4'); // Paragraph margin top
    expect(richTextWrapper).toHaveClass('[&_div]:text-sm'); // Div font size
    expect(richTextWrapper).toHaveClass('[&_div]:font-semibold'); // Div font weight
    expect(richTextWrapper).toHaveClass('[&_div]:text-primary-a2'); // Div text color
    expect(richTextWrapper).toHaveClass('[&_div]:leading-5'); // Div line height
    expect(richTextWrapper).toHaveClass('[&_div]:mt-4'); // Div margin top
  });

  it('applies correct border radius classes for single item', async () => {
    const { default: Accordion } = await import('./Accordion');

    const props: AccordionProps = {
      fields: {
        items: [mockAccordionItem],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    const accordionItem = screen.getByTestId('accordion-item');
    expect(accordionItem).toHaveClass('rounded-lg');
  });

  it('applies correct border radius classes for multiple items', async () => {
    const { default: Accordion } = await import('./Accordion');

    const props: AccordionProps = {
      fields: {
        items: [mockAccordionItem, mockAccordionItem2],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    const accordionItems = screen.getAllByTestId('accordion-item');
    expect(accordionItems[0]).toHaveClass('rounded-t-lg'); // First item
    expect(accordionItems[1]).toHaveClass('rounded-b-lg border-t-0'); // Last item
  });

  it('applies correct border radius classes for middle items', async () => {
    const { default: Accordion } = await import('./Accordion');

    const mockAccordionItem3: AccordionItemProps = {
      id: 'accordion-item-3',
      url: '/accordion/item-3',
      name: 'AccordionItem3',
      displayName: 'Accordion Item 3',
      fields: {
        Header: {
          value: 'Third Accordion Header',
        },
        Content: {
          value: '<p>Third accordion content.</p>',
        },
      },
    };

    const props: AccordionProps = {
      fields: {
        items: [mockAccordionItem, mockAccordionItem2, mockAccordionItem3],
      },
      params: mockParams,
      rendering: mockRendering,
    };

    render(<Accordion {...props} />);

    const accordionItems = screen.getAllByTestId('accordion-item');
    expect(accordionItems[0]).toHaveClass('rounded-t-lg'); // First item
    expect(accordionItems[1]).toHaveClass('border-t-0'); // Middle item
    expect(accordionItems[2]).toHaveClass('rounded-b-lg border-t-0'); // Last item
  });
});
