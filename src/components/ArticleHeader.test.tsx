import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Default as ArticleHeader } from './ArticleHeader';

// Mock Next.js Link component
vi.mock('next/link', () => ({
  default: ({ children, href, className, ...props }: any) => (
    <a href={href} className={className} {...props}>
      {children}
    </a>
  ),
}));

// Mock SitecoreImage component
vi.mock('src/core/atom/Images', () => ({
  SitecoreImage: ({ field, className }: any) => (
    <img
      src={field?.value?.src || field?.jsonValue?.value?.src}
      alt={field?.value?.alt || field?.jsonValue?.value?.alt || ''}
      className={className}
      data-testid="sitecore-image"
    />
  ),
}));

// Mock window.open
const mockWindowOpen = vi.fn();
Object.defineProperty(window, 'open', {
  writable: true,
  value: mockWindowOpen,
});

interface ArticleHeaderProps {
  fields?: {
    data?: {
      SocialShareFields?: {
        children?: {
          results?: Array<{
            title?: { jsonValue?: { value?: string } };
            socialIcon?: { jsonValue?: { value?: { src?: string; alt?: string } } };
            sharelink?: { jsonValue?: { value?: { href?: string } } };
          }>;
        };
      };
      ArticleHeaderDetails?: {
        title?: { jsonValue?: { value?: string } };
        Topic?: {
          name?: string;
          pageTitle?: { value?: string };
        };
        Authors?: {
          targetItems?: Array<{
            name?: string;
            Title?: { jsonValue?: { value?: string } };
            url?: { url?: string };
            ProviderProfileLink?: { jsonValue?: { value?: { href?: string } } };
          }>;
        };
        publishDate?: { jsonValue?: { value?: string } };
        headerImage?: {
          jsonValue?: { value?: { src?: string; height?: string; width?: string; alt?: string } };
        };
      };
    };
  };
}

