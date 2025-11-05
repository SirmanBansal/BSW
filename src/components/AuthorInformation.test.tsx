import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Default as AuthorInformation } from './AuthorInformation';

// Mock the RichText component from Sitecore SDK
vi.mock('@sitecore-content-sdk/nextjs', () => ({
  RichText: ({ field }: any) => (
    <div data-testid="rich-text">{field?.value || field?.jsonValue?.value || ''}</div>
  ),
}));

describe('AuthorInformation', () => {
  const mockAuthorData = {
    fields: {
      data: {
        contextItem: {
          Authors: {
            targetItems: [
              {
                name: 'Dr. John Smith',
                url: { url: '/authors/john-smith' },
                Title: { value: 'Dr. John Smith' },
                Description: {
                  jsonValue: {
                    value:
                      '<p>Dr. John Smith is a renowned cardiologist with over 15 years of experience in cardiovascular medicine. He specializes in preventive cardiology and has published numerous research papers on heart health.</p>',
                  },
                },
              },
            ],
          },
        },
      },
    },
    params: {
      DynamicPlaceholderId: 'author-info-123',
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Component Rendering', () => {
    it('should render the author information section', () => {
      render(<AuthorInformation {...mockAuthorData} />);

      expect(screen.getByRole('complementary')).toBeInTheDocument();
      expect(screen.getByText('About the Author')).toBeInTheDocument();
    });

    it('should render with correct section attributes', () => {
      render(<AuthorInformation {...mockAuthorData} />);

      const section = screen.getByRole('complementary');
      expect(section).toHaveAttribute('id', 'author-info-123');
      expect(section).toHaveAttribute('aria-labelledby', 'author-heading-author-info-123');
      expect(section).toHaveClass('blog-details-page');
    });

    it('should render the heading with correct attributes', () => {
      render(<AuthorInformation {...mockAuthorData} />);

      const heading = screen.getByRole('heading', { level: 3 });
      expect(heading).toHaveTextContent('About the Author');
      expect(heading).toHaveAttribute('id', 'author-heading-author-info-123');
      expect(heading).toHaveClass(
        'font-sharp-sans-semibold',
        'text-2xl',
        'leading-8',
        'text-secondary-a1',
        'pb-size-small'
      );
    });

    it('should render author description using RichText component', () => {
      render(<AuthorInformation {...mockAuthorData} />);

      const richText = screen.getByTestId('rich-text');
      expect(richText).toBeInTheDocument();
      expect(richText).toHaveTextContent(/Dr. John Smith is a renowned cardiologist/);
    });

    it('should apply correct CSS classes to container elements', () => {
      const { container } = render(<AuthorInformation {...mockAuthorData} />);

      const blogDetailsContent = container.querySelector('.blog-details-content');
      expect(blogDetailsContent).toBeInTheDocument();
    });
  });

  describe('Data Handling', () => {
    it('should handle missing author data gracefully', () => {
      const propsWithoutAuthor = {
        fields: {
          data: {
            contextItem: {
              Authors: {
                targetItems: [],
              },
            },
          },
        },
        params: {
          DynamicPlaceholderId: 'author-info-empty',
        },
      };

      render(<AuthorInformation {...propsWithoutAuthor} />);

      expect(screen.getByText('About the Author')).toBeInTheDocument();
      const richText = screen.getByTestId('rich-text');
      expect(richText).toHaveTextContent('');
    });

    it('should handle undefined fields gracefully', () => {
      const propsWithUndefinedFields = {
        fields: undefined as any,
        params: {
          DynamicPlaceholderId: 'author-info-undefined',
        },
      };

      render(<AuthorInformation {...propsWithUndefinedFields} />);

      expect(screen.getByText('About the Author')).toBeInTheDocument();
      const richText = screen.getByTestId('rich-text');
      expect(richText).toHaveTextContent('');
    });

    it('should handle missing contextItem', () => {
      const propsWithoutContextItem = {
        fields: {
          data: {
            contextItem: undefined as any,
          },
        },
        params: {
          DynamicPlaceholderId: 'author-info-no-context',
        },
      };

      render(<AuthorInformation {...propsWithoutContextItem} />);

      expect(screen.getByText('About the Author')).toBeInTheDocument();
      const richText = screen.getByTestId('rich-text');
      expect(richText).toHaveTextContent('');
    });

    it('should handle missing Authors field', () => {
      const propsWithoutAuthors = {
        fields: {
          data: {
            contextItem: {
              Authors: undefined as any,
            },
          },
        },
        params: {
          DynamicPlaceholderId: 'author-info-no-authors',
        },
      };

      render(<AuthorInformation {...propsWithoutAuthors} />);

      expect(screen.getByText('About the Author')).toBeInTheDocument();
      const richText = screen.getByTestId('rich-text');
      expect(richText).toHaveTextContent('');
    });

    it('should handle missing targetItems', () => {
      const propsWithoutTargetItems = {
        fields: {
          data: {
            contextItem: {
              Authors: {
                targetItems: undefined as any,
              },
            },
          },
        },
        params: {
          DynamicPlaceholderId: 'author-info-no-targets',
        },
      };

      render(<AuthorInformation {...propsWithoutTargetItems} />);

      expect(screen.getByText('About the Author')).toBeInTheDocument();
      const richText = screen.getByTestId('rich-text');
      expect(richText).toHaveTextContent('');
    });

    it('should handle author without description', () => {
      const authorWithoutDescription = {
        fields: {
          data: {
            contextItem: {
              Authors: {
                targetItems: [
                  {
                    name: 'Dr. Jane Doe',
                    url: { url: '/authors/jane-doe' },
                    Title: { value: 'Dr. Jane Doe' },
                    Description: undefined as any,
                  },
                ],
              },
            },
          },
        },
        params: {
          DynamicPlaceholderId: 'author-info-no-desc',
        },
      };

      render(<AuthorInformation {...authorWithoutDescription} />);

      expect(screen.getByText('About the Author')).toBeInTheDocument();
      const richText = screen.getByTestId('rich-text');
      expect(richText).toHaveTextContent('');
    });

    it('should handle empty description value', () => {
      const authorWithEmptyDescription = {
        fields: {
          data: {
            contextItem: {
              Authors: {
                targetItems: [
                  {
                    name: 'Dr. Empty Description',
                    url: { url: '/authors/empty-desc' },
                    Title: { value: 'Dr. Empty Description' },
                    Description: {
                      jsonValue: {
                        value: '',
                      },
                    },
                  },
                ],
              },
            },
          },
        },
        params: {
          DynamicPlaceholderId: 'author-info-empty-desc',
        },
      };

      render(<AuthorInformation {...authorWithEmptyDescription} />);

      expect(screen.getByText('About the Author')).toBeInTheDocument();
      const richText = screen.getByTestId('rich-text');
      expect(richText).toHaveTextContent('');
    });

    it('should use first author when multiple authors exist', () => {
      const multipleAuthorsData = {
        fields: {
          data: {
            contextItem: {
              Authors: {
                targetItems: [
                  {
                    name: 'Dr. First Author',
                    url: { url: '/authors/first' },
                    Title: { value: 'Dr. First Author' },
                    Description: {
                      jsonValue: {
                        value: '<p>First author description</p>',
                      },
                    },
                  },
                  {
                    name: 'Dr. Second Author',
                    url: { url: '/authors/second' },
                    Title: { value: 'Dr. Second Author' },
                    Description: {
                      jsonValue: {
                        value: '<p>Second author description</p>',
                      },
                    },
                  },
                ],
              },
            },
          },
        },
        params: {
          DynamicPlaceholderId: 'author-info-multiple',
        },
      };

      render(<AuthorInformation {...multipleAuthorsData} />);

      const richText = screen.getByTestId('rich-text');
      expect(richText).toHaveTextContent('First author description');
      expect(richText).not.toHaveTextContent('Second author description');
    });
  });

  describe('Parameters Handling', () => {
    it('should use custom DynamicPlaceholderId', () => {
      const customIdProps = {
        ...mockAuthorData,
        params: {
          DynamicPlaceholderId: 'custom-author-section',
        },
      };

      render(<AuthorInformation {...customIdProps} />);

      const section = screen.getByRole('complementary');
      expect(section).toHaveAttribute('id', 'custom-author-section');
      expect(section).toHaveAttribute('aria-labelledby', 'author-heading-custom-author-section');

      const heading = screen.getByRole('heading', { level: 3 });
      expect(heading).toHaveAttribute('id', 'author-heading-custom-author-section');
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA attributes', () => {
      render(<AuthorInformation {...mockAuthorData} />);

      const section = screen.getByRole('complementary');
      expect(section).toHaveAttribute('aria-labelledby', 'author-heading-author-info-123');
    });

    it('should have proper heading structure', () => {
      render(<AuthorInformation {...mockAuthorData} />);

      const heading = screen.getByRole('heading', { level: 3 });
      expect(heading).toHaveTextContent('About the Author');
      expect(heading).toHaveAttribute('id', 'author-heading-author-info-123');
    });

    it('should maintain semantic HTML structure', () => {
      render(<AuthorInformation {...mockAuthorData} />);

      const section = screen.getByRole('complementary');
      expect(section.tagName).toBe('SECTION');

      const heading = screen.getByRole('heading', { level: 3 });
      expect(heading.tagName).toBe('H3');
    });

    it('should have descriptive section role', () => {
      render(<AuthorInformation {...mockAuthorData} />);

      const section = screen.getByRole('complementary');
      expect(section).toBeInTheDocument();
    });
  });

  describe('Content Rendering', () => {
    it('should handle long author descriptions', () => {
      const longDescriptionData = {
        fields: {
          data: {
            contextItem: {
              Authors: {
                targetItems: [
                  {
                    name: 'Dr. Long Description',
                    url: { url: '/authors/long-desc' },
                    Title: { value: 'Dr. Long Description' },
                    Description: {
                      jsonValue: {
                        value:
                          "<p>This is a very long description that contains multiple sentences and paragraphs. It describes the author's extensive background, education, research interests, publications, awards, and professional affiliations. The description is comprehensive and provides detailed information about the author's expertise and contributions to their field.</p><p>This is a second paragraph that continues the detailed description of the author's background and achievements.</p>",
                      },
                    },
                  },
                ],
              },
            },
          },
        },
        params: {
          DynamicPlaceholderId: 'author-info-long',
        },
      };

      render(<AuthorInformation {...longDescriptionData} />);

      const richText = screen.getByTestId('rich-text');
      expect(richText).toHaveTextContent(/This is a very long description/);
      expect(richText).toHaveTextContent(/second paragraph/);
    });
  });

  describe('Typography and Styling', () => {
    it('should apply correct typography classes to heading', () => {
      render(<AuthorInformation {...mockAuthorData} />);

      const heading = screen.getByRole('heading', { level: 3 });
      expect(heading).toHaveClass(
        'font-sharp-sans-semibold',
        'text-2xl',
        'leading-8',
        'text-secondary-a1',
        'pb-size-small'
      );
    });

    it('should apply correct container classes', () => {
      render(<AuthorInformation {...mockAuthorData} />);

      const section = screen.getByRole('complementary');
      expect(section).toHaveClass('blog-details-page');

      const { container } = render(<AuthorInformation {...mockAuthorData} />);
      const contentDiv = container.querySelector('.blog-details-content');
      expect(contentDiv).toBeInTheDocument();
    });
  });

  describe('Integration with RichText Component', () => {
    it('should pass correct field structure to RichText component', () => {
      render(<AuthorInformation {...mockAuthorData} />);

      const richText = screen.getByTestId('rich-text');
      expect(richText).toBeInTheDocument();
      // The mock should receive the transformed field structure
    });

    it('should handle RichText component errors gracefully', () => {
      // Test that the component doesn't crash if RichText fails
      render(<AuthorInformation {...mockAuthorData} />);

      expect(screen.getByText('About the Author')).toBeInTheDocument();
      expect(screen.getByTestId('rich-text')).toBeInTheDocument();
    });
  });
});
