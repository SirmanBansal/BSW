/**
 * RadioSelect Component
 *
 * A dropdown select component with radio buttons and Apply/Cancel actions
 * Matches Figma design: https://www.figma.com/design/S5lqwfeMBplep32qgAT0ll/BSW---Updated-Fastlane
 */

import React, { useState, useRef, useEffect } from 'react';
import { cn } from 'src/core/lib/utils';
import { CTA } from '../CTA';
import type { RadioSelectProps } from './RadioSelect.types';

export const RadioSelect: React.FC<RadioSelectProps> = ({
  id,
  label,
  value,
  options,
  onChange,
  className,
  disabled = false,
  placeholder,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempValue, setTempValue] = useState(value);
  const [dropdownPosition, setDropdownPosition] = useState<{
    alignment: 'left' | 'center' | 'right';
    maxWidth: number;
  }>({ alignment: 'center', maxWidth: 500 });
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Update temp value when external value changes
  useEffect(() => {
    setTempValue(value);
  }, [value]);

  // Calculate dropdown position based on available viewport space
  useEffect(() => {
    if (isOpen && dropdownRef.current) {
      const buttonRect = dropdownRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;

      // Calculate available space on each side
      const spaceLeft = buttonRect.left;
      const spaceRight = viewportWidth - buttonRect.right;

      // Button width as minimum (100% of parent)
      const buttonWidth = buttonRect.width;

      // Padding from viewport edge
      const viewportPadding = 16;

      // Maximum width available on each side
      const maxWidthLeft = spaceLeft + buttonWidth - viewportPadding;
      const maxWidthRight = spaceRight + buttonWidth - viewportPadding;
      const maxWidthCentered = Math.min(spaceLeft, spaceRight) * 2 - viewportPadding * 2;

      // Determine alignment and max width
      let alignment: 'left' | 'center' | 'right' = 'left';
      let maxWidth = 600; // Absolute maximum

      // Try to keep it centered if there's enough space
      if (maxWidthCentered >= buttonWidth) {
        alignment = 'center';
        maxWidth = Math.min(600, Math.max(buttonWidth, maxWidthCentered));
      }
      // Align to the side with more space
      else if (spaceRight >= spaceLeft) {
        alignment = 'left';
        maxWidth = Math.min(600, Math.max(buttonWidth, maxWidthRight));
      } else {
        alignment = 'right';
        maxWidth = Math.min(600, Math.max(buttonWidth, maxWidthLeft));
      }

      setDropdownPosition({ alignment, maxWidth });
    }
  }, [isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setTempValue(value); // Reset to original value
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, value]);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayText = selectedOption?.label || placeholder || label;
  const hasValue = !!selectedOption;

  // Show label only when:
  // 1. There's a value selected, OR
  // 2. Dropdown is open, OR
  // 3. There's no placeholder
  const showLabel = hasValue || isOpen || !placeholder;

  const handleApply = () => {
    onChange(tempValue);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempValue(value);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className={cn('relative', className)}>
      {/* Dropdown Button - Fixed height with consistent padding */}
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={cn(
          'peer w-full px-4 pr-10 text-left relative',
          'py-4', // Fixed padding for consistent height
          'bg-white border border-secondary-a2 rounded',
          'font-sharp-sans-semibold text-sm leading-normal text-primary-a2',
          'focus:outline-none focus:ring-2 focus:ring-primary-a3 focus:border-primary-a3',
          'cursor-pointer transition-all',
          isOpen && 'ring-2 ring-primary-a3 border-primary-a3',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <span className="block">{displayText}</span>
      </button>

      {/* Floating Label - Conditionally rendered but space is reserved */}
      <label
        htmlFor={id}
        className={cn(
          'absolute left-4 transition-all duration-200 pointer-events-none',
          'font-sharp-sans-semibold text-secondary-a2',
          hasValue || isOpen ? 'top-1.5 text-xs' : 'top-1/2 -translate-y-1/2 text-sm',
          // Hide label visually when not needed, but keep in DOM for smooth transitions
          !showLabel && 'opacity-0'
        )}
      >
        {label}
      </label>

      {/* Dropdown Icon - Centered vertically in button */}
      <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center">
        <i
          className={cn(
            'bsw-icon-chevron-down text-secondary-a2 transition-transform text-base',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </div>

      {/* Dropdown Panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-10" onClick={handleCancel} />

          {/* Dropdown Menu */}
          <div
            ref={menuRef}
            className={cn(
              'absolute mt-2 bg-primary-c1 border border-primary-a3 rounded-lg shadow-lg z-20 max-h-80 overflow-hidden',
              'w-full min-w-[300px]',
              dropdownPosition.alignment === 'center' && 'left-1/2 -translate-x-1/2',
              dropdownPosition.alignment === 'left' && 'left-0',
              dropdownPosition.alignment === 'right' && 'right-0'
            )}
            style={{ maxWidth: `${dropdownPosition.maxWidth}px` }}
          >
            {/* Options List - 12px padding */}
            <div className="p-3 space-y-spacing-4 max-h-60 overflow-y-auto">
              {options.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-3 cursor-pointer hover:bg-secondary-a5 p-2 rounded transition-colors"
                >
                  <input
                    type="radio"
                    name={id}
                    value={option.value}
                    checked={tempValue === option.value}
                    onChange={() => setTempValue(option.value)}
                    className="w-4 h-4 text-primary-a3 border-secondary-a4 focus:ring-primary-a3 cursor-pointer"
                  />
                  <span className="text-sm font-sharp-sans-semibold text-primary-a2">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>

            {/* Action Buttons - 12px padding, left and right aligned */}
            <div className="flex justify-between p-3 border-t border-secondary-a4 bg-primary-c1">
              <CTA
                text="Cancel"
                variant="ghost"
                size="default"
                onClick={handleCancel}
                as="button"
                type="button"
              />
              <CTA
                text="Apply"
                variant="primary"
                size="default"
                onClick={handleApply}
                as="button"
                type="button"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
};
