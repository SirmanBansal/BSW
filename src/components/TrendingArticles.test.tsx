import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Default as TrendingArticles } from 'src/components/TrendingArticles';
import { TrendingArticlesDataProps } from 'src/core/molecules/TrendingArticles/TrendingArticles.types';

// Mock the CardItem component
vi.mock('src/core/molecules/ContentCard/CardItem', () => ({
  default: () => <div data-testid="card-item">Card Item</div>,
}));

// Mock the useI18n hook
vi.mock('next-localization', () => ({
  useI18n: () => ({
    t: (key: string) => key,
  }),
}));

// Mock the GraphQL hook
vi.mock('src/core/molecules/TrendingArticles/useTrendingArticlesListing', () => ({
  useTrendingArticles: vi.fn(),
}));

describe('TrendingArticles', async () => {
  const { useTrendingArticles } = await import(
    'src/core/molecules/TrendingArticles/useTrendingArticlesListing'
  );
  const mockUseTrendingArticles = useTrendingArticles as any;

  const mockProps: TrendingArticlesDataProps = {
    page: {
      layout: {
        sitecore: {
          route: {
            itemId: '{6674E053-2912-4019-8B06-D094E9D2C4EC}',
          },
        },
      },
    },
    params: {
      dynamicPlaceholderId: '3',
    },
    fields: {
      data: {
        search: {
          results: [],
        },
      },
    },
  };

  describe('UI Component Tests', () => {
    it('Test 1: Should render trending text when data is available', () => {
      mockUseTrendingArticles.mockReturnValue({
        data: {
          search: {
            results: [
              {
                Title: { jsonValue: { value: 'Test Article' } },
                IntroText: { jsonValue: { value: 'Test content' } },
                publishDate: { jsonValue: { value: '2024-01-15T10:00:00Z' } },
                Image: { jsonValue: { value: { src: 'test.jpg', alt: 'test' } } },
                Topic: { articleTag: { value: 'Health' } },
                CalltoActionLinkMain: { url: '/test' },
              },
            ],
          },
        },
        loading: false,
        error: null,
      });

      render(<TrendingArticles {...mockProps} />);

      expect(screen.getAllByText('trending')).toHaveLength(3);
    });

    it('Test 2: Should render card items when data is available', () => {
      mockUseTrendingArticles.mockReturnValue({
        data: {
          search: {
            results: [
              {
                Title: { jsonValue: { value: 'Test Article' } },
                IntroText: { jsonValue: { value: 'Test content' } },
                publishDate: { jsonValue: { value: '2024-01-15T10:00:00Z' } },
                Image: { jsonValue: { value: { src: 'test.jpg', alt: 'test' } } },
                Topic: { articleTag: { value: 'Health' } },
                CalltoActionLinkMain: { url: '/test' },
              },
            ],
          },
        },
        loading: false,
        error: null,
      });

      render(<TrendingArticles {...mockProps} />);

      expect(screen.getAllByTestId('card-item')).toHaveLength(3);
    });

    it('Test 3: Should return null when no data', () => {
      mockUseTrendingArticles.mockReturnValue({
        data: null,
        loading: false,
        error: null,
      });

      const { container } = render(<TrendingArticles {...mockProps} />);
      expect(container.firstChild).toBeNull();
    });

    it('Test 4: Should return null when empty results', () => {
      mockUseTrendingArticles.mockReturnValue({
        data: {
          search: {
            results: [],
          },
        },
        loading: false,
        error: null,
      });

      const { container } = render(<TrendingArticles {...mockProps} />);
      expect(container.firstChild).toBeNull();
    });

    it('Test 5: Should return null when loading', () => {
      mockUseTrendingArticles.mockReturnValue({
        data: null,
        loading: true,
        error: null,
      });

      const { container } = render(<TrendingArticles {...mockProps} />);
      expect(container.firstChild).toBeNull();
    });

    it('Test 6: Should render main container when data exists', () => {
      mockUseTrendingArticles.mockReturnValue({
        data: {
          search: {
            results: [
              {
                Title: { jsonValue: { value: 'Test Article' } },
                IntroText: { jsonValue: { value: 'Test content' } },
                publishDate: { jsonValue: { value: '2024-01-15T10:00:00Z' } },
                Image: { jsonValue: { value: { src: 'test.jpg', alt: 'test' } } },
                Topic: { articleTag: { value: 'Health' } },
                CalltoActionLinkMain: { url: '/test' },
              },
            ],
          },
        },
        loading: false,
        error: null,
      });

      render(<TrendingArticles {...mockProps} />);

      expect(screen.getAllByText('trending')).toHaveLength(3);
    });
  });
});
