import { JSX, useEffect, useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import 'plyr-react/plyr.css';
import { getVideoProvider } from 'src/core/molecules/VideoPlayer/VideoProvider';
import { VideoPlayerProps, VideoIdExtractors, PlyrRefObject } from './VideoPlayer.types';

const Plyr = dynamic(() => import('plyr-react'), { ssr: false });

// Re-export types for external use
export type { VideoPlayerProps, VideoPlayerFields, VideoPlayerParams } from './VideoPlayer.types';

export const Default = (props: VideoPlayerProps): JSX.Element => {
  const id = props.params?.RenderingIdentifier;
  const videoUrl = props.fields?.VideoLink?.value?.url || props.fields?.VideoLink?.value?.href;
  const posterImage = props.fields?.PosterImage?.value;
  const title = props.fields?.Titile?.value;
  const description = props.fields?.Description?.value;
  const autoPlay = props.params?.AutoPlay === '1';
  const loop = props.params?.Loop === '1';

  const provider = getVideoProvider(videoUrl || '');
  const [isMounted, setIsMounted] = useState(false);
  const [showPoster, setShowPoster] = useState(!!posterImage?.src && !autoPlay);
  const [playerReady, setPlayerReady] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const [isInsideCarousel, setIsInsideCarousel] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const playerRef = useRef<any>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Effect to detect if component is inside a carousel
  useEffect(() => {
    if (!isMounted) return;

    const checkCarouselPresence = () => {
      // Guard clause: ensure document is ready
      if (typeof document === 'undefined' || !document.querySelector) {
        return;
      }

      let carouselExists = null;
      let allCarousels: NodeListOf<Element> | Element[] = [];

      try {
        // First, check if carouselComponent class exists anywhere on the page
        carouselExists = document.querySelector('.carouselComponent');
        allCarousels = document.querySelectorAll('.carouselComponent');
      } catch (error) {
        console.error('Error in carousel detection:', error);
        setIsInsideCarousel(false);
        return;
      }

      if (!carouselExists) {
        setIsInsideCarousel(false);
        return;
      }

      // If carousel exists, check if this component is inside it
      if (id) {
        // Method 1: Use component ID if available
        try {
          const componentElement = document.getElementById(id);

          if (componentElement) {
            // Traverse up the DOM tree to find a parent with carouselComponent class
            let parent = componentElement.parentElement;
            let level = 0;
            while (parent && level < 20) {
              // Limit traversal to prevent infinite loops
              try {
                if (parent.classList && parent.classList.contains('carouselComponent')) {
                  setIsInsideCarousel(true);
                  return;
                }
              } catch (error) {
                console.error('Error checking parent element:', error);
                break;
              }
              parent = parent.parentElement;
              level++;
            }
          } else {
            // Alternative approach: check if any carousel contains an element with this ID
            try {
              for (const carousel of allCarousels) {
                if (carousel && carousel.querySelector) {
                  const foundInCarousel = carousel.querySelector(`#${id}`);
                  if (foundInCarousel) {
                    setIsInsideCarousel(true);
                    return;
                  }
                }
              }
            } catch (error) {
              console.error('Error in alternative search:', error);
            }
          }
        } catch (error) {
          console.error('Error in ID-based detection:', error);
        }
      } else {
        // Method 2: When no ID is available, use the container ref
        try {
          if (containerRef.current) {
            let parent = containerRef.current.parentElement;
            let level = 0;

            while (parent && level < 20) {
              try {
                if (parent.classList && parent.classList.contains('carouselComponent')) {
                  setIsInsideCarousel(true);
                  return;
                }
              } catch (error) {
                console.error('Error checking parent via ref:', error);
                break;
              }
              parent = parent.parentElement;
              level++;
            }
          }
        } catch (error) {
          console.error('Error in ref-based detection:', error);
        }
        setIsInsideCarousel(false);
      }

      setIsInsideCarousel(false);
    };

    // Check multiple times with increasing delays to handle DOM rendering
    checkCarouselPresence();
    const timer1 = setTimeout(checkCarouselPresence, 100);
    const timer2 = setTimeout(checkCarouselPresence, 500);
    const timer3 = setTimeout(checkCarouselPresence, 1000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [isMounted, id]);

  // Effect to handle player initialization after mount
  useEffect(() => {
    if (isMounted && (!showPoster || !posterImage?.src)) {
      // Give Plyr some time to initialize
      const timer = setTimeout(() => {
        if (playerRef.current && typeof playerRef.current.on === 'function') {
          // Player already initialized
        }
      }, 200);

      return () => clearTimeout(timer);
    }
    return undefined;
  }, [isMounted, showPoster, posterImage?.src]);

  // Effect to handle autoplay when player is ready
  useEffect(() => {
    if (autoPlay && playerReady && !showPoster) {
      const timer = setTimeout(() => {
        if (useFallback && videoRef.current) {
          videoRef.current.play().catch(() => {
            // Fallback autoplay failed
          });
        } else if (playerRef.current && typeof playerRef.current.play === 'function') {
          playerRef.current.play().catch(() => {
            // Plyr autoplay failed
          });
        }
      }, 500);

      return () => clearTimeout(timer);
    }
    return undefined;
  }, [autoPlay, playerReady, showPoster, useFallback]);

  if (!videoUrl) {
    return <div className="video-player-error">Error: No video URL provided</div>;
  }

  // Validate video URL format
  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      // Check if it might be a video ID
      return /^[a-zA-Z0-9_-]+$/.test(url);
    }
  };

  if (!isValidUrl(videoUrl)) {
    return <div className="video-player-error">Error: Invalid video URL format</div>;
  }

  // Enhanced video ID extraction functions
  const getYouTubeId: VideoIdExtractors['getYouTubeId'] = (url: string): string | null => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /youtube\.com\/v\/([^&\n?#]+)/,
      /youtube\.com\/watch\?.*v=([^&\n?#]+)/,
      /(?:youtube\.com\/.*[?&]v=)([^&\n?#]+)/, // Additional pattern for complex URLs
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }

    // If it's just a video ID
    if (/^[a-zA-Z0-9_-]{11}$/.test(url)) {
      return url;
    }

    return null;
  };

  const getVimeoId: VideoIdExtractors['getVimeoId'] = (url: string): string | null => {
    const patterns = [/(?:vimeo\.com\/(?:video\/)?)(\d+)/, /player\.vimeo\.com\/video\/(\d+)/];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }

    // If it's just a video ID
    if (/^\d+$/.test(url)) {
      return url;
    }

    return null;
  };

  const getVideoSrc: VideoIdExtractors['getVideoSrc'] = (): string => {
    if (provider === 'youtube') {
      const youtubeId = getYouTubeId(videoUrl);
      // Return the ID for Plyr to handle, or full URL if it's a direct video file
      return youtubeId || videoUrl;
    } else if (provider === 'vimeo') {
      const vimeoId = getVimeoId(videoUrl);
      // Return the ID for Plyr to handle, or full URL if it's a direct video file
      return vimeoId || videoUrl;
    }
    // For html5 provider, return the full URL as-is
    // This handles direct video URLs like .mp4, .webm, etc.
    return videoUrl;
  };

  const getEmbedUrl = (src: string, provider: string, autoplay: boolean, loop: boolean): string => {
    if (provider === 'youtube') {
      const videoId = getYouTubeId(src) || src;
      const params = new URLSearchParams({
        autoplay: autoplay ? '1' : '0',
        loop: loop ? '1' : '0',
        mute: autoplay ? '1' : '0',
        rel: '0',
        modestbranding: '1',
      });
      if (loop) {
        params.set('playlist', videoId);
      }
      return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
    } else if (provider === 'vimeo') {
      const videoId = getVimeoId(src) || src;
      const params = new URLSearchParams({
        autoplay: autoplay ? '1' : '0',
        loop: loop ? '1' : '0',
        muted: autoplay ? '1' : '0',
        byline: '0',
        portrait: '0',
        title: '0',
      });
      return `https://player.vimeo.com/video/${videoId}?${params.toString()}`;
    }
    return src;
  };

  const handlePlayClick = () => {
    setShowPoster(false);

    // Wait for player to be ready and then try to play
    const tryPlay = () => {
      if (useFallback) {
        if (provider === 'html5' && videoRef.current) {
          videoRef.current.play().catch(() => {
            // Fallback video play failed
          });
        } else if (provider !== 'html5') {
          // For YouTube/Vimeo iframes, we need to reload the iframe with autoplay enabled
          const iframe = document.querySelector('iframe');
          if (iframe) {
            iframe.src = getEmbedUrl(videoSrc, provider, true, loop);
          }
        }
      } else if (playerReady && playerRef.current && typeof playerRef.current.play === 'function') {
        playerRef.current.play().catch(() => {
          // Plyr play failed
        });
      } else {
        // If player not ready, wait a bit more
        setTimeout(tryPlay, 200);
      }
    };

    // Give a bit more time for the video to become visible and ready
    setTimeout(tryPlay, 300);
  };

  const handlePlayerReady = (player: PlyrRefObject) => {
    try {
      // Wait for Plyr to be properly initialized
      const checkPlyrInstance = (attempts = 0) => {
        if (attempts > 5) {
          console.warn('Plyr failed to initialize, falling back to native video');
          // Add a small delay to ensure proper cleanup before switching to fallback
          setTimeout(() => {
            setUseFallback(true);
            setPlayerReady(true);
          }, 100);
          return;
        }

        // Try different ways to access the Plyr instance
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let plyrInstance: any = null;

        if (player?.plyr) {
          plyrInstance = player.plyr;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } else if (player?.current && typeof (player.current as any)?.plyr !== 'undefined') {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          plyrInstance = (player.current as any).plyr;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } else if (typeof (player as any)?.on === 'function') {
          plyrInstance = player;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } else if (player?.current && typeof (player.current as any).on === 'function') {
          plyrInstance = player.current;
        }

        if (!plyrInstance || typeof plyrInstance.on !== 'function') {
          setTimeout(() => checkPlyrInstance(attempts + 1), 200);
          return;
        }
        playerRef.current = plyrInstance;
        setPlayerReady(true);

        // Set up event listeners
        try {
          plyrInstance.on('play', () => {
            setShowPoster(false);
          });

          plyrInstance.on('ended', () => {
            if (loop) {
              plyrInstance.play();
            }
          });

          // Handle autoplay when player is ready and no poster is showing
          if (autoPlay && !showPoster) {
            setTimeout(() => {
              plyrInstance.play().catch(() => {
                // Autoplay failed, which is expected in many browsers
              });
            }, 200);
          }
        } catch (error) {
          console.error('Error setting up Plyr event listeners:', error);
        }
      };

      // Start checking for Plyr instance
      checkPlyrInstance();
    } catch (error) {
      console.error('Error in handlePlayerReady:', error);
      // Add delay to prevent DOM conflicts
      setTimeout(() => {
        setUseFallback(true);
        setPlayerReady(true);
      }, 100);
    }
  };

  const videoSrc = getVideoSrc();

  // Check if component is inside a carousel
  // Only show title/description when VideoPlayer is actually inside a carousel component
  const shouldShowTitleDescription = isInsideCarousel;

  return (
    <div
      ref={containerRef}
      className={`video-player-container ${props.params?.styles || ''}`}
      id={id ? id : undefined}
    >
      <div className="video-player-wrapper">
        {/* Poster Image Overlay */}
        {showPoster && posterImage?.src && (
          <div className="video-poster-overlay" onClick={handlePlayClick}>
            <img
              src={posterImage.src}
              alt={posterImage.alt || 'Video thumbnail'}
              className="video-poster-image"
            />
            <div className="video-play-button">
              <svg
                width="80"
                height="80"
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="40" cy="40" r="40" fill="rgba(0,0,0,0.7)" />
                <polygon points="32,25 32,55 55,40" fill="white" />
              </svg>
            </div>
          </div>
        )}

        {/* Video Player */}
        {isMounted && (!showPoster || !posterImage?.src) && (
          <div key={useFallback ? 'fallback' : 'plyr'} className="video-player-wrapper">
            {useFallback ? (
              /* Fallback to native HTML5 video or iframe */
              provider === 'html5' ? (
                <video
                  key="fallback-video"
                  ref={videoRef}
                  controls
                  autoPlay={autoPlay}
                  loop={loop}
                  muted={autoPlay}
                  poster={posterImage?.src}
                  style={{ width: '100%', height: 'auto' }}
                  onPlay={() => setShowPoster(false)}
                  onEnded={() => {
                    if (loop && videoRef.current) {
                      videoRef.current.play();
                    }
                  }}
                >
                  <source src={videoSrc} type="video/mp4" />
                </video>
              ) : (
                /* For YouTube/Vimeo, create iframe */
                <div
                  key="fallback-iframe"
                  style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}
                >
                  <iframe
                    src={getEmbedUrl(videoSrc, provider, autoPlay, loop)}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      border: 'none',
                    }}
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />
                </div>
              )
            ) : (
              /* Try to use Plyr */
              <Plyr
                key="plyr-player"
                ref={(ref) => {
                  if (ref) {
                    // Use a longer delay to ensure Plyr is fully initialized
                    setTimeout(() => handlePlayerReady(ref as unknown as PlyrRefObject), 500);
                  }
                }}
                source={{
                  type: 'video',
                  sources: [
                    {
                      src: videoSrc,
                      provider: provider,
                    },
                  ],
                  poster: !showPoster && posterImage?.src ? posterImage.src : undefined,
                }}
                options={{
                  controls: [
                    'play-large',
                    'play',
                    'progress',
                    'current-time',
                    'mute',
                    'volume',
                    'fullscreen',
                  ],
                  clickToPlay: true,
                  autoplay: autoPlay, // Enable autoplay based on configuration regardless of poster
                  loop: { active: loop },
                  muted: autoPlay, // Mute by default when autoplay is enabled (helps with browser policies)
                  vimeo: {
                    responsive: true,
                    byline: false,
                    portrait: false,
                    title: false,
                    speed: true,
                    transparent: false,
                    dnt: false,
                    autopause: false, // Prevent auto-pause when scrolling
                  },
                  youtube: {
                    noCookie: true,
                    rel: 0,
                    showinfo: 0,
                    iv_load_policy: 3,
                    modestbranding: 1,
                    autoplay: autoPlay ? 1 : 0, // YouTube-specific autoplay parameter
                  },
                }}
              />
            )}
          </div>
        )}
      </div>

      {/* Title and Description - show only when VideoPlayer is inside carousel */}
      {shouldShowTitleDescription && (title || description) && (
        <div className="video-player-info">
          {title && (
            <h3 className="video-player-title text-center mt-4 mb-3 text-lg font-sharp-sans-semibold leading-7 text-primary-a2">
              {title}
            </h3>
          )}
          {description && (
            <div
              className="video-player-description text-center text-base font-sharp-sans-semibold leading-6 text-secondary-a2"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Default;
