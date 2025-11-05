import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Default as FeaturedArticle } from 'src/components/FeaturedArticles';
import { FeaturedArticleProps } from 'src/core/molecules/FeaturedArticle/FeaturedArticle.types';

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
      {fields?.Image && !HideImage && (
        <img
          data-testid="card-image"
          src={fields.Image.jsonValue?.value?.src}
          alt={fields.Image.jsonValue?.value?.alt || ''}
        />
      )}
    </div>
  ),
}));

// Mock the GraphQL hook
vi.mock('src/core/molecules/FeaturedArticle/useFeatureArticleListing', () => ({
  useFeaturedArticles: vi.fn(),
}));

// Mock the mapping utility
vi.mock('src/utils/blog/mapGraphQLToArticleItem', () => ({
  mapGraphQLToCardItem: vi.fn(),
}));

// Mock the cn utility
vi.mock('src/core/lib/utils', () => ({
  cn: (...classes: string[]) => classes.filter(Boolean).join(' '),
}));

describe('FeaturedArticle', async () => {
  // Import the mocked functions
  const { useFeaturedArticles } = await import(
    'src/core/molecules/FeaturedArticle/useFeatureArticleListing'
  );
  const { mapGraphQLToCardItem } = await import('src/utils/blog/mapGraphQLToArticleItem');

  const mockUseFeaturedArticles = useFeaturedArticles as any;
  const mockMapGraphQLToCardItem = mapGraphQLToCardItem as any;

  const mockProps: FeaturedArticleProps = {
    page: {
      layout: {
        sitecore: {
          route: {
            itemId: 'test-context-path',
          },
        },
      },
    },
    params: {
      dynamicPlaceholderId: 'featured-articles-test',
    },
  };

  const mockGraphQLData = {
    search: {
      results: [
        {
          Topic: {
            name: 'health',
            articleTag: { value: 'Health & Wellness' },
          },
          Title: {
            jsonValue: { value: 'Featured Article Title' },
          },
          IntroText: {
            jsonValue: { value: 'This is the featured article content.' },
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
                src: 'https://example.com/featured-image.jpg',
                alt: 'Featured article image',
              },
            },
          },
          CalltoActionLinkMain: {
            url: '/articles/featured',
          },
        },
        {
          Topic: {
            name: 'nutrition',
            articleTag: { value: 'Nutrition' },
          },
          Title: {
            jsonValue: { value: 'Secondary Article 1' },
          },
          IntroText: {
            jsonValue: { value: 'This is the first secondary article.' },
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
                src: 'https://example.com/secondary-1-image.jpg',
                alt: 'Secondary article 1 image',
              },
            },
          },
          CalltoActionLinkMain: {
            url: '/articles/secondary-1',
          },
        },
        {
          Topic: {
            name: 'fitness',
            articleTag: { value: 'Fitness' },
          },
          Title: {
            jsonValue: { value: 'Secondary Article 2' },
          },
          IntroText: {
            jsonValue: { value: 'This is the second secondary article.' },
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
                src: 'https://example.com/secondary-2-image.jpg',
                alt: 'Secondary article 2 image',
              },
            },
          },
          CalltoActionLinkMain: {
            url: '/articles/secondary-2',
          },
        },
        {
          Topic: {
            name: 'mental-health',
            articleTag: { value: 'Mental Health' },
          },
          Title: {
            jsonValue: { value: 'Secondary Article 3' },
          },
          IntroText: {
            jsonValue: { value: 'This is the third secondary article.' },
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
                src: 'https://example.com/secondary-3-image.jpg',
                alt: 'Secondary article 3 image',
              },
            },
          },
          CalltoActionLinkMain: {
            url: '/articles/secondary-3',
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
      CalltoActionLinkMain: article.CalltoActionLinkMain,
      blogTag: { value: article.Topic.articleTag.value },
      blogDate: {
        value: article.revisedDate.jsonValue.value || article.publishDate.jsonValue.value,
      },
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
    it('Test 1: Should render main section with correct structure and ID', () => {
      mockUseFeaturedArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<FeaturedArticle {...mockProps} />);

      // Verify main section exists with correct attributes
      const section = screen.getByRole('region');
      expect(section).toBeInTheDocument();
      expect(section).toHaveAttribute('id', 'featured-articles-test');

      // Verify section has correct CSS classes for responsive layout
      expect(section).toHaveClass('flex', 'flex-col', 'gap-size-medium');
      expect(section).toHaveClass('w-full', 'mx-auto', 'relative');
    });

    it('Test 2: Should display section headers correctly on mobile and desktop', () => {
      mockUseFeaturedArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<FeaturedArticle {...mockProps} />);

      // Check for "Recently featured on" text (appears twice - mobile and desktop)
      const recentlyFeaturedTexts = screen.getAllByText('Recently featured on');
      expect(recentlyFeaturedTexts).toHaveLength(2);

      // Check for "Scrubbing In" text (appears twice - mobile and desktop)
      const scrubbingInTexts = screen.getAllByText('Scrubbing In');
      expect(scrubbingInTexts).toHaveLength(2);

      // Verify mobile header has correct visibility classes
      const { container } = render(<FeaturedArticle {...mockProps} />);
      const mobileHeader = container.querySelector('.block.md\\:hidden');
      expect(mobileHeader).toBeInTheDocument();

      // Verify desktop header has correct visibility classes
      const desktopHeader = container.querySelector('.hidden.md\\:block');
      expect(desktopHeader).toBeInTheDocument();
    });

    it('Test 3: Should render all 4 articles with correct CardItem props', () => {
      mockUseFeaturedArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<FeaturedArticle {...mockProps} />);

      // Verify all 4 cards are rendered
      const cardItems = screen.getAllByTestId('card-item');
      expect(cardItems).toHaveLength(4);

      // Verify all cards have correct orientation and link type
      cardItems.forEach((card) => {
        expect(card).toHaveAttribute('data-orientation', 'vertical');
        expect(card).toHaveAttribute('data-link-type', 'Card');
        expect(card).toHaveAttribute('data-hide-border', '1');
        expect(card).toHaveAttribute('data-swap-image', '1');
      });

      // Verify article titles are displayed
      expect(screen.getByText('Featured Article Title')).toBeInTheDocument();
      expect(screen.getByText('Secondary Article 1')).toBeInTheDocument();
      expect(screen.getByText('Secondary Article 2')).toBeInTheDocument();
      expect(screen.getByText('Secondary Article 3')).toBeInTheDocument();
    });

    it('Test 4: Should handle image visibility correctly for main and secondary articles', () => {
      mockUseFeaturedArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      render(<FeaturedArticle {...mockProps} />);

      const cardItems = screen.getAllByTestId('card-item');

      // Main article (index 0) should always show image
      expect(cardItems[0]).toHaveAttribute('data-hide-image', '0');

      // First secondary article (index 1) should show image
      expect(cardItems[1]).toHaveAttribute('data-hide-image', '0');

      // Second and third secondary articles should hide images
      expect(cardItems[2]).toHaveAttribute('data-hide-image', '1');
      expect(cardItems[3]).toHaveAttribute('data-hide-image', '1');
    });

    it('Test 5: Should apply correct responsive layout classes for desktop and mobile', () => {
      mockUseFeaturedArticles.mockReturnValue({
        data: mockGraphQLData,
        loading: false,
        error: null,
      });

      const { container } = render(<FeaturedArticle {...mockProps} />);

      // Verify main section has responsive padding classes
      const section = screen.getByRole('region');
      expect(section).toHaveClass('px-size-small', 'py-size-small');
      expect(section).toHaveClass('sm:px-size-medium', 'sm:py-size-medium');
      expect(section).toHaveClass('md:flex-row', 'md:gap-size-xlarge');
      expect(section).toHaveClass('md:px-size-xlarge', 'md:py-size-xlarge');

      // Verify main article container has correct layout classes
      const mainContainer = container.querySelector('.md\\:basis-\\[70\\%\\]');
      expect(mainContainer).toBeInTheDocument();
      expect(mainContainer).toHaveClass('w-full', 'sm:w-full', 'md:flex-1');

      // Verify sidebar container has correct layout classes
      const sidebarContainer = container.querySelector('.md\\:basis-\\[30\\%\\]');
      expect(sidebarContainer).toBeInTheDocument();
      expect(sidebarContainer).toHaveClass('w-full', 'sm:w-full', 'md:flex-1');
    });

    it('Test 6: Should handle empty/loading states gracefully without breaking UI', () => {
      // Test loading state
      mockUseFeaturedArticles.mockReturnValue({
        data: null,
        loading: true,
        error: null,
      });

      const { rerender } = render(<FeaturedArticle {...mockProps} />);

      // Should render section but no articles
      let section = screen.getByRole('region');
      expect(section).toBeInTheDocument();
      expect(screen.queryAllByTestId('card-item')).toHaveLength(0);

      // Test empty data state
      mockUseFeaturedArticles.mockReturnValue({
        data: { search: { results: [], pageInfo: { hasNext: false, endCursor: '' } } },
        loading: false,
        error: null,
      });

      rerender(<FeaturedArticle {...mockProps} />);

      section = screen.getByRole('region');
      expect(section).toBeInTheDocument();
      expect(screen.queryAllByTestId('card-item')).toHaveLength(0);

      // Headers should still be visible
      expect(screen.getAllByText('Recently featured on')).toHaveLength(2);
      expect(screen.getAllByText('Scrubbing In')).toHaveLength(2);
    });

    it('Test 7: Should handle partial data and maintain proper article content display', () => {
      // Test with only 2 articles instead of 4
      const partialData = {
        search: {
          results: mockGraphQLData.search.results.slice(0, 2),
          pageInfo: { hasNext: false, endCursor: 'cursor123' },
        },
      };

      mockUseFeaturedArticles.mockReturnValue({
        data: partialData,
        loading: false,
        error: null,
      });

      render(<FeaturedArticle {...mockProps} />);

      // Should render only 2 cards
      const cardItems = screen.getAllByTestId('card-item');
      expect(cardItems).toHaveLength(2);

      // Verify content is displayed correctly
      const cardTitles = screen.getAllByTestId('card-title');
      const cardContents = screen.getAllByTestId('card-content');
      const cardTags = screen.getAllByTestId('card-tag');

      expect(cardTitles).toHaveLength(2);
      expect(cardContents).toHaveLength(2);
      expect(cardTags).toHaveLength(2);

      // Verify specific content
      expect(screen.getByText('Featured Article Title')).toBeInTheDocument();
      expect(screen.getByText('Secondary Article 1')).toBeInTheDocument();
      expect(screen.getByText('Health & Wellness')).toBeInTheDocument();
      expect(screen.getByText('Nutrition')).toBeInTheDocument();
    });
  });
});