describe('ArticleHeader', () => {
  const mockCompleteData: ArticleHeaderProps = {
    fields: {
      data: {
        ArticleHeaderDetails: {
          title: {
            jsonValue: {
              value: "5 ways you're making your allergies worse",
            },
          },
          Topic: {
            name: 'allergies',
            pageTitle: {
              value: 'Allergies & ENT',
            },
          },
          Authors: {
            targetItems: [
              {
                name: 'Christopher Grant- MD',
                Title: {
                  jsonValue: {
                    value: 'Christopher Grant, MD',
                  },
                },
                url: {
                  url: 'https://example.com/authors/christopher-grant-md',
                },
              },
            ],
          },
          publishDate: {
            jsonValue: {
              value: '2018-09-10T18:30:00Z',
            },
          },
          headerImage: {
            jsonValue: {
              value: {
                src: 'https://example.com/image.jpg',
                height: '732',
                width: '1100',
                alt: 'Article header image',
              },
            },
          },
        },
        SocialShareFields: {
          children: {
            results: [
              {
                title: { jsonValue: { value: 'Facebook' } },
                socialIcon: {
                  jsonValue: {
                    value: {
                      src: 'https://example.com/facebook-icon.svg',
                      alt: 'Facebook',
                    },
                  },
                },
                sharelink: {
                  jsonValue: {
                    value: {
                      href: 'https://facebook.com/share',
                    },
                  },
                },
              },
              {
                title: { jsonValue: { value: 'X' } },
                socialIcon: {
                  jsonValue: {
                    value: {
                      src: 'https://example.com/x-icon.svg',
                      alt: 'X',
                    },
                  },
                },
                sharelink: {
                  jsonValue: {
                    value: {
                      href: 'https://x.com/share',
                    },
                  },
                },
              },
              {
                title: { jsonValue: { value: 'Pinterest' } },
                socialIcon: {
                  jsonValue: {
                    value: {
                      src: 'https://example.com/pinterest-icon.svg',
                      alt: 'Pinterest',
                    },
                  },
                },
                sharelink: {
                  jsonValue: {
                    value: {
                      href: 'https://pinterest.com/share',
                    },
                  },
                },
              },
              {
                title: { jsonValue: { value: 'Share' } },
                socialIcon: {
                  jsonValue: {
                    value: {
                      src: 'https://example.com/share-icon.svg',
                      alt: 'Share',
                    },
                  },
                },
                sharelink: {
                  jsonValue: {
                    value: {
                      href: 'https://example.com/share',
                    },
                  },
                },
              },
            ],
          },
        },
      },
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockWindowOpen.mockClear();
  });

  describe('UI Component Structure Tests', () => {
    it('Test 1: Should render main container with correct CSS classes and structure', () => {
      const { container } = render(<ArticleHeader {...mockCompleteData} />);

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass(
        'flex',
        'flex-col',
        'items-start',
        'justify-center',
        'gap-6',
        'pb-8'
      );
    });

    it('Test 2: Should render article title with correct typography classes', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const title = screen.getByRole('heading', { level: 1 });
      expect(title).toBeInTheDocument();
      expect(title).toHaveClass('text-primary-a2', 'font-sharp-sans-bold', 'text-3xl');
      expect(title).toHaveTextContent("5 ways you're making your allergies worse");
    });

    it('Test 3: Should render metadata container with proper flex layout', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const metadataContainer = screen.getByText('Allergies & ENT').closest('div');
      expect(metadataContainer).toHaveClass(
        'flex',
        'flex-wrap',
        'items-center',
        'gap-1',
        'text-secondary-a2',
        'font-sharp-sans',
        'text-sm'
      );
    });

    it('Test 4: Should render social media buttons container with correct spacing', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const socialContainer = screen.getByRole('button', { name: /facebook/i }).closest('div');
      expect(socialContainer).toHaveClass('flex', 'items-center', 'gap-5');
    });

    it('Test 5: Should render header image with correct aspect ratio classes', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const image = screen.getByTestId('sitecore-image');
      expect(image).toBeInTheDocument();
      expect(image).toHaveClass('object-cover', 'w-full', 'h-full', 'aspect-[16/10]');
    });
  });

  describe('Content Display Tests', () => {
    it('Test 6: Should display article title correctly when provided', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
        "5 ways you're making your allergies worse"
      );
    });

    it('Test 7: Should display empty title when title data is missing', () => {
      const dataWithoutTitle: ArticleHeaderProps = {
        fields: {
          data: {
            ArticleHeaderDetails: {},
          },
        },
      };

      render(<ArticleHeader {...dataWithoutTitle} />);

      const title = screen.getByRole('heading', { level: 1 });
      expect(title).toHaveTextContent('');
    });

    it('Test 8: Should display category as clickable link when topic name is available', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const categoryLink = screen.getByRole('link', { name: /allergies & ent/i });
      expect(categoryLink).toBeInTheDocument();
      expect(categoryLink).toHaveAttribute('href', '/topics/allergies');
      expect(categoryLink).toHaveClass(
        'text-primary-a2',
        'hover:text-primary-a3-hover',
        'cursor-pointer',
        'transition-colors',
        'duration-200'
      );
    });

    it('Test 9: Should display category as plain text when topic name is missing', () => {
      const dataWithoutTopicName: ArticleHeaderProps = {
        fields: {
          data: {
            ArticleHeaderDetails: {
              title: { jsonValue: { value: 'Test Article' } },
              Topic: {
                pageTitle: { value: 'Test Category' },
                // name is missing
              },
            },
          },
        },
      };

      render(<ArticleHeader {...dataWithoutTopicName} />);

      expect(screen.getByText('Test Category')).toBeInTheDocument();
      expect(screen.queryByRole('link', { name: /test category/i })).not.toBeInTheDocument();
    });

    it('Test 10: Should display author as clickable link when author URL is available', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const authorLink = screen.getByRole('link', { name: /christopher grant, md/i });
      expect(authorLink).toBeInTheDocument();
      expect(authorLink).toHaveAttribute(
        'href',
        'https://example.com/authors/christopher-grant-md'
      );
      expect(authorLink).toHaveClass(
        'hover:text-primary-a3-hover',
        'cursor-pointer',
        'transition-colors',
        'duration-200'
      );
    });

    it('Test 11: Should display author as plain text when author URL is missing', () => {
      const dataWithoutAuthorUrl: ArticleHeaderProps = {
        fields: {
          data: {
            ArticleHeaderDetails: {
              title: { jsonValue: { value: 'Test Article' } },
              Authors: {
                targetItems: [
                  {
                    Title: { jsonValue: { value: 'Test Author' } },
                    // url is missing
                  },
                ],
              },
            },
          },
        },
      };

      render(<ArticleHeader {...dataWithoutAuthorUrl} />);

      expect(screen.getByText(/by test author/i)).toBeInTheDocument();
      expect(screen.queryByRole('link', { name: /test author/i })).not.toBeInTheDocument();
    });

    it('Test 13: Should display fallback date when publish date is missing', () => {
      const dataWithoutDate: ArticleHeaderProps = {
        fields: {
          data: {
            ArticleHeaderDetails: {
              title: { jsonValue: { value: 'Test Article' } },
              // publishDate is missing
            },
          },
        },
      };

      render(<ArticleHeader {...dataWithoutDate} />);

      expect(screen.getByText('March 15, 2024')).toBeInTheDocument();
    });
  });

  describe('Social Media Button Tests', () => {
    it('Test 14: Should render all four social media buttons with correct titles', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      expect(screen.getByRole('button', { name: /facebook/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /x/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /pinterest/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /share/i })).toBeInTheDocument();
    });

    it('Test 15: Should apply correct hover classes to social media buttons', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const buttons = screen.getAllByRole('button');
      buttons.forEach((button) => {
        expect(button).toHaveClass('hover:opacity-80', 'transition-opacity');
      });
    });

    it('Test 16: Should render SVG icons with correct dimensions for social media buttons', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const facebookButton = screen.getByRole('button', { name: /facebook/i });
      const svg = facebookButton.querySelector('svg');
      expect(svg).toHaveClass('w-6', 'h-6');
    });

    it('Test 17: Should handle Facebook share button click correctly', async () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const facebookButton = screen.getByRole('button', { name: /facebook/i });
      fireEvent.click(facebookButton);

      await waitFor(() => {
        expect(mockWindowOpen).toHaveBeenCalledWith('https://facebook.com/share', '_blank');
      });
    });

    it('Test 18: Should handle X share button click correctly', async () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const xButton = screen.getByRole('button', { name: /x/i });
      fireEvent.click(xButton);

      await waitFor(() => {
        expect(mockWindowOpen).toHaveBeenCalledWith('https://x.com/share', '_blank');
      });
    });

    it('Test 19: Should handle Pinterest share button click correctly', async () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const pinterestButton = screen.getByRole('button', { name: /pinterest/i });
      fireEvent.click(pinterestButton);

      await waitFor(() => {
        expect(mockWindowOpen).toHaveBeenCalledWith('https://pinterest.com/share', '_blank');
      });
    });

    it('Test 20: Should handle Share button click correctly', async () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const shareButton = screen.getByRole('button', { name: /share/i });
      fireEvent.click(shareButton);

      await waitFor(() => {
        expect(mockWindowOpen).toHaveBeenCalledWith('https://example.com/share', '_blank');
      });
    });

    it('Test 21: Should not open link when social share data is missing', async () => {
      const dataWithoutSocial: ArticleHeaderProps = {
        fields: {
          data: {
            ArticleHeaderDetails: {
              title: { jsonValue: { value: 'Test Article' } },
            },
            // SocialShareFields is missing
          },
        },
      };

      render(<ArticleHeader {...dataWithoutSocial} />);

      const facebookButton = screen.getByRole('button', { name: /facebook/i });
      fireEvent.click(facebookButton);

      await waitFor(() => {
        expect(mockWindowOpen).not.toHaveBeenCalled();
      });
    });
  });

  describe('Image Display Tests', () => {
    it('Test 22: Should render header image when image data is available', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const image = screen.getByTestId('sitecore-image');
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', 'https://example.com/image.jpg');
    });

    it('Test 23: Should not render header image when image data is missing', () => {
      const dataWithoutImage: ArticleHeaderProps = {
        fields: {
          data: {
            ArticleHeaderDetails: {
              title: { jsonValue: { value: 'Test Article' } },
              // headerImage is missing
            },
          },
        },
      };

      render(<ArticleHeader {...dataWithoutImage} />);

      expect(screen.queryByTestId('sitecore-image')).not.toBeInTheDocument();
    });

    it('Test 24: Should render image container with correct width class', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const imageContainer = screen.getByTestId('sitecore-image').closest('div');
      expect(imageContainer).toHaveClass('w-full');
    });
  });

  describe('Separator Icon Tests', () => {
    it('Test 26: Should render separator icons with correct stroke properties', () => {
      const { container } = render(<ArticleHeader {...mockCompleteData} />);

      const separatorPaths = container.querySelectorAll('path[stroke="#959593"]');
      expect(separatorPaths.length).toBeGreaterThan(0);
    });
  });

  describe('Typography and Styling Tests', () => {
    it('Test 27: Should apply Sharp Sans font family to category text', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const categoryElement = screen.getByText('Allergies & ENT').closest('span');
      expect(categoryElement).toHaveClass('font-sharp-sans-bold', 'uppercase', 'tracking-wide');
    });

    it('Test 28: Should apply correct font weight to author text', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const authorElement = screen.getByText(/by christopher grant, md/i).closest('span');
      expect(authorElement).toHaveClass('font-sharp-sans-semibold');
    });

    it('Test 30: Should apply correct text colors to different elements', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const title = screen.getByRole('heading', { level: 1 });
      expect(title).toHaveClass('text-primary-a2');

      const categoryLink = screen.getByRole('link', { name: /allergies & ent/i });
      expect(categoryLink).toHaveClass('text-primary-a2');
    });
  });

  describe('Edge Cases and Error Handling Tests', () => {
    it('Test 31: Should handle completely empty fields gracefully', () => {
      render(<ArticleHeader fields={{}} />);

      const title = screen.getByRole('heading', { level: 1 });
      expect(title).toHaveTextContent('');

      // Should still render social media buttons
      expect(screen.getByRole('button', { name: /facebook/i })).toBeInTheDocument();
    });

    it('Test 32: Should handle undefined fields prop gracefully', () => {
      render(<ArticleHeader />);

      const title = screen.getByRole('heading', { level: 1 });
      expect(title).toHaveTextContent('');

      // Should still render the basic structure
      expect(screen.getByRole('button', { name: /facebook/i })).toBeInTheDocument();
    });

    it('Test 34: Should handle missing social share URLs gracefully', () => {
      const dataWithoutUrls: ArticleHeaderProps = {
        fields: {
          data: {
            ArticleHeaderDetails: {
              title: { jsonValue: { value: 'Test Article' } },
            },
            SocialShareFields: {
              children: {
                results: [
                  {
                    title: { jsonValue: { value: 'Facebook' } },
                    // sharelink is missing
                  },
                ],
              },
            },
          },
        },
      };

      render(<ArticleHeader {...dataWithoutUrls} />);

      const facebookButton = screen.getByRole('button', { name: /facebook/i });
      fireEvent.click(facebookButton);

      expect(mockWindowOpen).not.toHaveBeenCalled();
    });

    it('Test 35: Should handle partial author data gracefully', () => {
      const dataWithPartialAuthor: ArticleHeaderProps = {
        fields: {
          data: {
            ArticleHeaderDetails: {
              title: { jsonValue: { value: 'Test Article' } },
              Authors: {
                targetItems: [
                  {
                    name: 'Test Author',
                    // Title and url are missing
                  },
                ],
              },
            },
          },
        },
      };

      render(<ArticleHeader {...dataWithPartialAuthor} />);

      // Should render "by" text even with missing author title
      expect(screen.getByText(/by\s*$/)).toBeInTheDocument();
    });
  });

  describe('Responsive Layout Tests', () => {
    it('Test 36: Should apply flex-wrap to metadata container for responsive behavior', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const metadataContainer = screen.getByText('Allergies & ENT').closest('div');
      expect(metadataContainer).toHaveClass('flex-wrap');
    });

    it('Test 37: Should maintain proper gap spacing in different containers', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const metadataContainer = screen.getByText('Allergies & ENT').closest('div');
      expect(metadataContainer).toHaveClass('gap-1');

      const socialContainer = screen.getByRole('button', { name: /facebook/i }).closest('div');
      expect(socialContainer).toHaveClass('gap-5');
    });

    it('Test 38: Should apply correct padding to main container', () => {
      const { container } = render(<ArticleHeader {...mockCompleteData} />);

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass('pb-8');
    });
  });

  describe('Accessibility Tests', () => {
    it('Test 39: Should have proper heading hierarchy', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toBeInTheDocument();
    });

    it('Test 40: Should have proper button accessibility', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const buttons = screen.getAllByRole('button');
      buttons.forEach((button) => {
        expect(button).toHaveAttribute('title');
      });
    });

    it('Test 41: Should have proper link accessibility', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const categoryLink = screen.getByRole('link', { name: /allergies & ent/i });
      expect(categoryLink).toHaveAttribute('href');

      const authorLink = screen.getByRole('link', { name: /christopher grant, md/i });
      expect(authorLink).toHaveAttribute('href');
    });

    it('Test 42: Should have proper image alt attributes', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const image = screen.getByTestId('sitecore-image');
      expect(image).toHaveAttribute('alt');
    });
  });

  describe('Visual Hierarchy Tests', () => {
    it('Test 43: Should display title with largest text size', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const title = screen.getByRole('heading', { level: 1 });
      expect(title).toHaveClass('text-3xl');
    });

    it('Test 44: Should display metadata with smaller text size', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const metadataContainer = screen.getByText('Allergies & ENT').closest('div');
      expect(metadataContainer).toHaveClass('text-sm');
    });

    it('Test 45: Should maintain consistent icon sizing across social media buttons', () => {
      render(<ArticleHeader {...mockCompleteData} />);

      const buttons = screen.getAllByRole('button');
      buttons.forEach((button) => {
        const svg = button.querySelector('svg');
        expect(svg).toHaveClass('w-6', 'h-6');
      });
    });
  });
});
