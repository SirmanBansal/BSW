import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Default as MoreTopicsToExplore } from './MoreTopicsToExplore';
import { MoreTopicsToExploreProps } from 'src/core/molecules/MoreTopicsToExplore/MoreTopicsToExplore.type';

// Mock the Button component
vi.mock('src/core/ui/button', () => ({
  Button: ({ children, asChild, className }: any) => {
    if (asChild) {
      return (
        <div data-testid="button-wrapper" className={className}>
          {children}
        </div>
      );
    }
    return (
      <button data-testid="button" className={className}>
        {children}
      </button>
    );
  },
}));

// Mock the cn utility
vi.mock('src/core/lib/utils', () => ({
  cn: (...classes: string[]) => classes.filter(Boolean).join(' '),
}));

describe('MoreTopicsToExplore', () => {
  const mockTopicsData: MoreTopicsToExploreProps = {
    fields: {
      data: {
        contextItem: {
          Topic: {
            name: 'Heart Health',
            Category: {
              children: {
                results: [
                  {
                    name: 'Heart Health',
                    url: { path: '/topics/heart-health' },
                  },
                  {
                    name: 'Mental Wellness',
                    url: { path: '/topics/mental-wellness' },
                  },
                  {
                    name: 'Nutrition',
                    url: { path: '/topics/nutrition' },
                  },
                  {
                    name: 'Exercise & Fitness',
                    url: { path: '/topics/exercise-fitness' },
                  },
                  {
                    name: 'Preventive Care',
                    url: { path: '/topics/preventive-care' },
                  },
                  {
                    name: "Women's Health",
                    url: { path: '/topics/womens-health' },
                  },
                ],
              },
            },
          },
        },
      },
    },
  };

  // Mock Math.random for consistent testing
  const mockMathRandom = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    // Mock Math.random to return predictable values
    mockMathRandom.mockReturnValue(0.5);
    global.Math.random = mockMathRandom;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Component Rendering', () => {
    it('should render the component with heading', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      expect(screen.getByText('More topics to explore')).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('More topics to explore');
    });

    it('should render with correct CSS classes and structure', () => {
      const { container } = render(<MoreTopicsToExplore {...mockTopicsData} />);

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveClass(
        'flex',
        'flex-col',
        'items-start',
        'gap-6',
        'self-stretch',
        'hidden',
        'md:flex'
      );
    });

    it('should render heading with correct typography classes', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toHaveClass('text-h2', 'font-sharp-sans-semibold', 'text-foreground', 'mb-0');
    });

    it('should render topic buttons when data is available', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      expect(screen.getByRole('list')).toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(5); // Current topic + 4 others
    });

    it('should render topic buttons with correct links', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const heartHealthLink = screen.getByLabelText('Explore Heart Health health topics');
      expect(heartHealthLink).toHaveAttribute('href', '/topics/heart-health');

      const mentalWellnessLink = screen.getByLabelText('Explore Mental Wellness health topics');
      expect(mentalWellnessLink).toHaveAttribute('href', '/topics/mental-wellness');
    });

    it('should apply correct button classes', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const buttonWrapper = screen.getAllByTestId('button-wrapper')[0];
      expect(buttonWrapper).toHaveClass(
        'rounded-full',
        'border-2',
        'border-primary-a3',
        'bg-primary-c1',
        'text-primary-a3',
        'hover:bg-primary-a3',
        'hover:text-primary-c1',
        'transition-all',
        'duration-500',
        'font-sharp-sans-medium'
      );
    });
  });

  describe('Data Handling', () => {
    it('should handle empty topic results gracefully', () => {
      const emptyData: MoreTopicsToExploreProps = {
        fields: {
          data: {
            contextItem: {
              Topic: {
                name: 'Heart Health',
                Category: {
                  children: {
                    results: [],
                  },
                },
              },
            },
          },
        },
      };

      render(<MoreTopicsToExplore {...emptyData} />);

      expect(screen.getByText('More topics to explore')).toBeInTheDocument();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('should handle missing contextItem gracefully', () => {
      const missingContextData: MoreTopicsToExploreProps = {
        fields: {
          data: {
            contextItem: undefined as any,
          },
        },
      };

      render(<MoreTopicsToExplore {...missingContextData} />);

      expect(screen.getByText('More topics to explore')).toBeInTheDocument();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('should handle missing Topic gracefully', () => {
      const missingTopicData: MoreTopicsToExploreProps = {
        fields: {
          data: {
            contextItem: {
              Topic: undefined as any,
            },
          },
        },
      };

      render(<MoreTopicsToExplore {...missingTopicData} />);

      expect(screen.getByText('More topics to explore')).toBeInTheDocument();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('should handle missing Category gracefully', () => {
      const missingCategoryData: MoreTopicsToExploreProps = {
        fields: {
          data: {
            contextItem: {
              Topic: {
                name: 'Heart Health',
                Category: undefined as any,
              },
            },
          },
        },
      };

      render(<MoreTopicsToExplore {...missingCategoryData} />);

      expect(screen.getByText('More topics to explore')).toBeInTheDocument();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('should handle missing children results gracefully', () => {
      const missingResultsData: MoreTopicsToExploreProps = {
        fields: {
          data: {
            contextItem: {
              Topic: {
                name: 'Heart Health',
                Category: {
                  children: {
                    results: undefined as any,
                  },
                },
              },
            },
          },
        },
      };

      render(<MoreTopicsToExplore {...missingResultsData} />);

      expect(screen.getByText('More topics to explore')).toBeInTheDocument();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('should handle missing current topic name gracefully', () => {
      const missingTopicNameData: MoreTopicsToExploreProps = {
        fields: {
          data: {
            contextItem: {
              Topic: {
                name: undefined as any,
                Category: {
                  children: {
                    results:
                      mockTopicsData.fields?.data?.contextItem?.Topic?.Category?.children
                        ?.results || [],
                  },
                },
              },
            },
          },
        },
      };

      render(<MoreTopicsToExplore {...missingTopicNameData} />);

      expect(screen.getByText('More topics to explore')).toBeInTheDocument();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('should handle undefined fields gracefully', () => {
      const undefinedFieldsData: MoreTopicsToExploreProps = {
        fields: undefined as any,
      };

      render(<MoreTopicsToExplore {...undefinedFieldsData} />);

      expect(screen.getByText('More topics to explore')).toBeInTheDocument();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });
  });

  describe('Topic Selection Logic', () => {
    it('should include current topic and limit to 5 total topics', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const listItems = screen.getAllByRole('listitem');
      expect(listItems).toHaveLength(5); // Current topic + 4 others

      // Current topic should be present
      expect(screen.getByText('Heart Health')).toBeInTheDocument();
    });

    it('should handle case when current topic is not found in results', () => {
      const noCurrentTopicData: MoreTopicsToExploreProps = {
        fields: {
          data: {
            contextItem: {
              Topic: {
                name: 'Non-existent Topic',
                Category: {
                  children: {
                    results: [
                      {
                        name: 'Mental Wellness',
                        url: { path: '/topics/mental-wellness' },
                      },
                      {
                        name: 'Nutrition',
                        url: { path: '/topics/nutrition' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      };

      render(<MoreTopicsToExplore {...noCurrentTopicData} />);

      const listItems = screen.getAllByRole('listitem');
      expect(listItems).toHaveLength(2); // Only the available topics

      expect(screen.getByText('Mental Wellness')).toBeInTheDocument();
      expect(screen.getByText('Nutrition')).toBeInTheDocument();
      expect(screen.queryByText('Non-existent Topic')).not.toBeInTheDocument();
    });

    it('should handle fewer than 4 other topics available', () => {
      const fewTopicsData: MoreTopicsToExploreProps = {
        fields: {
          data: {
            contextItem: {
              Topic: {
                name: 'Heart Health',
                Category: {
                  children: {
                    results: [
                      {
                        name: 'Heart Health',
                        url: { path: '/topics/heart-health' },
                      },
                      {
                        name: 'Mental Wellness',
                        url: { path: '/topics/mental-wellness' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      };

      render(<MoreTopicsToExplore {...fewTopicsData} />);

      const listItems = screen.getAllByRole('listitem');
      expect(listItems).toHaveLength(2); // Current topic + 1 other

      expect(screen.getByText('Heart Health')).toBeInTheDocument();
      expect(screen.getByText('Mental Wellness')).toBeInTheDocument();
    });
  });

  describe('Client-side Randomization', () => {
    it('should use base topics initially before randomization', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      // Should render topics immediately (base topics)
      expect(screen.getAllByRole('listitem')).toHaveLength(5);
      expect(screen.getByText('Heart Health')).toBeInTheDocument();
    });

    it('should apply randomization after useEffect runs', async () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      // Wait for useEffect to complete
      await waitFor(() => {
        expect(screen.getAllByRole('listitem')).toHaveLength(5);
      });

      // Should still have the current topic
      expect(screen.getByText('Heart Health')).toBeInTheDocument();
    });

    it('should maintain current topic at the beginning after randomization', async () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      await waitFor(() => {
        const listItems = screen.getAllByRole('listitem');
        expect(listItems).toHaveLength(5);
      });

      // Current topic should still be present
      expect(screen.getByText('Heart Health')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA attributes', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      expect(screen.getByRole('list')).toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(5);
    });

    it('should have proper heading structure', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toHaveTextContent('More topics to explore');
    });

    it('should have descriptive aria-labels for topic links', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const heartHealthLink = screen.getByLabelText('Explore Heart Health health topics');
      expect(heartHealthLink).toBeInTheDocument();

      const mentalWellnessLink = screen.getByLabelText('Explore Mental Wellness health topics');
      expect(mentalWellnessLink).toBeInTheDocument();
    });

    it('should maintain semantic HTML structure', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const list = screen.getByRole('list');
      expect(list.tagName).toBe('DIV');

      const listItems = screen.getAllByRole('listitem');
      listItems.forEach((item) => {
        expect(item.tagName).toBe('DIV');
      });

      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading.tagName).toBe('H2');
    });

    it('should have proper link structure', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const links = screen.getAllByRole('link');
      links.forEach((link) => {
        expect(link).toHaveAttribute('href');
        expect(link).toHaveAttribute('aria-label');
      });
    });
  });

  describe('Responsive Design', () => {
    it('should apply responsive visibility classes', () => {
      const { container } = render(<MoreTopicsToExplore {...mockTopicsData} />);

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveClass('hidden', 'md:flex');
    });

    it('should apply responsive layout classes', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const topicsContainer = screen.getByRole('list');
      expect(topicsContainer).toHaveClass('flex', 'flex-wrap', 'gap-4');
    });
  });

  describe('Button Styling and Interaction', () => {
    it('should apply correct button base classes', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const buttonWrapper = screen.getAllByTestId('button-wrapper')[0];
      expect(buttonWrapper).toHaveClass(
        'rounded-full',
        'border-2',
        'border-primary-a3',
        'bg-primary-c1',
        'text-primary-a3',
        'min-h-[44px]',
        'touch-manipulation'
      );
    });

    it('should apply hover and focus states classes', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const buttonWrapper = screen.getAllByTestId('button-wrapper')[0];
      expect(buttonWrapper).toHaveClass(
        'hover:bg-primary-a3',
        'hover:text-primary-c1',
        'focus:bg-primary-a3',
        'focus:text-primary-c1',
        'focus-visible:outline-none',
        'focus-visible:ring-2'
      );
    });

    it('should apply transition classes', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      const buttonWrapper = screen.getAllByTestId('button-wrapper')[0];
      expect(buttonWrapper).toHaveClass('transition-all', 'duration-500', 'ease-in-out');
    });

    it('should render topic names correctly in buttons', () => {
      render(<MoreTopicsToExplore {...mockTopicsData} />);

      expect(screen.getByText('Heart Health')).toBeInTheDocument();
      expect(screen.getByText('Mental Wellness')).toBeInTheDocument();
      expect(screen.getByText('Nutrition')).toBeInTheDocument();
      expect(screen.getByText('Exercise & Fitness')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should handle topics with special characters in names', () => {
      const specialCharData: MoreTopicsToExploreProps = {
        fields: {
          data: {
            contextItem: {
              Topic: {
                name: "Women's Health & Wellness",
                Category: {
                  children: {
                    results: [
                      {
                        name: "Women's Health & Wellness",
                        url: { path: '/topics/womens-health-wellness' },
                      },
                      {
                        name: "Men's Health & Fitness",
                        url: { path: '/topics/mens-health-fitness' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      };

      render(<MoreTopicsToExplore {...specialCharData} />);

      expect(screen.getByText("Women's Health & Wellness")).toBeInTheDocument();
      expect(screen.getByText("Men's Health & Fitness")).toBeInTheDocument();
    });

    it('should handle topics with long names', () => {
      const longNameData: MoreTopicsToExploreProps = {
        fields: {
          data: {
            contextItem: {
              Topic: {
                name: 'Very Long Topic Name That Might Cause Layout Issues',
                Category: {
                  children: {
                    results: [
                      {
                        name: 'Very Long Topic Name That Might Cause Layout Issues',
                        url: { path: '/topics/very-long-topic-name' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      };

      render(<MoreTopicsToExplore {...longNameData} />);

      expect(
        screen.getByText('Very Long Topic Name That Might Cause Layout Issues')
      ).toBeInTheDocument();
    });

    it('should handle empty topic names gracefully', () => {
      const emptyNameData: MoreTopicsToExploreProps = {
        fields: {
          data: {
            contextItem: {
              Topic: {
                name: '',
                Category: {
                  children: {
                    results: [
                      {
                        name: 'Valid Topic',
                        url: { path: '/topics/valid-topic' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      };

      render(<MoreTopicsToExplore {...emptyNameData} />);

      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });
  });
});
