/**
 * TypeScript interfaces for MoreTopicsToExplore component
 */

export interface TopicResult {
  name: string;
  url: {
    path: string;
  };
}

export interface MoreTopicsToExploreProps {
  fields?: {
    data?: {
      contextItem?: {
        name?: string;
        Topic?: {
          name?: string;
          Category?: {
            name?: string;
            children?: {
              results?: TopicResult[];
            };
          };
        };
      };
    };
  };
}
