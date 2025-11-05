import { RefObject, useState, useEffect, useCallback } from 'react';

interface ScrollConstants {
  TRACK_HEIGHT: number;
  TRACK_WIDTH: number;
  THUMB_MIDDLE: number;
  STEP_SIZE: number;
  MOVEMENT_RATIO: number;
}

interface UseScrollHandlerOptions {
  orientation?: 'vertical' | 'horizontal';
  trackHeight?: number;
  trackWidth?: number;
  trackRef?: RefObject<HTMLDivElement | null>;
}

export const useScrollHandler = (
  contentRef: RefObject<HTMLDivElement | null>,
  options: UseScrollHandlerOptions = {}
) => {
  const { orientation = 'vertical', trackHeight, trackWidth, trackRef } = options;
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showScrollbar, setShowScrollbar] = useState(false);
  const [dynamicTrackSize, setDynamicTrackSize] = useState({ height: 352, width: 800 });

  const isVertical = orientation === 'vertical';

  const SCROLL_CONSTANTS: ScrollConstants = {
    TRACK_HEIGHT: trackHeight || dynamicTrackSize.height,
    TRACK_WIDTH: trackWidth || dynamicTrackSize.width,
    THUMB_MIDDLE: 20,
    STEP_SIZE: 40,
    MOVEMENT_RATIO: 0.2,
  };

  const calculateScrollThumbPosition = useCallback(
    (
      scrollPos: number,
      scrollSize: number,
      clientSize: number,
      maxScrollThumbPosition: number
    ): number => {
      const scrollPercentage = scrollPos / (scrollSize - clientSize);
      return scrollPercentage * maxScrollThumbPosition;
    },
    []
  );

  // Calculate dynamic track size based on container
  useEffect(() => {
    const calculateTrackSize = () => {
      // If trackRef is provided, use it for accurate track size
      const measureElement = trackRef?.current || contentRef.current?.parentElement;

      if (!measureElement) return;

      const containerHeight = measureElement.clientHeight;
      const containerWidth = measureElement.clientWidth;

      const thumbSize = 40; // Fixed thumb size (h-10 = 40px)
      // The scrollbar track has py-4 (16px top + 16px bottom = 32px total padding)
      // So available space = containerHeight - trackPadding - thumbHeight
      // For h-[424px] container: 424 - 32 = 392px track inner height
      // 392 - 40 (thumb) = 352px available travel distance
      const trackPadding = 32; // py-4 = 16px * 2

      const calculatedHeight = Math.max(containerHeight - thumbSize - trackPadding, 100);
      const calculatedWidth = Math.max(containerWidth - thumbSize - trackPadding, 100);

      setDynamicTrackSize({
        height: calculatedHeight,
        width: calculatedWidth,
      });
    };

    calculateTrackSize();

    // Observe size changes
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(calculateTrackSize);

    const measureElement = trackRef?.current || contentRef.current?.parentElement;
    if (measureElement) {
      observer.observe(measureElement);
    }
    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    return () => observer.disconnect();
  }, [contentRef, trackRef]);

  useEffect(() => {
    if (contentRef.current) {
      const { scrollHeight, scrollWidth, clientHeight, clientWidth } = contentRef.current;
      const scrollSize = isVertical ? scrollHeight : scrollWidth;
      const clientSize = isVertical ? clientHeight : clientWidth;
      setShowScrollbar(scrollSize > clientSize);
    }
  }, [contentRef, isVertical]);

  const handleScroll = useCallback(() => {
    if (!contentRef.current) return;

    // Force a small delay to ensure DOM is fully rendered
    requestAnimationFrame(() => {
      if (!contentRef.current) return;

      const { scrollTop, scrollLeft, scrollHeight, scrollWidth, clientHeight, clientWidth } =
        contentRef.current;

      const scrollPos = isVertical ? scrollTop : scrollLeft;
      const scrollSize = isVertical ? scrollHeight : scrollWidth;
      const clientSize = isVertical ? clientHeight : clientWidth;
      const trackSize = isVertical ? SCROLL_CONSTANTS.TRACK_HEIGHT : SCROLL_CONSTANTS.TRACK_WIDTH;

      const shouldShow = scrollSize > clientSize;
      setShowScrollbar(shouldShow);

      if (shouldShow) {
        setScrollPosition(
          calculateScrollThumbPosition(scrollPos, scrollSize, clientSize, trackSize)
        );
      }
    });
  }, [contentRef, isVertical, SCROLL_CONSTANTS, calculateScrollThumbPosition]);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      setIsDragging(true);
      const startY = isVertical ? e.clientY : e.clientX;
      const startScrollPosition = scrollPosition;

      const handleMouseMove = (e: MouseEvent) => {
        if (!contentRef.current) return;
        const { scrollHeight, scrollWidth, clientHeight, clientWidth } = contentRef.current;

        const scrollSize = isVertical ? scrollHeight : scrollWidth;
        const clientSize = isVertical ? clientHeight : clientWidth;
        const contentScrollRange = scrollSize - clientSize;
        const trackSize = isVertical ? SCROLL_CONSTANTS.TRACK_HEIGHT : SCROLL_CONSTANTS.TRACK_WIDTH;

        // Direct 1:1 dragging (like LocationList) - no easing
        const currentY = isVertical ? e.clientY : e.clientX;
        const deltaY = currentY - startY;
        const newScrollPosition = Math.max(0, Math.min(trackSize, startScrollPosition + deltaY));

        const scrollPercentage = newScrollPosition / trackSize;

        requestAnimationFrame(() => {
          if (contentRef.current) {
            if (isVertical) {
              contentRef.current.scrollTop = scrollPercentage * contentScrollRange;
            } else {
              contentRef.current.scrollLeft = scrollPercentage * contentScrollRange;
            }
            setScrollPosition(newScrollPosition);
          }
        });
      };

      const handleMouseUp = () => {
        setIsDragging(false);
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [scrollPosition, isVertical, contentRef, SCROLL_CONSTANTS]
  );

  const calculateTargetScrollPosition = useCallback(
    (
      clickPosition: number,
      currentScrollPosition: number,
      thumbMiddle: number,
      stepSize: number,
      trackSize: number
    ): number => {
      const isBeforeThumb = clickPosition < currentScrollPosition + thumbMiddle;
      return isBeforeThumb
        ? Math.max(0, currentScrollPosition - stepSize)
        : Math.min(trackSize, currentScrollPosition + stepSize);
    },
    []
  );

  return {
    scrollPosition,
    setScrollPosition,
    isDragging,
    showScrollbar,
    handleScroll,
    handleMouseDown,
    calculateTargetScrollPosition,
    SCROLL_CONSTANTS,
  };
};
