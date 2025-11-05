/**
 * RadioSelect Component Types
 *
 * A dropdown select component with radio buttons, matching Figma design
 */

export interface RadioSelectOption {
  label: string;
  value: string | number;
}

export interface RadioSelectProps {
  /**
   * Unique identifier for the select element
   */
  id: string;

  /**
   * Label text for the select
   */
  label: string;

  /**
   * Currently selected value
   */
  value: string | number;

  /**
   * Array of options to display
   */
  options: RadioSelectOption[];

  /**
   * Callback when value changes (after Apply is clicked)
   */
  onChange: (value: string | number) => void;

  /**
   * Optional CSS class name
   */
  className?: string;

  /**
   * Whether the select is disabled
   */
  disabled?: boolean;

  /**
   * Placeholder text when no value is selected
   */
  placeholder?: string;
}
