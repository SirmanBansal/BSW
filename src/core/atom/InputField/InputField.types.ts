/**
 * InputField Component Types
 *
 * A text input component with floating label, matching RadioSelect design
 */

export interface InputFieldProps {
  /**
   * Unique identifier for the input element
   */
  id: string;

  /**
   * Label text for the input
   */
  label: string;

  /**
   * Current input value
   */
  value: string;

  /**
   * Callback when value changes
   */
  onChange: (value: string) => void;

  /**
   * Input type
   */
  type?: 'text' | 'email' | 'tel' | 'search' | 'url' | 'password';

  /**
   * Placeholder text when no value is entered
   */
  placeholder?: string;

  /**
   * Whether the input is disabled
   */
  disabled?: boolean;

  /**
   * Whether the input is read-only
   */
  readOnly?: boolean;

  /**
   * Optional CSS class name
   */
  className?: string;

  /**
   * Icon to display on the left side (BSW icon class name or React element)
   */
  leftIcon?: string | React.ReactNode;

  /**
   * Icon to display on the right side (BSW icon class name or React element)
   */
  rightIcon?: string | React.ReactNode;

  /**
   * Callback when input is focused
   */
  onFocus?: () => void;

  /**
   * Callback when input loses focus
   */
  onBlur?: () => void;

  /**
   * Callback for key down events
   */
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;

  /**
   * Autocomplete attribute
   */
  autoComplete?: string;

  /**
   * ARIA label for accessibility
   */
  ariaLabel?: string;

  /**
   * ARIA described by for accessibility
   */
  ariaDescribedBy?: string;

  /**
   * Whether to show error state
   */
  error?: boolean;

  /**
   * Error message to display
   */
  errorMessage?: string;
}
