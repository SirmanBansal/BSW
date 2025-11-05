import { JSX, useMemo, useState, useEffect } from 'react';
import { Button } from 'src/core/ui/button';
import { cn } from 'src/core/lib/utils';
import {
  MoreTopicsToExploreProps,
  TopicResult,
} from 'src/core/molecules/MoreTopicsToExplore/MoreTopicsToExplore.type';
import Link from 'next/link';

// Extract constants
const BUTTON_BASE_CLASSES = [
  'rounded-full border-2 border-primary-a3 bg-primary-c1 text-primary-a3',
  'hover:bg-primary-a3 hover:text-primary-c1 hover:border-primary-a3',
  'focus:bg-primary-a3 focus:text-primary-c1 focus:border-primary-a3',
  'active:bg-primary-a3-hover active:text-primary-c1 active:border-primary-a3-hover',
  'transition-all duration-500 ease-in-out',
  'font-sharp-sans-bold text-sm px-size-medium py-size-xsmall capitalize',
  'min-h-[44px] flex items-center justify-center touch-manipulation',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-interaction-focus focus-visible:ring-offset-2',
].join(' ');

// Simple interface for topic displ
// Static topic data for initial implementation

const MoreTopicsToExplore = ({ fields }: MoreTopicsToExploreProps): JSX.Element => {
  const [randomizedTopics, setRandomizedTopics] = useState<TopicResult[]>([]);

  // Get base topics without randomization for SSR
  const baseTopics = useMemo(() => {
    const results = fields?.data?.contextItem?.Topic?.Category?.children?.results;
    const currentTopicName = fields?.data?.contextItem?.Topic?.name;

    if (!results || !currentTopicName) return [];

    const currentTopic = results.find((result) => result.name === currentTopicName);
    const otherTopics = results.filter((result) => result.name !== currentTopicName).slice(0, 4);

    return currentTopic ? [currentTopic, ...otherTopics] : otherTopics;
  }, [fields?.data?.contextItem?.Topic]);

  // Randomize only on client side after hydration
  useEffect(() => {
    const results = fields?.data?.contextItem?.Topic?.Category?.children?.results;
    const currentTopicName = fields?.data?.contextItem?.Topic?.name;

    if (!results || !currentTopicName) return;

    const currentTopic = results.find((result) => result.name === currentTopicName);
    const otherTopics = results
      .filter((result) => result.name !== currentTopicName)
      .sort(() => Math.random() - 0.5) // Randomize only on client
      .slice(0, 4);

    const finalTopics = currentTopic ? [currentTopic, ...otherTopics] : otherTopics;
    setRandomizedTopics(finalTopics);
  }, [fields?.data?.contextItem?.Topic]);

  // Use randomized topics if available, otherwise use base topics
  const displayTopics = randomizedTopics.length > 0 ? randomizedTopics : baseTopics;

  return (
    <div
      className={cn(
        // 'container mx-auto px-4 py-size-large',
        'flex flex-col items-start gap-6 self-stretch',
        'hidden md:flex' // Hide below sm (640px) breakpoint
      )}
    >
      {/* Section Heading */}
      <h2 className="text-h2 font-sharp-sans-semibold text-foreground mb-0">
        More topics to explore
      </h2>

      {/* Topic Pill Buttons */}
      {displayTopics?.length > 0 && (
        <div className="flex flex-wrap gap-4" role="list">
          {displayTopics.map((topic) => (
            <div key={topic.name} role="listitem">
              <Button asChild variant="outline" size="default" className={cn(BUTTON_BASE_CLASSES)}>
                <Link
                  href={topic.url.path}
                  className=" h-full flex items-center justify-center text-center"
                  aria-label={`Explore ${topic.name} health topics`}
                >
                  {topic.name}
                </Link>
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Export the component
export const Default = MoreTopicsToExplore;
