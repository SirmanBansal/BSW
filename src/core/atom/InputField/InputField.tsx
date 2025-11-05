/**
 * InputField Component
 *
 * A text input component with floating label and optional icons
 * Matches RadioSelect design for consistency
 */

import React, { useState } from 'react';
import { cn } from 'src/core/lib/utils';
import type { InputFieldProps } from './InputField.types';

export const InputField: React.FC<InputFieldProps> = ({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  disabled = false,
  readOnly = false,
  className,
  leftIcon,
  rightIcon,
  onFocus,
  onBlur,
  onKeyDown,
  autoComplete = 'off',
  ariaLabel,
  ariaDescribedBy,
  error = false,
  errorMessage,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const hasValue = Boolean(value);
  const showLabel = hasValue || isFocused || !placeholder;

  const handleFocus = () => {
    setIsFocused(true);
    onFocus?.();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  // Render icon helper
  const renderIcon = (icon: string | React.ReactNode, position: 'left' | 'right') => {
    if (!icon) return null;

    const positionClasses = position === 'left' ? 'left-3' : 'right-3';

    // If icon is a string, it's a BSW icon class name
    if (typeof icon === 'string') {
      const iconClass = icon.startsWith('bsw-icon-') ? icon : `bsw-icon-${icon}`;
      return (
        <div
          className={cn(
            'absolute top-1/2 -translate-y-1/2 pointer-events-none z-10',
            positionClasses
          )}
        >
          <i className={cn(iconClass, 'text-secondary-a3 text-base')} aria-hidden="true" />
        </div>
      );
    }

    // If icon is a React component
    return (
      <div
        className={cn(
          'absolute top-1/2 -translate-y-1/2 pointer-events-none z-10',
          positionClasses
        )}
      >
        {icon}
      </div>
    );
  };

  return (
    <div className={cn('relative', className)}>
      {/* Left Icon */}
      {leftIcon && renderIcon(leftIcon, 'left')}

      {/* Input Field - Fixed height with consistent padding */}
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={onKeyDown}
        disabled={disabled}
        readOnly={readOnly}
        autoComplete={autoComplete}
        placeholder={!showLabel ? placeholder : undefined}
        aria-label={ariaLabel || label}
        aria-describedby={ariaDescribedBy}
        aria-invalid={error}
        className={cn(
          'peer w-full text-left relative',
          'py-4', // Fixed padding for consistent height (matches RadioSelect)
          'bg-white border rounded',
          'font-sharp-sans text-sm leading-normal',
          'focus:outline-none focus:ring-2 transition-all',
          // Padding adjustments for icons
          leftIcon ? 'pl-10' : 'px-4',
          rightIcon ? 'pr-10' : 'px-4',
          // Border and focus colors
          error
            ? 'border-system-b1 focus:ring-system-b1 focus:border-system-b1'
            : 'border-secondary-a4 focus:ring-primary-a3 focus:border-primary-a3',
          // Text color
          hasValue ? 'text-primary-a2' : 'text-secondary-a3',
          // Disabled state
          disabled && 'opacity-50 cursor-not-allowed bg-secondary-a5',
          // Read-only state
          readOnly && 'bg-secondary-a6 cursor-default'
        )}
      />

      {/* Floating Label - Always in DOM but hidden with opacity when not needed */}
      <label
        htmlFor={id}
        className={cn(
          'absolute transition-all duration-200 pointer-events-none',
          'font-sharp-sans text-secondary-a3',
          leftIcon ? 'left-10' : 'left-4',
          hasValue || isFocused ? 'top-1.5 text-xs' : 'top-1/2 -translate-y-1/2 text-sm',
          // Hide label when placeholder is shown
          !showLabel && 'opacity-0',
          // Error state
          error && 'text-system-b1'
        )}
      >
        {label}
      </label>

      {/* Right Icon */}
      {rightIcon && renderIcon(rightIcon, 'right')}

      {/* Error Message */}
      {error && errorMessage && (
        <p className="mt-1 text-xs text-system-b1 font-sharp-sans">{errorMessage}</p>
      )}
    </div>
  );
};
