import { ComponentProps } from 'lib/component-props';

export interface VideoLinkValue {
  url?: string;
  href?: string;
  text?: string;
  linktype?: string;
  anchor?: string;
}

export interface PosterImageValue {
  src?: string;
  alt?: string;
  width?: string;
  height?: string;
}

export interface VideoPlayerFields {
  Titile?: {
    value?: string;
  };
  Description?: {
    value?: string;
  };
  VideoLink: {
    value?: VideoLinkValue;
  };
  PosterImage?: {
    value?: PosterImageValue;
  };
}

export interface VideoPlayerParams {
  AutoPlay?: string;
  Loop?: string;
  RenderingIdentifier?: string;
  styles?: string;
}

export type VideoPlayerProps = ComponentProps & {
  fields: VideoPlayerFields;
  params?: VideoPlayerParams;
};

export interface VideoPlayerState {
  isMounted: boolean;
  showPoster: boolean;
  playerReady: boolean;
}

export type VideoProvider = 'youtube' | 'vimeo' | 'html5';

export interface PlyrInstance {
  on: (event: string, callback: () => void) => void;
  play: () => Promise<void>;
  pause: () => void;
  destroy: () => void;
  [key: string]: unknown; // Allow for additional Plyr properties
}

// Type for the raw player object received from Plyr ref
export interface PlyrRefObject {
  plyr?: PlyrInstance;
  current?:
    | {
        plyr?: PlyrInstance;
      }
    | PlyrInstance;
  on?: (event: string, callback: () => void) => void;
  play?: () => Promise<void>;
  [key: string]: unknown;
}

export interface VideoPlayerHandlers {
  handlePlayClick: () => void;
  handlePlayerReady: (player: PlyrRefObject) => void;
}

export interface VideoIdExtractors {
  getYouTubeId: (url: string) => string | null;
  getVimeoId: (url: string) => string | null;
  getVideoSrc: () => string;
}
