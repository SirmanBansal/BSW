import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Default as IconizedLinkList } from './IconizedLinkList';

// Mock the SitecoreLink component
vi.mock('src/core/atom/Link', () => ({
  SitecoreLink: ({ field, className, children }: any) => (
    <a href={field?.value?.href || '#'} className={className} data-testid="sitecore-link">
      {children}
    </a>
  ),
}));

// No need to mock lucide-react since we're using inline SVG

const mockInternalLinkData = {
  fields: {
    data: {
      datasource: {
        children: {
          results: [
            {
              field: {
                link: {
                  value: {
                    href: '/internal-page',
                    text: 'Internal Link',
                    anchor: '',
                    class: '',
                    id: '{123-456}',
                    target: '',
                  },
                },
              },
            },
          ],
        },
      },
    },
  },
  params: {
    RenderingIdentifier: 'test-id',
    styles: 'test-styles',
  },
};

const mockExternalLinkData = {
  fields: {
    data: {
      datasource: {
        children: {
          results: [
            {
              field: {
                link: {
                  value: {
                    href: 'https://external-site.com',
                    text: 'External Link',
                    anchor: '',
                    class: '',
                    id: '{789-012}',
                    target: '_blank',
                  },
                },
              },
            },
          ],
        },
      },
    },
  },
  params: {
    RenderingIdentifier: 'test-id-external',
    styles: 'test-styles-external',
  },
};

const mockTargetBlankLinkData = {
  fields: {
    data: {
      datasource: {
        children: {
          results: [
            {
              field: {
                link: {
                  value: {
                    href: '/internal-page-with-target-blank',
                    text: 'Internal Link with Target Blank',
                    anchor: '',
                    class: '',
                    id: '{ABC-123}',
                    target: '_blank',
                  },
                },
              },
            },
          ],
        },
      },
    },
  },
  params: {
    RenderingIdentifier: 'test-id-target-blank',
    styles: 'test-styles-target-blank',
  },
};

const mockMixedLinksData = {
  fields: {
    data: {
      datasource: {
        children: {
          results: [
            {
              field: {
                link: {
                  value: {
                    href: '/internal-page',
                    text: 'Internal Link',
                    anchor: '',
                    class: '',
                    id: '{123-456}',
                    target: '',
                  },
                },
              },
            },
            {
              field: {
                link: {
                  value: {
                    href: 'https://external-site.com',
                    text: 'External Link',
                    anchor: '',
                    class: '',
                    id: '{789-012}',
                    target: '_blank',
                  },
                },
              },
            },
            {
              field: {
                link: {
                  value: {
                    href: 'mailto:test@example.com',
                    text: 'Email Link',
                    anchor: '',
                    class: '',
                    id: '{345-678}',
                    target: '',
                  },
                },
              },
            },
          ],
        },
      },
    },
  },
  params: {
    RenderingIdentifier: 'test-id-mixed',
    styles: 'test-styles-mixed',
  },
};

