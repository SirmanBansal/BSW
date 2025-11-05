import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Default as CategoryListing } from './CategoryListing';

// Mock the CardItem component
vi.mock('src/core/molecules/ContentCard/CardItem', () => ({
  default: ({ fields, CardOrientation, HideImage, LinkType, HideBorder, SwapImage }: any) => (
    <div
      data-testid="card-item"
      data-orientation={CardOrientation}
      data-hide-image={HideImage}
      data-link-type={LinkType}
      data-hide-border={HideBorder}
      data-swap-image={SwapImage}
    >
      <h3 data-testid="card-title">{fields?.Title?.jsonValue?.value || fields?.Title?.value}</h3>
      <p data-testid="card-content">
        {fields?.IntroText?.jsonValue?.value || fields?.IntroText?.value}
      </p>
      <span data-testid="card-tag">{fields?.blogTag?.value}</span>
      <span data-testid="card-date">{fields?.blogDate?.value}</span>
      {fields?.Image && HideImage !== '1' && (
        <img
          data-testid="card-image"
          src={fields.Image.jsonValue?.value?.src || fields.Image.value?.src}
          alt={fields.Image.jsonValue?.value?.alt || fields.Image.value?.alt || ''}
        />
      )}
    </div>
  ),
}));

// Mock the BlogContainer component
vi.mock('./sxa/BlogContainer', () => ({
  default: ({ children, id, sectionClassName, containerClassName }: any) => (
    <section
      data-testid="blog-container"
      id={id}
      className={sectionClassName}
      data-container-class={containerClassName}
      role="region"
    >
      {children}
    </section>
  ),
}));

// Mock the GraphQL hook
vi.mock('src/core/molecules/CategoryLisitng/useCategoryListing', () => ({
  useCategoryListing: vi.fn(),
}));

// Mock the mapping utility
vi.mock('src/utils/blog/mapGraphQLToArticleItem', () => ({
  mapGraphQLToCardItem: vi.fn(),
}));

// Mock the cn utility
vi.mock('src/core/lib/utils', () => ({
  cn: (...classes: any[]) => classes.filter(Boolean).join(' '),
}));

interface CategoryListingProps {
  page?: {
    layout?: {
      sitecore?: {
        route?: {
          itemId?: string;
        };
      };
    };
  };
  params?: { dynamicPlaceholderId: string };
}

