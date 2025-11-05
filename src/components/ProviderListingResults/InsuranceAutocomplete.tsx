/**
 * Insurance Autocomplete Component
 *
 * Provides typeahead/autocomplete functionality for insurance search
 * Uses Phynd API V3/Typeahead/GetAllMatchingInsurance endpoint
 */

import React, { useState, useEffect, useRef } from 'react';
import { cn } from 'src/core/lib/utils';

interface InsuranceSuggestion {
  id: string;
  displayText: string;
  carrierName?: string;
  planName?: string;
}

interface InsuranceAutocompleteProps {
  value: string;
  onInsuranceSelect: (insurance: string) => void;
  apiUrl: string;
  placeholder?: string;
  className?: string;
}

export const InsuranceAutocomplete: React.FC<InsuranceAutocompleteProps> = ({
  value,
  onInsuranceSelect,
  apiUrl,
  placeholder = 'Insurance accepted',
  className = '',
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [suggestions, setSuggestions] = useState<InsuranceSuggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync input value with prop
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Fetch insurance suggestions from API
  const fetchSuggestions = async (searchTerm: string) => {
    if (searchTerm.length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    setIsLoading(true);

    try {
      // Use Phynd Insurance Typeahead API
      const url = `${apiUrl}?Filter=${encodeURIComponent(searchTerm)}`;

      console.log('🔍 Fetching insurance suggestions:', url);

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'x-bsw-clientid': 'BSWHealth.com',
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        console.warn(`Insurance typeahead API returned status ${response.status}`);
        // Fallback: Allow user to type freely
        setSuggestions([
          {
            id: `manual-${searchTerm}`,
            displayText: searchTerm,
          },
        ]);
        setIsOpen(true);
        setHighlightedIndex(-1);
        return;
      }

      const data = await response.json();

      console.log('🏥 Insurance suggestions response:', data);

      // Transform API response to our format
      // Expected format: [{ name: "insurance", values: [...], count: N }]
      const transformedSuggestions: InsuranceSuggestion[] = [];

      if (Array.isArray(data) && data.length > 0 && data[0].values) {
        // Parse the new API format with carrier names
        const insuranceData = data[0].values;

        insuranceData.forEach(
          (
            item: {
              searchDisplayName?: string;
              searchValue?: string;
              carrierName?: string;
            },
            index: number
          ) => {
            const carrierName = item.carrierName || 'Unknown';

            // Add the carrier as a suggestion
            transformedSuggestions.push({
              id: `insurance-${index}`,
              displayText: carrierName,
              carrierName: carrierName,
            });
          }
        );
      } else {
        // Fallback for other formats (backward compatibility)
        let insuranceItems: string[] = [];

        if (Array.isArray(data)) {
          insuranceItems = data;
        } else if (data.results && Array.isArray(data.results)) {
          insuranceItems = data.results;
        } else if (data.insurances && Array.isArray(data.insurances)) {
          insuranceItems = data.insurances;
        }

        insuranceItems.slice(0, 10).forEach((item: string, index: number) => {
          transformedSuggestions.push({
            id: `insurance-${index}`,
            displayText: String(item),
          });
        });
      }

      // If no suggestions found, allow manual entry
      if (transformedSuggestions.length === 0) {
        transformedSuggestions.push({
          id: `manual-${searchTerm}`,
          displayText: searchTerm,
        });
      }

      // Limit to 10 suggestions
      const limitedSuggestions = transformedSuggestions.slice(0, 10);

      setSuggestions(limitedSuggestions);
      setIsOpen(limitedSuggestions.length > 0);
      setHighlightedIndex(-1);
    } catch (error) {
      console.error('Error fetching insurance suggestions:', error);
      // Fallback: Allow user to continue with their input
      setSuggestions([
        {
          id: `manual-${searchTerm}`,
          displayText: searchTerm,
        },
      ]);
      setIsOpen(true);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle input change with debouncing
  const handleInputChange = (value: string) => {
    setInputValue(value);

    // Clear existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Set new timer to fetch suggestions after user stops typing
    debounceTimerRef.current = setTimeout(() => {
      fetchSuggestions(value);
    }, 300); // 300ms delay
  };

  // Handle insurance selection
  const handleSelect = (suggestion: InsuranceSuggestion) => {
    setInputValue(suggestion.displayText);
    setIsOpen(false);
    setSuggestions([]);
    onInsuranceSelect(suggestion.displayText);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || suggestions.length === 0) {
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < suggestions.length) {
          handleSelect(suggestions[highlightedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
    }
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full">
      {/* Input Field - Fixed height to match RadioSelect and InputField atoms */}
      <input
        type="text"
        value={inputValue}
        onChange={(e) => handleInputChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => {
          if (suggestions.length > 0) {
            setIsOpen(true);
          }
        }}
        placeholder={placeholder}
        className={cn(
          'w-full pl-4 pr-10',
          'py-4', // Fixed height matching RadioSelect and InputField atoms
          'bg-white border border-secondary-a2 rounded',
          'font-sharp-sans-semibold text-sm leading-normal text-primary-a2',
          'placeholder:text-secondary-a3',
          'focus:outline-none focus:ring-2 focus:ring-primary-a3 focus:border-primary-a3',
          className
        )}
        autoComplete="off"
      />

      {/* Loading Spinner - Centered vertically */}
      {isLoading && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <div className="animate-spin h-4 w-4 border-2 border-primary-a3 border-t-transparent rounded-full"></div>
        </div>
      )}

      {/* Dropdown with Suggestions - Matching RadioSelect styling */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute z-50 w-full min-w-[300px] mt-2 bg-primary-c1 border border-primary-a3 rounded-lg shadow-lg max-h-60 overflow-hidden">
          <div className="p-3 max-h-60 overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <div
                key={suggestion.id}
                onClick={() => handleSelect(suggestion)}
                className={cn(
                  'px-2 py-2 cursor-pointer rounded',
                  'hover:bg-secondary-a5 transition-colors',
                  highlightedIndex === index && 'bg-secondary-a5',
                  'flex items-center gap-3'
                )}
              >
                <svg
                  className="w-4 h-4 text-secondary-a2 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span className="text-sm font-sharp-sans-semibold text-primary-a2">
                  {suggestion.displayText}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No Results Message */}
      {isOpen && !isLoading && suggestions.length === 0 && inputValue.length >= 2 && (
        <div className="absolute z-50 w-full min-w-[300px] mt-2 bg-primary-c1 border border-primary-a3 rounded-lg shadow-lg">
          <div className="p-3 text-sm text-primary-a2 font-sharp-sans-semibold text-center">
            No insurance plans found. Try a different search.
          </div>
        </div>
      )}
    </div>
  );
};
