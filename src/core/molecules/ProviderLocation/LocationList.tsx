import { JSX, useEffect, useRef, useState } from 'react';
import { useI18n } from 'next-localization';
import { LocationData } from './ProviderLocation.types';
import { useScrollHandler } from './hooks/useScrollHandler';
import { LocationCard } from './components/LocationCard';
import { HoursDialog } from './components/HoursDialog';
import { SCROLL_CONSTANTS, calculateTargetScrollPosition } from './utils/locationUtils';

interface LocationListProps {
  locations: LocationData[];
  providerName: string;
}

export const LocationList = ({ locations, providerName }: LocationListProps): JSX.Element => {
  const { t } = useI18n();
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [isHoursDialogOpen, setIsHoursDialogOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const {
    scrollPosition,
    setScrollPosition,
    isDragging,
    showScrollbar,
    handleScroll,
    handleMouseDown,
  } = useScrollHandler(contentRef as React.RefObject<HTMLDivElement>);

  const handleHoursClick = (locationId: string) => {
    setSelectedLocationId(locationId);
    setIsHoursDialogOpen(true);
  };

  // Ensure scrollbar state is computed as soon as content renders and whenever it changes
  useEffect(() => {
    // Run after paint to guarantee layout metrics are ready
    const id = requestAnimationFrame(() => handleScroll());
    return () => cancelAnimationFrame(id);
  }, [locations.length, handleScroll]);

  // Recompute on window resize
  useEffect(() => {
    const onResize = () => handleScroll();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [handleScroll]);

  // Recompute when the scroll container size/content changes (e.g., image loads)
  useEffect(() => {
    if (!contentRef.current || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => handleScroll());
    observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, [contentRef, handleScroll]);

  return (
    <div className="w-full md:w-1/2 content-stretch flex flex-col h-[352px] md:h-[424px] items-start relative">
      <div className="content-stretch flex gap-2 items-center relative w-full mb-6">
        <h2 className="basis-0 font-sharp-sans-semibold grow leading-none relative shrink-0 text-secondary-a1: text-2xl">
          {t('LocationsofProvider') || 'Locations of'} {providerName}
        </h2>
      </div>
      <div className="content-stretch flex gap-2 items-start relative w-full flex-1 overflow-hidden">
        <div
          className="w-full content-stretch flex flex-col gap-4 items-end relative h-full overflow-y-auto hide-scrollbar"
          ref={contentRef}
          onScroll={handleScroll}
        >
          {locations.map((location) => (
            <LocationCard
              key={location.locationID}
              location={location}
              onHoursClick={handleHoursClick}
            />
          ))}
        </div>
        {showScrollbar && (
          <div
            className="hidden md:flex bg-secondary-a5 box-border content-stretch flex-col items-center overflow-clip px-2 py-4 relative self-stretch shrink-0 w-6 cursor-pointer"
            onClick={(e) => {
              if (!contentRef.current) return;
              const trackRect = e.currentTarget.getBoundingClientRect();
              const clickPosition = e.clientY - trackRect.top - 16;
              const targetPosition = calculateTargetScrollPosition(
                clickPosition,
                scrollPosition,
                SCROLL_CONSTANTS.THUMB_MIDDLE,
                SCROLL_CONSTANTS.STEP_SIZE,
                SCROLL_CONSTANTS.TRACK_HEIGHT
              );

              if (contentRef.current) {
                const { scrollHeight, clientHeight } = contentRef.current;
                const contentScrollRange = scrollHeight - clientHeight;
                const scrollPercentage = targetPosition / SCROLL_CONSTANTS.TRACK_HEIGHT;
                contentRef.current.scrollTop = scrollPercentage * contentScrollRange;
                setScrollPosition(targetPosition);
              }
            }}
          >
            <div
              className="bg-primary-b2 h-10 rounded-md shadow-medium shrink-0 w-2 cursor-pointer"
              style={{
                transform: `translateY(${scrollPosition}px)`,
                transition: isDragging ? 'none' : 'transform 0.1s',
              }}
              onMouseDown={(e) => {
                e.stopPropagation();
                handleMouseDown(e);
              }}
            />
          </div>
        )}
      </div>

      <style jsx global>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {isHoursDialogOpen && selectedLocationId && (
        <HoursDialog
          location={locations.find((loc) => loc.locationID === selectedLocationId)!}
          onClose={() => setIsHoursDialogOpen(false)}
        />
      )}
    </div>
  );
};
