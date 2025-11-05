import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Default as RelatedArticles } from 'src/components/RelatedArticles';

// Mock the RelatedArticleCard component
vi.mock('src/core/molecules/RelatedArticle/RelatedArticleCard', () => ({
  RelatedArticleCard: ({ data }: any) => (
    <div data-testid="related-article-card" data-article-id={data?.id}>
      <h3 data-testid="card-title">{data?.title?.jsonValue?.value}</h3>
      <p data-testid="card-content">{data?.content?.jsonValue?.value}</p>
      <span data-testid="card-tag">{data?.Topic?.articleTag?.value}</span>
      {data?.headerImage && (
        <img
          data-testid="card-image"
          src={data.headerImage.jsonValue?.src}
          alt={data.headerImage.jsonValue?.alt || ''}
        />
      )}
      {data?.CalltoActionLinkMain?.url && (
        <a data-testid="card-link" href={data.CalltoActionLinkMain.url}>
          Read More
        </a>
      )}
    </div>
  ),
}));

// Mock the GraphQL hook
vi.mock('src/core/molecules/RelatedArticle/useRelatedArticleListing', () => ({
  useRelatedArticleListing: vi.fn(),
}));

// Mock the cn utility
vi.mock('src/core/lib/utils', () => ({
  cn: (...classes: string[]) => classes.filter(Boolean).join(' '),
}));

