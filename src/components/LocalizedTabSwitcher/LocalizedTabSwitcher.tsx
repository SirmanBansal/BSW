import React, { useEffect, useState, useRef } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from 'src/core/ui/accordion';
import { Text, RichText } from '@sitecore-content-sdk/nextjs';
import { LocalizedTabSwitcherProps } from './types';
import { cn } from 'src/core/lib/utils';
import { useScrollHandler } from './hooks/useScrollHandler';

const LocalizedTabSwitcher = (props: LocalizedTabSwitcherProps) => {
  const { fields, params } = props;
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  const tabs = fields?.data?.item?.children?.results || [];
  const isVertical = params?.styles?.includes('vertical');
  const id = params?.RenderingIdentifier;

  // Refs for scrollable content
  const verticalContentRef = useRef<HTMLDivElement>(null);
  const horizontalContentRef = useRef<HTMLDivElement>(null);
  const verticalTrackRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  // Scroll handlers for both orientations
  const verticalScroll = useScrollHandler(verticalContentRef, {
    orientation: 'vertical',
    trackRef: verticalTrackRef,
  });

  const horizontalScroll = useScrollHandler(horizontalContentRef, {
    orientation: 'horizontal',
    trackRef: horizontalTrackRef,
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 992);
    };

    checkMobile();
    setMounted(true);
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Initialize scrollbar state for vertical tabs
  useEffect(() => {
    if (!isVertical || isMobile || !mounted) return;

    // Multiple checks to ensure content is loaded
    const timer = setTimeout(() => {
      verticalScroll.handleScroll();
    }, 100);

    const id = requestAnimationFrame(() => {
      verticalScroll.handleScroll();
    });

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(id);
    };
  }, [tabs.length, verticalScroll.handleScroll, isVertical, isMobile, mounted]);

  // Initialize scrollbar state for horizontal tabs
  useEffect(() => {
    if (isVertical || isMobile || !mounted) return;

    // Multiple checks to ensure content is loaded
    const timer = setTimeout(() => {
      horizontalScroll.handleScroll();
    }, 100);

    const id = requestAnimationFrame(() => {
      horizontalScroll.handleScroll();
    });

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(id);
    };
  }, [tabs.length, horizontalScroll.handleScroll, isVertical, isMobile, mounted]);

  // Handle window resize for both orientations
  useEffect(() => {
    const onResize = () => {
      if (isVertical) {
        verticalScroll.handleScroll();
      } else {
        horizontalScroll.handleScroll();
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isVertical, verticalScroll.handleScroll, horizontalScroll.handleScroll]);

  // Recompute when content size changes (e.g., images load) for vertical
  useEffect(() => {
    if (
      !verticalContentRef.current ||
      typeof ResizeObserver === 'undefined' ||
      !isVertical ||
      isMobile
    )
      return;
    const observer = new ResizeObserver(() => verticalScroll.handleScroll());
    observer.observe(verticalContentRef.current);
    return () => observer.disconnect();
  }, [verticalContentRef, verticalScroll.handleScroll, isVertical, isMobile]);

  // Recompute when content size changes (e.g., images load) for horizontal
  useEffect(() => {
    if (
      !horizontalContentRef.current ||
      typeof ResizeObserver === 'undefined' ||
      isVertical ||
      isMobile
    )
      return;
    const observer = new ResizeObserver(() => horizontalScroll.handleScroll());
    observer.observe(horizontalContentRef.current);
    return () => observer.disconnect();
  }, [horizontalContentRef, horizontalScroll.handleScroll, isVertical, isMobile]);

  if (!mounted) return <div />;

  // Mobile Accordion View (< 992px)
  if (isMobile) {
    return (
      <div className={cn('bsw-container mx-auto py-8', params?.styles)} id={id}>
        <Accordion type="single" collapsible defaultValue="item-0" className="w-full font-satoshi">
          {tabs.map((tab, index) => {
            const isFirst = index === 0;
            const isLast = index === tabs.length - 1;
            const isOnlyItem = tabs.length === 1;

            return (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className={`border border-secondary-a4 p-4 hover:border-primary-b2 hover:bg-secondary-b2 hover:cursor-pointer focus:rounded-md focus:bg-transparent focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)] transition-all duration-200 group ${
                  isOnlyItem ? 'rounded-lg' : ''
                } ${!isOnlyItem && isFirst ? 'rounded-t-lg' : ''} ${
                  !isOnlyItem && isLast ? 'rounded-b-lg border-t-0' : ''
                } ${!isOnlyItem && !isFirst && !isLast ? 'border-t-0' : ''}`}
              >
                <AccordionTrigger className="text-sm font-sharp-sans-bold group-hover:underline group-hover:text-primary-a2 text-primary-a3 group">
                  <Text field={tab?.TabLabel?.jsonValue} />
                </AccordionTrigger>
                <AccordionContent>
                  <div className="transition-all duration-200 ease-in-out">
                    <h3 className="text-[20px] font-sharp-sans-semibold leading-7 text-secondary-a2 mb-4 text-primary-a2">
                      <Text field={tab?.TabHeading?.jsonValue} />
                    </h3>
                    <div className="[&_p]:text-sm [&_p]:font-semibold [&_p]:!font-sharp-sans [&_p]:text-primary-a2 [&_p]:leading-5 [&_p]:mt-4 [&_div]:text-sm [&_div]:font-semibold [&_div]:!font-sharp-sans [&_div]:text-primary-a2 [&_div]:leading-5 [&_div]:mt-4 [&_p]:!text-secondary-a2">
                      <RichText
                        field={tab?.TabDescription?.jsonValue}
                        className="[&_.ck-content_p_span_span]:!font-family-[var(--font-sharp-sans-semibold),_sans-serif] [&_.ck-content_p_span_span]:!font-sharp-sans-semibold [&_.ck-content_p_span_span]:!text-secondary-a2"
                      />
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    );
  }

  // Desktop View (≥ 992px)
  return (
    <>
      <style jsx global>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div className={cn('bsw-container mx-auto py-8', params?.styles)} id={id}>
        <Tabs.Root
          defaultValue="item-0"
          orientation={isVertical ? 'vertical' : 'horizontal'}
          className={cn('w-full', isVertical ? 'flex' : 'flex flex-col')}
        >
          {isVertical ? (
            <div className="w-1/4 flex relative h-[424px]">
              {verticalScroll.showScrollbar && (
                <div
                  ref={verticalTrackRef}
                  className="bg-secondary-a5 flex flex-col items-center py-4 px-2 w-6 cursor-pointer shrink-0"
                  onClick={(e) => {
                    if (!verticalContentRef.current) return;
                    const trackRect = e.currentTarget.getBoundingClientRect();
                    const clickPosition = e.clientY - trackRect.top - 16;
                    const targetPosition = verticalScroll.calculateTargetScrollPosition(
                      clickPosition,
                      verticalScroll.scrollPosition,
                      verticalScroll.SCROLL_CONSTANTS.THUMB_MIDDLE,
                      verticalScroll.SCROLL_CONSTANTS.STEP_SIZE,
                      verticalScroll.SCROLL_CONSTANTS.TRACK_HEIGHT
                    );

                    if (verticalContentRef.current) {
                      const { scrollHeight, clientHeight } = verticalContentRef.current;
                      const contentScrollRange = scrollHeight - clientHeight;
                      const scrollPercentage =
                        targetPosition / verticalScroll.SCROLL_CONSTANTS.TRACK_HEIGHT;
                      verticalContentRef.current.scrollTop = scrollPercentage * contentScrollRange;
                      verticalScroll.setScrollPosition(targetPosition);
                    }
                  }}
                >
                  <div
                    className="bg-primary-b2 h-10 rounded-md shadow-medium shrink-0 w-2 cursor-pointer"
                    style={{
                      transform: `translateY(${verticalScroll.scrollPosition}px)`,
                      transition: verticalScroll.isDragging ? 'none' : 'transform 0.1s',
                      userSelect: 'none',
                    }}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      verticalScroll.handleMouseDown(e);
                    }}
                  />
                </div>
              )}
              <Tabs.List
                ref={verticalContentRef}
                aria-orientation="vertical"
                className="flex flex-col bg-white h-full overflow-y-auto hide-scrollbar flex-1"
                onScroll={verticalScroll.handleScroll}
              >
                {tabs.map((tab, index) => (
                  <Tabs.Trigger
                    key={index}
                    value={`item-${index}`}
                    className={cn(
                      'text-sm leading-5 font-sharp-sans-bold transition-colors',
                      'text-primary-a3 hover:text-secondary-a1',
                      'relative',
                      'text-left px-4 py-3 w-full flex items-start break-words',
                      'transition-none data-[state=inactive]:hover:border data-[state=inactive]:hover:border-primary-b2 data-[state=inactive]:hover:bg-secondary-b2',
                      'after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px]',
                      'after:bg-gradient-to-r after:from-primary-b2 after:via-primary-b2 after:to-secondary-b2',
                      'after:opacity-0 data-[state=active]:after:opacity-100',
                      'underline decoration-white hover:decoration-current data-[state=active]:decoration-current data-[state=active]:text-primary-a2 data-[state=active]:bg-section-light'
                    )}
                  >
                    <Text field={tab?.TabLabel?.jsonValue} />
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
            </div>
          ) : (
            <div className="w-full flex flex-col gap-2 items-start relative overflow-hidden">
              <Tabs.List
                ref={horizontalContentRef}
                aria-orientation="horizontal"
                className="flex flex-row bg-white w-full overflow-x-auto hide-scrollbar"
                onScroll={horizontalScroll.handleScroll}
              >
                {tabs.map((tab, index) => (
                  <Tabs.Trigger
                    key={index}
                    value={`item-${index}`}
                    className={cn(
                      'text-sm leading-5 font-sharp-sans-bold transition-colors',
                      'text-primary-a3 hover:text-secondary-a1',
                      'relative',
                      'text-left px-4 min-h-[50px] min-w-[150px] max-w-[250px] flex items-center',
                      'transition-none data-[state=inactive]:hover:border data-[state=inactive]:hover:border-primary-b2 data-[state=inactive]:hover:bg-secondary-b2',
                      'underline decoration-white hover:decoration-current data-[state=active]:decoration-current hover:text-secondary-a1',
                      'after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px]',
                      'after:bg-gradient-to-r after:from-primary-b2 after:via-primary-b2 after:to-secondary-b2',
                      'after:opacity-0 data-[state=active]:after:opacity-100',
                      'data-[state=active]:text-primary-a2 data-[state=active]:bg-section-light'
                    )}
                  >
                    <Text field={tab?.TabLabel?.jsonValue} />
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              {horizontalScroll.showScrollbar && (
                <div
                  ref={horizontalTrackRef}
                  className="bg-secondary-a5 box-border flex items-center overflow-clip py-2 px-4 relative w-full h-6 cursor-pointer"
                  onClick={(e) => {
                    if (!horizontalContentRef.current) return;
                    const trackRect = e.currentTarget.getBoundingClientRect();
                    const clickPosition = e.clientX - trackRect.left - 16;
                    const targetPosition = horizontalScroll.calculateTargetScrollPosition(
                      clickPosition,
                      horizontalScroll.scrollPosition,
                      horizontalScroll.SCROLL_CONSTANTS.THUMB_MIDDLE,
                      horizontalScroll.SCROLL_CONSTANTS.STEP_SIZE,
                      horizontalScroll.SCROLL_CONSTANTS.TRACK_WIDTH
                    );

                    if (horizontalContentRef.current) {
                      const { scrollWidth, clientWidth } = horizontalContentRef.current;
                      const contentScrollRange = scrollWidth - clientWidth;
                      const scrollPercentage =
                        targetPosition / horizontalScroll.SCROLL_CONSTANTS.TRACK_WIDTH;
                      horizontalContentRef.current.scrollLeft =
                        scrollPercentage * contentScrollRange;
                      horizontalScroll.setScrollPosition(targetPosition);
                    }
                  }}
                >
                  <div
                    className="bg-primary-b2 w-10 rounded-md shadow-medium shrink-0 h-2 cursor-pointer"
                    style={{
                      transform: `translateX(${horizontalScroll.scrollPosition}px)`,
                      transition: horizontalScroll.isDragging ? 'none' : 'transform 0.1s',
                      userSelect: 'none',
                    }}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      horizontalScroll.handleMouseDown(e);
                    }}
                  />
                </div>
              )}
            </div>
          )}
          <div className={cn(isVertical ? 'w-3/4 h-[424px]' : 'w-full')}>
            {tabs.map((tab, index) => (
              <Tabs.Content
                key={index}
                value={`item-${index}`}
                className={cn(
                  'bg-section-light p-size-xlarge mt-0',
                  isVertical ? 'h-[424px] overflow-y-auto' : 'min-h-[184px]'
                )}
              >
                <h3 className="text-[20px] font-sharp-sans-semibold leading-7 text-primary-a2 mb-4">
                  <Text field={tab?.TabHeading?.jsonValue} />
                </h3>
                <div className="[&_p]:font-sharp-sans-semibold [&_p]:text-secondary-a2 [&_p]:text-base [&_p]:!leading-[24px] [&_.ck-content_p_span_span]:!font-sharp-sans-semibold [&_.ck-content_p_span]:!font-sharp-sans-semibold [&_p_span_span]:!font-sharp-sans-semibold [&_p_span]:!font-sharp-sans-semibold [&_span]:!font-sharp-sans-semibold [&_p]:!text-secondary-a2">
                  <RichText
                    field={tab?.TabDescription?.jsonValue}
                    className="[&_.ck-content]:!font-sharp-sans-semibold [&_.ck-content_p]:!font-sharp-sans-semibold [&_.ck-content_p_span]:!font-sharp-sans-semibold [&_.ck-content_p_span_span]:!font-sharp-sans-semibold [&_.ck-content_p_span_span]:![color:var(--color-text-description)] [&_.ck-content_p]:!text-secondary-a2"
                  />
                </div>
              </Tabs.Content>
            ))}
          </div>
        </Tabs.Root>
      </div>
    </>
  );
};

export const Default = LocalizedTabSwitcher;
export const Vertical = LocalizedTabSwitcher;
