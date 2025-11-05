import { RefObject, useState, useEffect } from 'react';
import {
  SCROLL_CONSTANTS,
  calculateScrollThumbPosition,
  calculateNewScrollPosition,
} from '../utils/locationUtils';

export const useScrollHandler = (contentRef: RefObject<HTMLDivElement>) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showScrollbar, setShowScrollbar] = useState(false);

  useEffect(() => {
    if (contentRef.current) {
      const { scrollHeight, clientHeight } = contentRef.current;
      setShowScrollbar(scrollHeight > clientHeight);
    }
  }, []);

  const handleScroll = () => {
    if (!contentRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
    setScrollPosition(
      calculateScrollThumbPosition(
        scrollTop,
        scrollHeight,
        clientHeight,
        SCROLL_CONSTANTS.TRACK_HEIGHT
      )
    );
    setShowScrollbar(scrollHeight > clientHeight);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    const startY = e.clientY;
    const startScrollPosition = scrollPosition;

    const handleMouseMove = (e: MouseEvent) => {
      if (!contentRef.current) return;
      const { scrollHeight, clientHeight } = contentRef.current;
      const contentScrollRange = scrollHeight - clientHeight;
      const newScrollPosition = calculateNewScrollPosition(
        startY,
        e.clientY,
        startScrollPosition,
        SCROLL_CONSTANTS.TRACK_HEIGHT,
        SCROLL_CONSTANTS.MOVEMENT_RATIO
      );
      const scrollPercentage = newScrollPosition / SCROLL_CONSTANTS.TRACK_HEIGHT;

      requestAnimationFrame(() => {
        if (contentRef.current) {
          contentRef.current.scrollTop = scrollPercentage * contentScrollRange;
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
  };

  return {
    scrollPosition,
    setScrollPosition,
    isDragging,
    showScrollbar,
    handleScroll,
    handleMouseDown,
  };
};
