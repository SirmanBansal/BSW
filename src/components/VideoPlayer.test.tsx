import React from 'react';
import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { mockCn } from 'src/test-utils';
import { Default as VideoPlayer } from './VideoPlayer';
import type { VideoPlayerProps } from './VideoPlayer.types';

// Mock the VideoProvider
vi.mock('src/core/molecules/VideoPlayer/VideoProvider', () => ({
  getVideoProvider: vi.fn((url: string) => {
    if (!url) return 'html5';
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube';
    if (url.includes('vimeo.com')) return 'vimeo';
    return 'html5';
  }),
}));

let lastPlyrProps: any = null;
let mockPlayer: any = null;

// Mock plyr-react (dynamic import)
vi.mock('plyr-react', () => ({
  __esModule: true,
  default: React.forwardRef((props: any, ref: any) => {
    lastPlyrProps = props;

    // Create mock player instance
    mockPlayer = {
      on: vi.fn(),
      play: vi.fn().mockResolvedValue(undefined),
      pause: vi.fn(),
    };

    // Simulate onReady callback
    React.useEffect(() => {
      if (props.onReady) {
        props.onReady(mockPlayer);
      }
    }, [props.onReady]);

    // Assign ref
    if (ref) {
      if (typeof ref === 'function') {
        ref(mockPlayer);
      } else {
        ref.current = mockPlayer;
      }
    }

    return (
      <div
        data-testid="plyr-mock"
        data-source={JSON.stringify(props.source)}
        data-options={JSON.stringify(props.options)}
      />
    );
  }),
}));