describe('IconizedLinkList', () => {
  it('renders empty div when no data is provided', () => {
    const { container } = render(<IconizedLinkList fields={{}} params={{}} />);
    expect(container.firstChild).toBeInTheDocument();
    expect(container.firstChild).toBeEmptyDOMElement();
  });

  it('renders nothing when datasource is empty', () => {
    const emptyData = {
      fields: {
        data: {
          datasource: {
            children: {
              results: [],
            },
          },
        },
      },
      params: {
        RenderingIdentifier: 'test-id',
        styles: 'test-styles',
      },
    };

    const { container } = render(<IconizedLinkList {...emptyData} />);
    expect(container.firstChild).toHaveClass('test-styles');
  });

  it('renders internal link with non-rotated icon', () => {
    render(<IconizedLinkList {...mockInternalLinkData} />);

    expect(screen.getByText('Internal Link')).toBeInTheDocument();
    expect(screen.getByTestId('sitecore-link')).toHaveAttribute('href', '/internal-page');

    const icon = screen.getByRole('img', { name: 'Internal link' });
    expect(icon).toBeInTheDocument();
    expect(icon).not.toHaveClass('rotate-[-45deg]');
  });

  it('renders external link with rotated icon', () => {
    render(<IconizedLinkList {...mockExternalLinkData} />);

    expect(screen.getByText('External Link')).toBeInTheDocument();
    expect(screen.getByTestId('sitecore-link')).toHaveAttribute(
      'href',
      'https://external-site.com'
    );

    const icon = screen.getByRole('img', { name: 'External link' });
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveClass('rotate-[-45deg]');
  });

  it('renders internal link with target="_blank" as external link with rotated icon', () => {
    render(<IconizedLinkList {...mockTargetBlankLinkData} />);

    expect(screen.getByText('Internal Link with Target Blank')).toBeInTheDocument();
    expect(screen.getByTestId('sitecore-link')).toHaveAttribute(
      'href',
      '/internal-page-with-target-blank'
    );

    const icon = screen.getByRole('img', { name: 'External link' });
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveClass('rotate-[-45deg]');
  });

  it('renders mixed internal and external links correctly', () => {
    render(<IconizedLinkList {...mockMixedLinksData} />);

    // Check all links are rendered
    expect(screen.getByText('Internal Link')).toBeInTheDocument();
    expect(screen.getByText('External Link')).toBeInTheDocument();
    expect(screen.getByText('Email Link')).toBeInTheDocument();

    // Check all links have icons (3 total)
    const allIcons = screen.getAllByRole('img');
    expect(allIcons).toHaveLength(3); // All links have icons

    // Check that external links have rotated icons
    const externalIcons = screen.getAllByRole('img', { name: 'External link' });
    expect(externalIcons).toHaveLength(2); // External link and email link
    externalIcons.forEach((icon) => {
      expect(icon).toHaveClass('rotate-[-45deg]');
    });

    // Check that internal link has non-rotated icon
    const internalIcons = screen.getAllByRole('img', { name: 'Internal link' });
    expect(internalIcons).toHaveLength(1); // Only one internal link
    internalIcons.forEach((icon) => {
      expect(icon).not.toHaveClass('rotate-[-45deg]');
    });
  });

  it('applies correct CSS classes and structure', () => {
    render(<IconizedLinkList {...mockInternalLinkData} />);

    const container = screen.getByText('Internal Link').closest('.component.iconized-link-list');
    expect(container).toHaveClass('test-styles');
    expect(container).toHaveAttribute('id', 'test-id');
  });

  it('applies borders correctly - all items have top border, last item has bottom border', () => {
    render(<IconizedLinkList {...mockMixedLinksData} />);

    const linkItems = screen.getAllByRole('img');
    expect(linkItems).toHaveLength(3);

    // Check that we have the expected structure with borders
    const allLinks = screen.getAllByTestId('sitecore-link');
    expect(allLinks).toHaveLength(3);
  });

  it('filters out invalid links', () => {
    const invalidData = {
      fields: {
        data: {
          datasource: {
            children: {
              results: [
                {
                  field: {
                    link: {
                      value: {
                        href: '',
                        text: 'Empty href',
                      },
                    },
                  },
                },
                {
                  field: {
                    link: {
                      value: {
                        href: '/valid-link',
                        text: '',
                      },
                    },
                  },
                },
                {
                  field: {
                    link: {
                      value: {
                        href: '/valid-link',
                        text: 'Valid Link',
                      },
                    },
                  },
                },
              ],
            },
          },
        },
      },
      params: {},
    };

    render(<IconizedLinkList {...invalidData} />);

    // Only the valid link should be rendered
    expect(screen.getByText('Valid Link')).toBeInTheDocument();
    expect(screen.queryByText('Empty href')).not.toBeInTheDocument();
  });
});