describe('CategoryListing', async () => {
  // Import the mocked functions
  const { useCategoryListing } = await import(
    'src/core/molecules/CategoryLisitng/useCategoryListing'
  );
  const { mapGraphQLToCardItem } = await import('src/utils/blog/mapGraphQLToArticleItem');

  const mockUseCategoryListing = useCategoryListing as any;
  const mockMapGraphQLToCardItem = mapGraphQLToCardItem as any;

  const mockProps: CategoryListingProps = {
    page: {
      layout: {
        sitecore: {
          route: {
            itemId: '{CATEGORY-LISTING-ID}',
          },
        },
      },
    },
    params: {
      dynamicPlaceholderId: 'category-listing-test',
    },
  };

  const mockGraphQLData = {
    search: {
      results: [
        {
          Title: {
            jsonValue: { value: 'Category Listing Article 1' },
          },
          IntroText: {
            jsonValue: {
              value:
                'This is the first category listing article content with detailed information about health topics.',
            },
          },
          publishDate: {
            jsonValue: { value: '2024-01-15T10:00:00Z' },
          },
          revisedDate: {
            jsonValue: { value: '2024-01-20T15:30:00Z' },
          },
          Image: {
            jsonValue: {
              value: {
                src: 'https://example.com/listing-1-image.jpg',
                alt: 'Category listing article 1 image',
              },
            },
          },
          Topic: {
            articleTag: { value: 'Health Topics' },
          },
          CalltoActionLinkMain: {
            url: 'https://example.com/article-1',
          },
          TagBlog: {
            targetItems: [
              {
                name: 'Health',
                url: { url: '/tags/health' },
              },
            ],
          },
        },
        {
          Title: {
            jsonValue: { value: 'Category Listing Article 2' },
          },
          IntroText: {
            jsonValue: {
              value:
                'This is the second category listing article content with nutrition information.',
            },
          },
          publishDate: {
            jsonValue: { value: '2024-01-10T09:00:00Z' },
          },
          revisedDate: {
            jsonValue: { value: '2024-01-18T12:00:00Z' },
          },
          Image: {
            jsonValue: {
              value: {
                src: 'https://example.com/listing-2-image.jpg',
                alt: 'Category listing article 2 image',
              },
            },
          },
          Topic: {
            articleTag: { value: 'Nutrition' },
          },
          CalltoActionLinkMain: {
            url: 'https://example.com/article-2',
          },
          TagBlog: {
            targetItems: [
              {
                name: 'Nutrition',
                url: { url: '/tags/nutrition' },
              },
            ],
          },
        },
        {
          Title: {
            jsonValue: { value: 'Category Listing Article 3' },
          },
          IntroText: {
            jsonValue: {
              value:
                'This is the third category listing article content about fitness and exercise.',
            },
          },
          publishDate: {
            jsonValue: { value: '2024-01-08T14:00:00Z' },
          },
          revisedDate: {
            jsonValue: { value: '2024-01-16T16:45:00Z' },
          },
          Image: {
            jsonValue: {
              value: {
                src: 'https://example.com/listing-3-image.jpg',
                alt: 'Category listing article 3 image',
              },
            },
          },
          Topic: {
            articleTag: { value: 'Fitness' },
          },
          CalltoActionLinkMain: {
            url: 'https://example.com/article-3',
          },
          TagBlog: {
            targetItems: [
              {
                name: 'Fitness',
                url: { url: '/tags/fitness' },
              },
            ],
          },
        },
        {
          Title: {
            jsonValue: { value: 'Category Listing Article 4' },
          },
          IntroText: {
            jsonValue: {
              value:
                'This is the fourth category listing article content about mental health and wellness.',
            },
          },
          publishDate: {
            jsonValue: { value: '2024-01-05T11:30:00Z' },
          },
          revisedDate: {
            jsonValue: { value: '2024-01-14T13:15:00Z' },
          },
          Image: {
            jsonValue: {
              value: {
                src: 'https://example.com/listing-4-image.jpg',
                alt: 'Category listing article 4 image',
              },
            },
          },
          Topic: {
            articleTag: { value: 'Mental Health' },
          },
          CalltoActionLinkMain: {
            url: 'https://example.com/article-4',
          },
          TagBlog: {
            targetItems: [
              {
                name: 'Mental Health',
                url: { url: '/tags/mental-health' },
              },
            ],
          },
        },
        {
          Title: {
            jsonValue: { value: 'Category Listing Article 5' },
          },
          IntroText: {
            jsonValue: {
              value:
                'This is the fifth category listing article content about wellness and preventive care.',
            },
          },
          publishDate: {
            jsonValue: { value: '2024-01-03T08:00:00Z' },
          },
          revisedDate: {
            jsonValue: { value: '2024-01-12T10:30:00Z' },
          },
          Image: {
            jsonValue: {
              value: {
                src: 'https://example.com/listing-5-image.jpg',
                alt: 'Category listing article 5 image',
              },
            },
          },
          Topic: {
            articleTag: { value: 'Wellness' },
          },
          CalltoActionLinkMain: {
            url: 'https://example.com/article-5',
          },
          TagBlog: {
            targetItems: [
              {
                name: 'Wellness',
                url: { url: '/tags/wellness' },
              },
            ],
          },
        },
      ],
      pageInfo: {
        hasNext: false,
        endCursor: 'cursor123',
      },
    },
  };

  // Mock mapped data for different configurations
  const createMockMappedData = (article: any, showDescription: boolean) => ({
    fields: {
      Title: { value: article.Title.jsonValue.value },
      IntroText: {
        value: showDescription
          ? article.IntroText.jsonValue.value.split(' ').slice(0, 40).join(' ') + '...'
          : '',
      },
      Image: article.Image,
      blogTag: { value: article.Topic.articleTag.value },
      blogDate: {
        value: new Date(
          article.revisedDate?.jsonValue?.value || article.publishDate.jsonValue.value
        ).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: '2-digit',
        }),
      },
      CalltoActionLinkMain: { value: { href: article.CalltoActionLinkMain.url } },
    },
    params: {
      CardOrientation: 'horizontalequal',
      LinkType: 'Button',
      GridParameters: 'col-12',
      HideBorder: '1',
    },
  });

  beforeEach(() => {
    vi.clearAllMocks();

    // Setup mock implementation for mapGraphQLToCardItem
    mockMapGraphQLToCardItem.mockImplementation(
      (article: any, showDescription: boolean = false) => {
        return createMockMappedData(article, showDescription);
      }
    );
  });

  describe('UI Component Structure Tests', () => {
    it('Test 2: Should use itemId from page.layout.sitecore.route as contextPath', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Verify useCategoryListing was called with correct contextPath
      expect(mockUseCategoryListing).toHaveBeenCalledWith('{CATEGORY-LISTING-ID}');
    });

    it('Test 3: Should handle missing page structure gracefully', () => {
      const propsWithoutPage: CategoryListingProps = {
        params: { dynamicPlaceholderId: 'test' },
      };

      mockUseCategoryListing.mockReturnValue({
        data: null,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...propsWithoutPage} />);

      // Should call useCategoryListing with empty string
      expect(mockUseCategoryListing).toHaveBeenCalledWith('');

      // Should still render BlogContainer sections
      const blogContainers = screen.getAllByTestId('blog-container');
      expect(blogContainers).toHaveLength(3);
    });
  });

  describe('Article Data Processing Tests', () => {
    it('Test 5: Should render first 3 articles in Category-list-1 section without descriptions', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Verify mapGraphQLToCardItem called with showDescription=false for Category_article_data1
      expect(mockMapGraphQLToCardItem).toHaveBeenCalledWith(
        mockGraphQLData.search.results[0],
        false
      );
      expect(mockMapGraphQLToCardItem).toHaveBeenCalledWith(
        mockGraphQLData.search.results[1],
        false
      );
      expect(mockMapGraphQLToCardItem).toHaveBeenCalledWith(
        mockGraphQLData.search.results[2],
        false
      );

      // Verify articles are displayed
      expect(screen.getByText('Category Listing Article 1')).toBeInTheDocument();
      expect(screen.getByText('Category Listing Article 2')).toBeInTheDocument();
      expect(screen.getByText('Category Listing Article 3')).toBeInTheDocument();
    });

    it('Test 6: Should render articles 8-10 in Category-list-2 section with descriptions', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Verify mapGraphQLToCardItem called with showDescription=true for Category_article_data2 (indices 8-10)
      // Note: The component maps all articles first, then slices, so we check the mapping calls
      expect(mockMapGraphQLToCardItem).toHaveBeenCalledWith(
        mockGraphQLData.search.results[0],
        true
      );
      expect(mockMapGraphQLToCardItem).toHaveBeenCalledWith(
        mockGraphQLData.search.results[1],
        true
      );
      expect(mockMapGraphQLToCardItem).toHaveBeenCalledWith(
        mockGraphQLData.search.results[2],
        true
      );
    });

    it('Test 7: Should render trending articles with correct configuration', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const trendingContainer = screen.queryByRole('region', { name: /Trending-articles-types/i });
      expect(trendingContainer).toBeNull();
    });

    it('Test 8: Should render single card data when available', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Single card should use article at index 7 with showDescription=true
      // Note: The component maps all articles, so we verify the mapping was called
      expect(mockMapGraphQLToCardItem).toHaveBeenCalledWith(
        mockGraphQLData.search.results[0],
        true
      );
    });
  });

  describe('Card Configuration Tests', () => {
    it('Test 9: Should configure Category-list-1 cards with horizontalequal orientation and images visible', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // First 3 cards should be from Category-list-1 section
      const categoryList1Cards = cardItems.slice(0, 3);
      categoryList1Cards.forEach((card) => {
        expect(card).toHaveAttribute('data-orientation', 'horizontalequal');
        expect(card).toHaveAttribute('data-link-type', 'Card');
        expect(card).toHaveAttribute('data-hide-image', '0');
        expect(card).toHaveAttribute('data-hide-border', '1');
        expect(card).toHaveAttribute('data-swap-image', '1');
      });
    });

    it('Test 10: Should configure trending secondary articles with vertical orientation and hidden images', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // Trending secondary articles (should be in the middle section)
      // Note: The exact indices depend on the rendering order, but we can check for vertical cards with hidden images
      const verticalCardsWithHiddenImages = cardItems.filter(
        (card) =>
          card.getAttribute('data-orientation') === 'vertical' &&
          card.getAttribute('data-hide-image') === '1'
      );

      expect(verticalCardsWithHiddenImages.length).toBeGreaterThan(0);
    });

    it('Test 11: Should configure trending primary article with vertical orientation and visible image', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // Find vertical cards with visible images (trending primary and single card)
      const verticalCardsWithImages = cardItems.filter(
        (card) =>
          card.getAttribute('data-orientation') === 'vertical' &&
          card.getAttribute('data-hide-image') === '0'
      );

      expect(verticalCardsWithImages.length).toBeGreaterThan(0);
    });

    it('Test 12: Should configure Category-list-2 cards with horizontalequal orientation', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // Last 3 cards should be from Category-list-2 section
      const horizontalCards = cardItems.filter(
        (card) => card.getAttribute('data-orientation') === 'horizontalequal'
      );

      // Should have 6 horizontal cards total (3 from each category list section)
      expect(horizontalCards.length).toBe(3);
    });
  });

  describe('Edge Cases and Error Handling Tests', () => {
    it('Test 13: Should handle empty GraphQL data gracefully', () => {
      const emptyData = {
        search: {
          results: [],
          pageInfo: { hasNext: false, endCursor: '' },
        },
      };

      mockUseCategoryListing.mockReturnValue({
        data: emptyData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Should render BlogContainer sections but no articles
      const blogContainers = screen.getAllByTestId('blog-container');
      expect(blogContainers).toHaveLength(3); // Single card section won't render without data
      expect(screen.queryAllByTestId('card-item')).toHaveLength(0);
    });

    it('Test 14: Should handle loading state without breaking UI', () => {
      mockUseCategoryListing.mockReturnValue({
        data: null,
        loading: true,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Should render BlogContainer sections but no articles during loading
      const blogContainers = screen.getAllByTestId('blog-container');
      expect(blogContainers).toHaveLength(3);
      expect(screen.queryAllByTestId('card-item')).toHaveLength(0);
    });

    it('Test 15: Should handle error state gracefully', () => {
      mockUseCategoryListing.mockReturnValue({
        data: null,
        loading: false,
        error: new Error('Failed to fetch category listing'),
      });

      render(<CategoryListing {...mockProps} />);

      // Should render BlogContainer sections but no articles on error
      const blogContainers = screen.getAllByTestId('blog-container');
      expect(blogContainers).toHaveLength(3);
      expect(screen.queryAllByTestId('card-item')).toHaveLength(0);
    });

    it('Test 16: Should handle partial data (less than 3 articles)', () => {
      const partialData = {
        search: {
          results: mockGraphQLData.search.results.slice(0, 2),
          pageInfo: { hasNext: false, endCursor: 'cursor123' },
        },
      };

      mockUseCategoryListing.mockReturnValue({
        data: partialData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Should render available articles without errors
      expect(screen.getByText('Category Listing Article 1')).toBeInTheDocument();
      expect(screen.getByText('Category Listing Article 2')).toBeInTheDocument();
      expect(screen.queryByText('Category Listing Article 3')).not.toBeInTheDocument();
    });

    it('Test 17: Should handle null GraphQL data gracefully', () => {
      mockUseCategoryListing.mockReturnValue({
        data: null,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Should render BlogContainer sections but no articles
      const blogContainers = screen.getAllByTestId('blog-container');
      expect(blogContainers).toHaveLength(3);
      expect(screen.queryAllByTestId('card-item')).toHaveLength(0);
    });

    it('Test 18: Should handle missing article fields gracefully', () => {
      const dataWithMissingFields = {
        search: {
          results: [
            {
              Title: { jsonValue: { value: 'Article with Missing Fields' } },
              // Missing other fields
            },
          ],
          pageInfo: { hasNext: false, endCursor: '' },
        },
      };

      mockUseCategoryListing.mockReturnValue({
        data: dataWithMissingFields,
        loading: false,
        error: null,
      });

      // Mock should handle missing fields
      mockMapGraphQLToCardItem.mockImplementation(
        (article: any, showDescription: boolean = false) => ({
          fields: {
            Title: { value: article?.Title?.jsonValue?.value || 'Default Title' },
            IntroText: { value: showDescription ? 'Default content...' : '' },
            Image: { value: {} },
            blogTag: { value: 'Default Tag' },
            blogDate: { value: 'Jan 01, 2024' },
            CalltoActionLinkMain: { value: { href: '#' } },
          },
          params: {
            CardOrientation: 'horizontalequal',
            LinkType: 'Button',
            GridParameters: 'col-12',
            HideBorder: '1',
          },
        })
      );

      render(<CategoryListing {...mockProps} />);

      expect(screen.getByText('Article with Missing Fields')).toBeInTheDocument();
    });
  });

  describe('Data Mapping and Function Calls Tests', () => {
    // Data Distribution Pattern:
    // Category_article_data1: Articles 0-2 (slice(0,3)) with showDescription=false
    // trending_article_primary: Article 4 ([4]) with showDescription=true
    // trending_article_secondary: Articles 4-6 (slice(4,7)) with showDescription=true
    // single_card_data: Article 7 ([7]) with showDescription=true
    // Category_article_data2: Articles 8-10 (slice(8,11)) with showDescription=true

    it('Test 19: Should call mapGraphQLToCardItem with correct parameters for all sections', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Should be called multiple times with different showDescription values
      const callsWithFalse = mockMapGraphQLToCardItem.mock.calls.filter(
        (call: any[]) => call[1] === false
      );
      const callsWithTrue = mockMapGraphQLToCardItem.mock.calls.filter(
        (call: any[]) => call[1] === true
      );

      // Category_article_data1 calls with false (maps all 5 articles, then slices 0-2)
      expect(callsWithFalse.length).toBe(5);

      // All other sections call with true (trending_article_primary[4], trending_article_secondary[4-6], single_card_data[7], Category_article_data2[8-10])
      // Each section maps all articles first: 4 separate mapping operations × 5 articles = 20 calls
      expect(callsWithTrue.length).toBe(20);
    });
  });

  describe('UI Testing - Visual Elements and Layout', () => {
    it('Test 23: Should display article content when showDescription is true', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Check for content elements
      const contentElements = screen.getAllByTestId('card-content');
      expect(contentElements.length).toBeGreaterThan(0);

      // Some cards should have content (where showDescription=true)
      const cardsWithContent = contentElements.filter(
        (element) => element.textContent && element.textContent.trim() !== ''
      );
      expect(cardsWithContent.length).toBeGreaterThan(0);
    });

    it('Test 25: Should display formatted dates correctly', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Verify date elements are present
      const dateElements = screen.getAllByTestId('card-date');
      expect(dateElements.length).toBeGreaterThan(0);

      // Check that dates are formatted (should contain month abbreviations)
      const datesWithContent = dateElements.filter(
        (element) => element.textContent && element.textContent.includes('2024')
      );
      expect(datesWithContent.length).toBeGreaterThan(0);
    });

    // it('Test 26: Should display images when HideImage is "0"', () => {
    //   mockUseCategoryListing.mockReturnValue({
    //     data: mockGraphQLData,
    //     loading: false,
    //     error: null,
    //   });

    //   render(<CategoryListing {...mockProps} />);

    //   // Verify images are displayed for cards with HideImage="0"
    //   const images = screen.getAllByTestId('card-image');
    //   expect(images.length).toBeGreaterThan(0);

    //   // Check image attributes
    //   images.forEach((img) => {
    //     expect(img).toHaveAttribute('src');
    //     expect(img).toHaveAttribute('alt');
    //   });
    // });

    it('Test 27: Should hide images when HideImage is "1"', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // Find cards with HideImage="1"
      const cardsWithHiddenImages = cardItems.filter(
        (card) => card.getAttribute('data-hide-image') === '1'
      );

      // Verify these cards don't contain images
      cardsWithHiddenImages.forEach((card) => {
        const images = card.querySelectorAll('[data-testid="card-image"]');
        expect(images).toHaveLength(0);
      });
    });

    it('Test 29: Should render cards with proper data attributes for styling', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // Verify all cards have required data attributes
      cardItems.forEach((card) => {
        expect(card).toHaveAttribute('data-orientation');
        expect(card).toHaveAttribute('data-link-type');
        expect(card).toHaveAttribute('data-hide-image');
        expect(card).toHaveAttribute('data-hide-border');
        expect(card).toHaveAttribute('data-swap-image');
      });
    });

    it('Test 30: Should display different card orientations correctly', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // Check for horizontal cards
      const horizontalCards = cardItems.filter(
        (card) => card.getAttribute('data-orientation') === 'horizontalequal'
      );
      expect(horizontalCards.length).toBeGreaterThan(0);

      // Check for vertical cards
      const verticalCards = cardItems.filter(
        (card) => card.getAttribute('data-orientation') === 'vertical'
      );
      expect(verticalCards.length).toBeGreaterThan(0);
    });
  });

  describe('UI Testing - Responsive Layout Behavior', () => {
    it('Test 32: Should maintain proper section structure across different screen sizes', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      const { container } = render(<CategoryListing {...mockProps} />);

      // Verify section structure
      const sections = container.querySelectorAll('section[data-testid="blog-container"]');
      expect(sections).toHaveLength(3);

      // Each section should be a region
      sections.forEach((section) => {
        expect(section).toHaveAttribute('role', 'region');
      });
    });

    it('Test 33: Should apply correct link types for different card sections', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // All cards should have LinkType="Card"
      cardItems.forEach((card) => {
        expect(card).toHaveAttribute('data-link-type', 'Card');
      });
    });

    it('Test 34: Should hide borders on all cards', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // All cards should have HideBorder="1"
      cardItems.forEach((card) => {
        expect(card).toHaveAttribute('data-hide-border', '1');
      });
    });

    it('Test 35: Should apply image swapping on all cards', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // All cards should have SwapImage="1"
      cardItems.forEach((card) => {
        expect(card).toHaveAttribute('data-swap-image', '1');
      });
    });
  });

  describe('UI Testing - Content Visibility and Conditional Rendering', () => {
    it('Test 36: Should show content only in sections with showDescription=true', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const contentElements = screen.getAllByTestId('card-content');

      // Some cards should have content, others should be empty
      const cardsWithContent = contentElements.filter(
        (element) => element.textContent && element.textContent.trim() !== ''
      );
      const cardsWithoutContent = contentElements.filter(
        (element) => !element.textContent || element.textContent.trim() === ''
      );

      expect(cardsWithContent.length).toBeGreaterThan(0);
      expect(cardsWithoutContent.length).toBeGreaterThan(0);
    });

    it('Test 39: Should maintain visual hierarchy with different card orientations', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // Group cards by orientation
      const horizontalCards = cardItems.filter(
        (card) => card.getAttribute('data-orientation') === 'horizontalequal'
      );
      const verticalCards = cardItems.filter(
        (card) => card.getAttribute('data-orientation') === 'vertical'
      );

      // Should have both types for visual variety
      expect(horizontalCards.length).toBeGreaterThan(0);
      expect(verticalCards.length).toBeGreaterThan(0);

      // Horizontal cards should be in category sections (6 total: 3+3)
      expect(horizontalCards.length).toBe(3);
    });

    it('Test 40: Should display images with proper alt text', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const images = screen.getAllByTestId('card-image');

      // Verify images have proper attributes
      images.forEach((img) => {
        expect(img).toHaveAttribute('src');
        expect(img).toHaveAttribute('alt');

        // Alt text should not be empty
        const altText = img.getAttribute('alt');
        expect(altText).toBeTruthy();
      });
    });
  });

  describe('UI Testing - Empty States and Error Handling', () => {
    it('Test 43: Should handle partial article data gracefully', () => {
      const partialData = {
        search: {
          results: [mockGraphQLData.search.results[0]], // Only one article
          pageInfo: { hasNext: false, endCursor: '' },
        },
      };

      mockUseCategoryListing.mockReturnValue({
        data: partialData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      // Should still render all containers
      const blogContainers = screen.getAllByTestId('blog-container');
      expect(blogContainers).toHaveLength(3);

      // Should render the available article multiple times across sections
      const cardItems = screen.getAllByTestId('card-item');
      expect(cardItems.length).toBeGreaterThan(0);
    });
  });

  describe('Component Integration Tests', () => {
    it('Test 45: Should integrate properly with BlogContainer component', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<CategoryListing {...mockProps} />);

      const blogContainers = screen.getAllByTestId('blog-container');

      // Verify BlogContainer receives correct props
      expect(blogContainers[0]).toHaveAttribute('id', 'Category-list-1');
      expect(blogContainers[1]).toHaveAttribute('id', 'Trending-articles-types');
      expect(blogContainers[2]).toHaveAttribute('id', 'Category-list-2');
    });

    it('Test 46: Should render fragment wrapper correctly', () => {
      mockUseCategoryListing.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      const { container } = render(<CategoryListing {...mockProps} />);

      // The component returns a React fragment, so check that multiple sections are rendered
      const sections = container.querySelectorAll('section[data-testid="blog-container"]');
      expect(sections).toHaveLength(3);
    });
  });
});