const baseProps: VideoPlayerProps = {
  fields: {
    VideoLink: {
      value: { url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
    },
  },
  params: {
    styles: 'video-style',
    RenderingIdentifier: 'video-id',
  },
  rendering: {
    componentName: 'VideoPlayer',
    params: {
      styles: 'video-style',
      RenderingIdentifier: 'video-id',
    },
  } as any,
};

describe('VideoPlayer Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCn();
    lastPlyrProps = null;
    mockPlayer = null;
  });

  afterEach(() => {
    vi.resetModules();
  });

  describe('Basic Rendering', () => {
    it('renders without crashing with minimum props', async () => {
      render(<VideoPlayer {...baseProps} />);
      await waitFor(() => {
        expect(screen.getByTestId('plyr-mock')).toBeInTheDocument();
      });
    });

    it('displays error message when no video URL is provided', () => {
      const propsWithoutUrl = {
        ...baseProps,
        fields: {
          VideoLink: {
            value: {},
          },
        },
      };
      render(<VideoPlayer {...propsWithoutUrl} />);
      expect(screen.getByText('Error: No video URL provided')).toBeInTheDocument();
    });

    it('applies correct CSS classes and ID', async () => {
      render(<VideoPlayer {...baseProps} />);
      await waitFor(() => {
        const container = screen.getByTestId('plyr-mock').closest('.video-player-container');
        expect(container).toHaveClass('video-style');
        expect(container).toHaveAttribute('id', 'video-id');
      });
    });
  });

  describe('Video URL Handling', () => {
    it('handles YouTube URLs correctly', async () => {
      const youtubeProps = {
        ...baseProps,
        fields: {
          VideoLink: {
            value: { url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
          },
        },
      };
      render(<VideoPlayer {...youtubeProps} />);

      await waitFor(() => {
        const player = screen.getByTestId('plyr-mock');
        const sourceData = JSON.parse(player.getAttribute('data-source') || '{}');
        expect(sourceData.sources[0].src).toBe('dQw4w9WgXcQ');
        expect(sourceData.sources[0].provider).toBe('youtube');
      });
    });

    it('handles Vimeo URLs correctly', async () => {
      const vimeoProps = {
        ...baseProps,
        fields: {
          VideoLink: {
            value: { url: 'https://vimeo.com/736030099' },
          },
        },
      };
      render(<VideoPlayer {...vimeoProps} />);

      await waitFor(() => {
        const player = screen.getByTestId('plyr-mock');
        const sourceData = JSON.parse(player.getAttribute('data-source') || '{}');
        expect(sourceData.sources[0].src).toBe('736030099');
        expect(sourceData.sources[0].provider).toBe('vimeo');
      });
    });

    it('handles Vimeo video ID directly from href', async () => {
      const vimeoIdProps = {
        ...baseProps,
        fields: {
          VideoLink: {
            value: { href: '736030099' },
          },
        },
      };
      render(<VideoPlayer {...vimeoIdProps} />);

      await waitFor(() => {
        const player = screen.getByTestId('plyr-mock');
        const sourceData = JSON.parse(player.getAttribute('data-source') || '{}');
        expect(sourceData.sources[0].src).toBe('736030099');
      });
    });

    it('handles various YouTube URL formats', async () => {
      const testCases = [
        { url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', expected: 'dQw4w9WgXcQ' },
        { url: 'https://youtu.be/dQw4w9WgXcQ', expected: 'dQw4w9WgXcQ' },
        { url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', expected: 'dQw4w9WgXcQ' },
        { url: 'dQw4w9WgXcQ', expected: 'dQw4w9WgXcQ' }, // Direct ID
      ];

      for (const testCase of testCases) {
        const props = {
          ...baseProps,
          fields: {
            VideoLink: {
              value: { url: testCase.url },
            },
          },
        };
        const { unmount } = render(<VideoPlayer {...props} />);

        await waitFor(() => {
          const player = screen.getByTestId('plyr-mock');
          const sourceData = JSON.parse(player.getAttribute('data-source') || '{}');
          expect(sourceData.sources[0].src).toBe(testCase.expected);
        });

        unmount();
      }
    });
  });

  describe('Poster Image Functionality', () => {
    const posterProps = {
      ...baseProps,
      fields: {
        ...baseProps.fields,
        PosterImage: {
          value: {
            src: 'https://example.com/poster.jpg',
            alt: 'Video Poster',
            width: '1600',
            height: '550',
          },
        },
      },
    };

    it('displays poster image when provided', () => {
      render(<VideoPlayer {...posterProps} />);

      const posterImage = screen.getByAltText('Video Poster');
      expect(posterImage).toBeInTheDocument();
      expect(posterImage).toHaveAttribute('src', 'https://example.com/poster.jpg');
    });

    it('shows play button overlay on poster', () => {
      render(<VideoPlayer {...posterProps} />);

      const playButton = screen
        .getByRole('img', { name: 'Video Poster' })
        .closest('.video-poster-overlay');
      expect(playButton).toBeInTheDocument();
      expect(playButton).toHaveStyle('cursor: pointer');
    });

    it('hides poster and shows player when poster is clicked', async () => {
      render(<VideoPlayer {...posterProps} />);

      const posterOverlay = screen
        .getByRole('img', { name: 'Video Poster' })
        .closest('.video-poster-overlay');
      fireEvent.click(posterOverlay!);

      await waitFor(() => {
        expect(screen.queryByAltText('Video Poster')).not.toBeInTheDocument();
        expect(screen.getByTestId('plyr-mock')).toBeInTheDocument();
      });
    });

    it('uses default alt text when not provided', () => {
      const propsWithoutAlt = {
        ...posterProps,
        fields: {
          ...posterProps.fields,
          PosterImage: {
            value: {
              src: 'https://example.com/poster.jpg',
            },
          },
        },
      };
      render(<VideoPlayer {...propsWithoutAlt} />);

      const posterImage = screen.getByAltText('Video thumbnail');
      expect(posterImage).toBeInTheDocument();
    });
  });

  describe('Autoplay and Loop Functionality', () => {
    it('enables autoplay when AutoPlay param is "1"', async () => {
      const autoplayProps = {
        ...baseProps,
        params: {
          ...baseProps.params,
          AutoPlay: '1',
        },
      };
      render(<VideoPlayer {...autoplayProps} />);

      await waitFor(() => {
        const player = screen.getByTestId('plyr-mock');
        const options = JSON.parse(player.getAttribute('data-options') || '{}');
        expect(options.autoplay).toBe(true);
      });
    });

    it('enables loop when Loop param is "1"', async () => {
      const loopProps = {
        ...baseProps,
        params: {
          ...baseProps.params,
          Loop: '1',
        },
      };
      render(<VideoPlayer {...loopProps} />);

      await waitFor(() => {
        const player = screen.getByTestId('plyr-mock');
        const options = JSON.parse(player.getAttribute('data-options') || '{}');
        expect(options.loop.active).toBe(true);
      });
    });

    it('disables autoplay when poster image is present', async () => {
      const propsWithPosterAndAutoplay = {
        ...baseProps,
        fields: {
          ...baseProps.fields,
          PosterImage: {
            value: {
              src: 'https://example.com/poster.jpg',
            },
          },
        },
        params: {
          ...baseProps.params,
          AutoPlay: '1',
        },
      };
      render(<VideoPlayer {...propsWithPosterAndAutoplay} />);

      // Should show poster, not player initially
      expect(screen.getByAltText('Video thumbnail')).toBeInTheDocument();
      expect(screen.queryByTestId('plyr-mock')).not.toBeInTheDocument();
    });

    it('handles loop functionality in player events', async () => {
      const loopProps = {
        ...baseProps,
        params: {
          ...baseProps.params,
          Loop: '1',
        },
      };
      render(<VideoPlayer {...loopProps} />);

      await waitFor(() => {
        expect(mockPlayer).toBeTruthy();
        expect(mockPlayer.on).toHaveBeenCalledWith('ended', expect.any(Function));
      });
    });
  });

  describe('Title and Description Display', () => {
    const titleDescProps = {
      ...baseProps,
      fields: {
        ...baseProps.fields,
        Titile: {
          value: 'Test Video Title',
        },
        Description: {
          value: 'Test video description',
        },
      },
    };

    it('shows title and description when in carousel context', () => {
      const carouselProps = {
        ...titleDescProps,
        params: {
          ...titleDescProps.params,
          styles: 'carousel-item',
        },
      };
      render(<VideoPlayer {...carouselProps} />);

      expect(screen.getByText('Test Video Title')).toBeInTheDocument();
      expect(screen.getByText('Test video description')).toBeInTheDocument();
    });

    it('hides title and description when not in carousel context', () => {
      render(<VideoPlayer {...titleDescProps} />);

      expect(screen.queryByText('Test Video Title')).not.toBeInTheDocument();
      expect(screen.queryByText('Test video description')).not.toBeInTheDocument();
    });

    it('shows only title when description is not provided', () => {
      const titleOnlyProps = {
        ...baseProps,
        fields: {
          ...baseProps.fields,
          Titile: {
            value: 'Test Video Title',
          },
        },
        params: {
          ...baseProps.params,
          styles: 'carousel-item',
        },
      };
      render(<VideoPlayer {...titleOnlyProps} />);

      expect(screen.getByText('Test Video Title')).toBeInTheDocument();
      expect(screen.queryByText('Test video description')).not.toBeInTheDocument();
    });

    it('detects carousel context from RenderingIdentifier', () => {
      const carouselProps = {
        ...titleDescProps,
        params: {
          ...titleDescProps.params,
          RenderingIdentifier: 'carousel-video-123',
        },
      };
      render(<VideoPlayer {...carouselProps} />);

      expect(screen.getByText('Test Video Title')).toBeInTheDocument();
      expect(screen.getByText('Test video description')).toBeInTheDocument();
    });
  });

  describe('Player Configuration', () => {
    it('configures Vimeo player options correctly', async () => {
      const vimeoProps = {
        ...baseProps,
        fields: {
          VideoLink: {
            value: { url: 'https://vimeo.com/736030099' },
          },
        },
      };
      render(<VideoPlayer {...vimeoProps} />);

      await waitFor(() => {
        const player = screen.getByTestId('plyr-mock');
        const options = JSON.parse(player.getAttribute('data-options') || '{}');
        expect(options.vimeo).toEqual({
          responsive: true,
          byline: false,
          portrait: false,
          title: false,
          speed: true,
          transparent: false,
          dnt: false,
        });
      });
    });

    it('configures YouTube player options correctly', async () => {
      render(<VideoPlayer {...baseProps} />);

      await waitFor(() => {
        const player = screen.getByTestId('plyr-mock');
        const options = JSON.parse(player.getAttribute('data-options') || '{}');
        expect(options.youtube).toEqual({
          noCookie: true,
          rel: 0,
          showinfo: 0,
          iv_load_policy: 3,
          modestbranding: 1,
        });
      });
    });

    it('includes all required player controls', async () => {
      render(<VideoPlayer {...baseProps} />);

      await waitFor(() => {
        const player = screen.getByTestId('plyr-mock');
        const options = JSON.parse(player.getAttribute('data-options') || '{}');
        expect(options.controls).toEqual([
          'play-large',
          'play',
          'progress',
          'current-time',
          'mute',
          'volume',
          'fullscreen',
        ]);
      });
    });

    it('sets clickToPlay option', async () => {
      render(<VideoPlayer {...baseProps} />);

      await waitFor(() => {
        const player = screen.getByTestId('plyr-mock');
        const options = JSON.parse(player.getAttribute('data-options') || '{}');
        expect(options.clickToPlay).toBe(true);
      });
    });
  });

  describe('Player Event Handling', () => {
    it('sets up player event listeners on ready', async () => {
      render(<VideoPlayer {...baseProps} />);

      await waitFor(() => {
        expect(mockPlayer).toBeTruthy();
        expect(mockPlayer.on).toHaveBeenCalledWith('play', expect.any(Function));
        expect(mockPlayer.on).toHaveBeenCalledWith('pause', expect.any(Function));
        expect(mockPlayer.on).toHaveBeenCalledWith('ended', expect.any(Function));
      });
    });

    it('attempts autoplay when enabled and no poster', async () => {
      const autoplayProps = {
        ...baseProps,
        params: {
          ...baseProps.params,
          AutoPlay: '1',
        },
      };
      render(<VideoPlayer {...autoplayProps} />);

      await waitFor(() => {
        expect(mockPlayer).toBeTruthy();
      });

      // Wait for the setTimeout in handlePlayerReady
      await new Promise((resolve) => setTimeout(resolve, 150));

      expect(mockPlayer.play).toHaveBeenCalled();
    });
  });

  describe('Error Handling', () => {
    it('handles missing VideoLink field gracefully', () => {
      const propsWithoutVideoLink = {
        ...baseProps,
        fields: {},
      };
      render(<VideoPlayer {...propsWithoutVideoLink} />);
      expect(screen.getByText('Error: No video URL provided')).toBeInTheDocument();
    });

    it('handles empty VideoLink value gracefully', () => {
      const propsWithEmptyVideoLink = {
        ...baseProps,
        fields: {
          VideoLink: {
            value: {},
          },
        },
      };
      render(<VideoPlayer {...propsWithEmptyVideoLink} />);
      expect(screen.getByText('Error: No video URL provided')).toBeInTheDocument();
    });

    it('handles null VideoLink value gracefully', () => {
      const propsWithNullVideoLink = {
        ...baseProps,
        fields: {
          VideoLink: {
            value: null as any,
          },
        },
      };
      render(<VideoPlayer {...propsWithNullVideoLink} />);
      expect(screen.getByText('Error: No video URL provided')).toBeInTheDocument();
    });

    it('handles missing params gracefully', async () => {
      const propsWithoutParams = {
        ...baseProps,
        params: undefined,
      };
      render(<VideoPlayer {...propsWithoutParams} />);

      await waitFor(() => {
        expect(screen.getByTestId('plyr-mock')).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility and UX', () => {
    it('provides proper alt text for poster images', () => {
      const posterProps = {
        ...baseProps,
        fields: {
          ...baseProps.fields,
          PosterImage: {
            value: {
              src: 'https://example.com/poster.jpg',
              alt: 'Custom Alt Text',
            },
          },
        },
      };
      render(<VideoPlayer {...posterProps} />);

      const posterImage = screen.getByAltText('Custom Alt Text');
      expect(posterImage).toBeInTheDocument();
    });

    it('shows hover effect on play button', () => {
      const posterProps = {
        ...baseProps,
        fields: {
          ...baseProps.fields,
          PosterImage: {
            value: {
              src: 'https://example.com/poster.jpg',
            },
          },
        },
      };
      render(<VideoPlayer {...posterProps} />);

      const playButton = screen.getByRole('img').parentElement?.querySelector('.video-play-button');
      expect(playButton).toBeInTheDocument();
    });

    it('maintains aspect ratio with proper CSS classes', async () => {
      render(<VideoPlayer {...baseProps} />);

      await waitFor(() => {
        const container = screen.getByTestId('plyr-mock').closest('.video-player-wrapper');
        expect(container).toBeInTheDocument();
      });
    });
  });

  describe('SSR Safety', () => {
    it('does not render Plyr until mounted', async () => {
      // The component should handle SSR by not rendering Plyr immediately
      render(<VideoPlayer {...baseProps} />);

      // Should eventually render after mount
      await waitFor(() => {
        expect(screen.getByTestId('plyr-mock')).toBeInTheDocument();
      });
    });
  });
});