describe('RelatedArticles', async () => {
  // Import the mocked functions
  const { useRelatedArticleListing } = await import(
    'src/core/molecules/RelatedArticle/useRelatedArticleListing'
  );

  const mockArticleData = [
    {
      id: '1',
      title: { jsonValue: { value: 'First Related Article' } },
      content: { jsonValue: { value: 'This is the content of the first article' } },
      headerImage: {
        jsonValue: {
          src: 'https://example.com/image1.jpg',
          alt: 'First article image',
          width: 400,
          height: 300,
        },
      },
      CalltoActionLinkMain: { url: '/articles/first-article' },
      Topic: { articleTag: { value: 'Health' } },
    },
    {
      id: '2',
      title: { jsonValue: { value: 'Second Related Article' } },
      content: { jsonValue: { value: 'This is the content of the second article' } },
      headerImage: {
        jsonValue: {
          src: 'https://example.com/image2.jpg',
          alt: 'Second article image',
          width: 400,
          height: 300,
        },
      },
      CalltoActionLinkMain: { url: '/articles/second-article' },
      Topic: { articleTag: { value: 'Wellness' } },
    },
    {
      id: '3',
      title: { jsonValue: { value: 'Third Related Article' } },
      content: { jsonValue: { value: 'This is the content of the third article' } },
      headerImage: {
        jsonValue: {
          src: 'https://example.com/image3.jpg',
          alt: 'Third article image',
          width: 400,
          height: 300,
        },
      },
      CalltoActionLinkMain: { url: '/articles/third-article' },
      Topic: { articleTag: { value: 'Medicine' } },
    },
  ];

  const mockProps = {
    page: {
      layout: {
        sitecore: {
          route: {
            itemId: 'test-item-id',
          },
        },
      },
    },
    params: { dynamicPlaceholderId: 'test-placeholder' },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Component Rendering', () => {
    it('should render the component with title', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: mockArticleData } },
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...mockProps} />);

      expect(screen.getByText('Related Articles')).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Related Articles');
    });

    it('should render with correct CSS classes and structure', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: mockArticleData } },
        loading: false,
        error: null,
      });

      const { container } = render(<RelatedArticles {...mockProps} />);

      // Check main container classes
      const mainContainer = container.querySelector('.col-12.sxa-bordered.bg-section-light');
      expect(mainContainer).toBeInTheDocument();

      // Check inner container classes
      const innerContainer = container.querySelector('.flex.flex-col.gap-6.px-4.container.mx-auto');
      expect(innerContainer).toBeInTheDocument();

      // Check grid container classes
      const gridContainer = container.querySelector(
        '.flex.flex-wrap.md\\:flex-nowrap.w-full.max-w-full.gap-6'
      );
      expect(gridContainer).toBeInTheDocument();
    });

    it('should render the correct number of article cards (slice 10-13)', () => {
      // Create array with 15 items to test slicing
      const extendedMockData = Array.from({ length: 15 }, (_, index) => ({
        ...mockArticleData[0],
        id: `article-${index + 1}`,
        title: { jsonValue: { value: `Article ${index + 1}` } },
      }));

      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: extendedMockData } },
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...mockProps} />);

      const cards = screen.getAllByTestId('related-article-card');
      expect(cards).toHaveLength(3); // Should show items 10, 11, 12 (3 items)
    });

    it('should render each card in correct grid layout', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: {
          search: {
            results: Array.from({ length: 15 }, (_, index) => ({
              ...mockArticleData[0],
              id: `${index + 1}`,
            })),
          },
        },
        loading: false,
        error: null,
      });

      const { container } = render(<RelatedArticles {...mockProps} />);

      const cardContainers = container.querySelectorAll('.w-full.md\\:w-1\\/3');
      expect(cardContainers).toHaveLength(3);
    });
  });

  describe('Data Handling', () => {
    it('should handle empty data gracefully', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: [] } },
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...mockProps} />);

      expect(screen.getByText('Related Articles')).toBeInTheDocument();
      expect(screen.queryAllByTestId('related-article-card')).toHaveLength(0);
    });

    it('should handle null/undefined data', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: null,
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...mockProps} />);

      expect(screen.getByText('Related Articles')).toBeInTheDocument();
      expect(screen.queryAllByTestId('related-article-card')).toHaveLength(0);
    });

    it('should handle missing search results', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: null },
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...mockProps} />);

      expect(screen.getByText('Related Articles')).toBeInTheDocument();
      expect(screen.queryAllByTestId('related-article-card')).toHaveLength(0);
    });

    it('should handle loading state', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: null,
        loading: true,
        error: null,
      });

      render(<RelatedArticles {...mockProps} />);

      expect(screen.getByText('Related Articles')).toBeInTheDocument();
      // Component should still render title even during loading
    });

    it('should handle error state', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: null,
        loading: false,
        error: new Error('Failed to fetch articles'),
      });

      render(<RelatedArticles {...mockProps} />);

      expect(screen.getByText('Related Articles')).toBeInTheDocument();
      // Component should still render title even with errors
    });
  });

  describe('Props Handling', () => {
    it('should pass correct contextPath to useRelatedArticleListing hook', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: [] } },
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...mockProps} />);

      expect(useRelatedArticleListing).toHaveBeenCalledWith('test-item-id');
    });

    it('should handle missing itemId gracefully', () => {
      const propsWithoutItemId = {
        page: {
          layout: {
            sitecore: {
              route: {},
            },
          },
        },
      };

      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: [] } },
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...propsWithoutItemId} />);

      expect(useRelatedArticleListing).toHaveBeenCalledWith('');
    });

    it('should handle completely missing props', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: [] } },
        loading: false,
        error: null,
      });

      render(<RelatedArticles />);

      expect(useRelatedArticleListing).toHaveBeenCalledWith('');
    });

    it('should handle nested undefined props', () => {
      const propsWithUndefined = {
        page: undefined,
        params: { dynamicPlaceholderId: 'test' },
      };

      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: [] } },
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...propsWithUndefined} />);

      expect(useRelatedArticleListing).toHaveBeenCalledWith('');
    });
  });

  describe('Article Card Integration', () => {
    it('should pass correct data to RelatedArticleCard components', () => {
      const testData = Array.from({ length: 15 }, (_, index) => ({
        id: `article-${index + 1}`,
        title: { jsonValue: { value: `Test Article ${index + 1}` } },
        content: { jsonValue: { value: `Content for article ${index + 1}` } },
      }));

      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: testData } },
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...mockProps} />);

      // Should render articles 11, 12, 13 (indices 10, 11, 12)
      expect(screen.getByText('Test Article 11')).toBeInTheDocument();
      expect(screen.getByText('Test Article 12')).toBeInTheDocument();
      expect(screen.getByText('Test Article 13')).toBeInTheDocument();

      // Should not render other articles
      expect(screen.queryByText('Test Article 1')).not.toBeInTheDocument();
      expect(screen.queryByText('Test Article 14')).not.toBeInTheDocument();
    });

    it('should handle articles with missing data fields', () => {
      const incompleteData = Array.from({ length: 15 }, (_, index) => ({
        id: `article-${index + 1}`,
        // Missing title and content intentionally
      }));

      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: incompleteData } },
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...mockProps} />);

      const cards = screen.getAllByTestId('related-article-card');
      expect(cards).toHaveLength(3);
    });

    it('should render unique keys for each article card', () => {
      const testData = Array.from({ length: 15 }, (_, index) => ({
        id: `unique-id-${index + 1}`,
        title: { jsonValue: { value: `Article ${index + 1}` } },
      }));

      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: testData } },
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...mockProps} />);

      const cards = screen.getAllByTestId('related-article-card');
      cards.forEach((card, index) => {
        expect(card).toHaveAttribute('data-article-id', `unique-id-${index + 11}`);
      });
    });
  });

  describe('Responsive Design', () => {
    it('should apply correct responsive classes', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: {
          search: {
            results: Array.from({ length: 15 }, (_, i) => ({
              ...mockArticleData[0],
              id: `${i + 1}`,
            })),
          },
        },
        loading: false,
        error: null,
      });

      const { container } = render(<RelatedArticles {...mockProps} />);

      // Check responsive padding classes
      const mainContainer = container.querySelector('.md\\:py-16.py-10');
      expect(mainContainer).toBeInTheDocument();

      // Check responsive flex classes
      const flexContainer = container.querySelector('.flex-wrap.md\\:flex-nowrap');
      expect(flexContainer).toBeInTheDocument();

      // Check responsive width classes on card containers
      const cardContainers = container.querySelectorAll('.w-full.md\\:w-1\\/3');
      expect(cardContainers).toHaveLength(3);
    });
  });

  describe('Accessibility', () => {
    it('should have proper heading structure', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: { search: { results: mockArticleData } },
        loading: false,
        error: null,
      });

      render(<RelatedArticles {...mockProps} />);

      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toHaveTextContent('Related Articles');
      expect(heading).toHaveClass('font-sharp-sans', 'font-semibold', 'text-3xl');
    });

    it('should maintain semantic HTML structure', () => {
      (useRelatedArticleListing as any).mockReturnValue({
        data: {
          search: {
            results: Array.from({ length: 15 }, (_, i) => ({
              ...mockArticleData[0],
              id: `${i + 1}`,
            })),
          },
        },
        loading: false,
        error: null,
      });

      const { container } = render(<RelatedArticles {...mockProps} />);

      // Check that the component maintains proper div structure
      const mainDiv = container.firstChild;
      expect(mainDiv).toBeInTheDocument();
      expect(mainDiv).toHaveClass('col-12', 'sxa-bordered', 'bg-section-light');
    });
  });
});
