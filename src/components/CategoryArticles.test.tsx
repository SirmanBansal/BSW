import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Default as CategoryArticles } from 'src/components/CategoryArticles';
import { CategoryArticleProps } from 'src/core/molecules/CategoryArticles/CategoryArticles.types';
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
  default: ({ children, id, sectionClassName }: any) => (
    <section data-testid="blog-container" id={id} className={sectionClassName} role="region">
      {children}
    </section>
  ),
}));
// Mock the GraphQL hook
vi.mock('src/core/molecules/CategoryArticles/useCategoryArticleListing', () => ({
  useCategoryArticles: vi.fn(),
}));
// Mock the mapping utility
vi.mock('src/utils/blog/mapGraphQLToArticleItem', () => ({
  mapGraphQLToCardItem: vi.fn(),
}));
describe('CategoryArticles', async () => {
  // Import the mocked functions
  const { useCategoryArticles } = await import(
    'src/core/molecules/CategoryArticles/useCategoryArticleListing'
  );
  const { mapGraphQLToCardItem } = await import('src/utils/blog/mapGraphQLToArticleItem');
  const mockUseCategoryArticles = useCategoryArticles as any;
  const mockMapGraphQLToCardItem = mapGraphQLToCardItem as any;
  const mockProps: CategoryArticleProps = {
    params: {
      DynamicPlaceholderId: '3',
      Category: '{6674E053-2912-4019-8B06-D094E9D2C4EC}',
    },
  };
  const mockGraphQLData = {
    search: {
      results: [
        {
          Title: {
            jsonValue: { value: 'Category Article 1' },
          },
          IntroText: {
            jsonValue: { value: 'This is the first category article content.' },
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
                src: 'https://example.com/category-1-image.jpg',
                alt: 'Category article 1 image',
              },
            },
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
            jsonValue: { value: 'Category Article 2' },
          },
          IntroText: {
            jsonValue: { value: 'This is the second category article content.' },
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
                src: 'https://example.com/category-2-image.jpg',
                alt: 'Category article 2 image',
              },
            },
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
            jsonValue: { value: 'Category Article 3' },
          },
          IntroText: {
            jsonValue: { value: 'This is the third category article content.' },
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
                src: 'https://example.com/category-3-image.jpg',
                alt: 'Category article 3 image',
              },
            },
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
            jsonValue: { value: 'Category Article 4' },
          },
          IntroText: {
            jsonValue: { value: 'This is the fourth category article content.' },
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
                src: 'https://example.com/category-4-image.jpg',
                alt: 'Category article 4 image',
              },
            },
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
            jsonValue: { value: 'Category Article 5' },
          },
          IntroText: {
            jsonValue: { value: 'This is the fifth category article content.' },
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
                src: 'https://example.com/category-5-image.jpg',
                alt: 'Category article 5 image',
              },
            },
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
  const mockMappedData = mockGraphQLData.search.results.map((article) => ({
    fields: {
      Title: article.Title,
      IntroText: article.IntroText,
      Image: article.Image,
      blogTag: { value: article.TagBlog.targetItems[0]?.name || '' },
      blogDate: {
        value: new Date(
          article.revisedDate.jsonValue.value || article.publishDate.jsonValue.value
        ).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: '2-digit',
        }),
      },
    },
    params: {
      CardOrientation: 'horizontalequal',
      LinkType: 'Button',
      GridParameters: 'col-12',
      HideBorder: '1',
    },
  }));
  beforeEach(() => {
    vi.clearAllMocks();
    // Setup default mock implementations
    mockMapGraphQLToCardItem.mockImplementation((article: any) => {
      const index = mockGraphQLData.search.results.indexOf(article);
      return mockMappedData[index];
    });
  });
  describe('UI Component Tests', () => {
    it('Test 1: Should render BlogContainer with correct props and structure', () => {
      mockUseCategoryArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });
      render(<CategoryArticles {...mockProps} />);
      // Verify BlogContainer is rendered with correct props
      const blogContainer = screen.getByTestId('blog-container');
      expect(blogContainer).toBeInTheDocument();
      expect(blogContainer).toHaveAttribute('id', '3');
      expect(blogContainer).toHaveClass(
        'bg-[#f7f9fa]',
        'shadow-[inset_0px_20px_23px_-10px_rgba(68,92,114,0.14),inset_0px_-11px_8px_-10px_rgba(68,92,114,0.14)]'
      );
    });
    it('Test 2: Should use Category param as contextPath for data fetching', () => {
      mockUseCategoryArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });
      render(<CategoryArticles {...mockProps} />);
      // Verify useCategoryArticles was called with correct contextPath
      expect(mockUseCategoryArticles).toHaveBeenCalledWith(
        '{6674E053-2912-4019-8B06-D094E9D2C4EC}'
      );
    });
    it('Test 3: Should render only first 4 articles when more than 4 are available', () => {
      mockUseCategoryArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });
      render(<CategoryArticles {...mockProps} />);
      // Verify only 4 cards are rendered (slice(0, 4))
      const cardItems = screen.getAllByTestId('card-item');
      expect(cardItems).toHaveLength(4);
      // Verify the first 4 articles are displayed
      expect(screen.getByText('Category Article 1')).toBeInTheDocument();
      expect(screen.getByText('Category Article 2')).toBeInTheDocument();
      expect(screen.getByText('Category Article 3')).toBeInTheDocument();
      expect(screen.getByText('Category Article 4')).toBeInTheDocument();
      // Verify the 5th article is not displayed
      expect(screen.queryByText('Category Article 5')).not.toBeInTheDocument();
    });
    it('Test 4: Should render CardItems with correct props and configuration', () => {
      mockUseCategoryArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });
      render(<CategoryArticles {...mockProps} />);
      const cardItems = screen.getAllByTestId('card-item');
      // Verify all cards have correct props
      cardItems.forEach((card) => {
        expect(card).toHaveAttribute('data-orientation', 'horizontalequal');
        expect(card).toHaveAttribute('data-link-type', 'Card');
        expect(card).toHaveAttribute('data-hide-image', '0');
        expect(card).toHaveAttribute('data-hide-border', '1');
        expect(card).toHaveAttribute('data-swap-image', '1');
      });
    });
    it('Test 5: Should display article content correctly with titles, tags, and dates', () => {
      mockUseCategoryArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });
      render(<CategoryArticles {...mockProps} />);
      // Verify article titles
      expect(screen.getByText('Category Article 1')).toBeInTheDocument();
      expect(screen.getByText('Category Article 2')).toBeInTheDocument();
      expect(screen.getByText('Category Article 3')).toBeInTheDocument();
      expect(screen.getByText('Category Article 4')).toBeInTheDocument();
      // Verify article content
      expect(screen.getByText('This is the first category article content.')).toBeInTheDocument();
      expect(screen.getByText('This is the second category article content.')).toBeInTheDocument();
      // Verify tags are displayed
      expect(screen.getByText('Health')).toBeInTheDocument();
      expect(screen.getByText('Nutrition')).toBeInTheDocument();
      expect(screen.getByText('Fitness')).toBeInTheDocument();
      expect(screen.getByText('Mental Health')).toBeInTheDocument();
    });
    it('Test 6: Should handle empty Category param gracefully', () => {
      const propsWithEmptyCategory: CategoryArticleProps = {
        params: {
          DynamicPlaceholderId: '3',
          Category: '',
        },
      };
      mockUseCategoryArticles.mockReturnValue({
        data: null,
        loading: false,
        error: null,
      });
      render(<CategoryArticles {...propsWithEmptyCategory} />);
      // Verify useCategoryArticles was called with empty string
      expect(mockUseCategoryArticles).toHaveBeenCalledWith('');
      // Should render BlogContainer but no articles
      const blogContainer = screen.getByTestId('blog-container');
      expect(blogContainer).toBeInTheDocument();
      expect(screen.queryAllByTestId('card-item')).toHaveLength(0);
    });
    it('Test 7: Should handle loading state without breaking UI', () => {
      mockUseCategoryArticles.mockReturnValue({
        data: null,
        loading: true,
        error: null,
      });
      render(<CategoryArticles {...mockProps} />);
      // Should render BlogContainer but no articles during loading
      const blogContainer = screen.getByTestId('blog-container');
      expect(blogContainer).toBeInTheDocument();
      expect(screen.queryAllByTestId('card-item')).toHaveLength(0);
    });
    it('Test 8: Should handle empty results gracefully', () => {
      const emptyData = {
        search: {
          results: [],
          pageInfo: { hasNext: false, endCursor: '' },
        },
      };
      mockUseCategoryArticles.mockReturnValue({
        data: emptyData,
        loading: false,
        error: null,
      });
      render(<CategoryArticles {...mockProps} />);
      // Should render BlogContainer but no articles
      const blogContainer = screen.getByTestId('blog-container');
      expect(blogContainer).toBeInTheDocument();
      expect(screen.queryAllByTestId('card-item')).toHaveLength(0);
    });
    it('Test 9: Should handle partial data (less than 4 articles)', () => {
      const partialData = {
        search: {
          results: mockGraphQLData.search.results.slice(0, 2),
          pageInfo: { hasNext: false, endCursor: 'cursor123' },
        },
      };
      mockUseCategoryArticles.mockReturnValue({
        data: partialData,
        loading: false,
        error: null,
      });
      render(<CategoryArticles {...partialData} />);
      // Should render only 2 cards
      const cardItems = screen.getAllByTestId('card-item');
      expect(cardItems).toHaveLength(2);
      // Verify correct articles are displayed
      expect(screen.getByText('Category Article 1')).toBeInTheDocument();
      expect(screen.getByText('Category Article 2')).toBeInTheDocument();
      expect(screen.queryByText('Category Article 3')).not.toBeInTheDocument();
    });
    it('Test 10: Should handle missing DynamicPlaceholderId param', () => {
      const propsWithoutId: CategoryArticleProps = {
        params: {
          DynamicPlaceholderId: '',
          Category: '{6674E053-2912-4019-8B06-D094E9D2C4EC}',
        },
      };
      mockUseCategoryArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });
      render(<CategoryArticles {...propsWithoutId} />);
      // Should render BlogContainer with empty id
      const blogContainer = screen.getByTestId('blog-container');
      expect(blogContainer).toBeInTheDocument();
      expect(blogContainer).toHaveAttribute('id', '');
      // Articles should still render correctly
      const cardItems = screen.getAllByTestId('card-item');
      expect(cardItems).toHaveLength(4);
    });
    it('Test 11: Should call mapGraphQLToCardItem for each article', () => {
      mockUseCategoryArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });
      render(<CategoryArticles {...mockProps} />);
      // Verify mapGraphQLToCardItem was called for each article (first 4)
      expect(mockMapGraphQLToCardItem).toHaveBeenCalledTimes(4);
      // Verify it was called with correct articles
      mockGraphQLData.search.results.slice(0, 4).forEach((article, index) => {
        expect(mockMapGraphQLToCardItem).toHaveBeenNthCalledWith(index + 1, article);
      });
    });
  });
});
