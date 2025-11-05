/**
 * Location Autocomplete Component
 *
 * Provides typeahead/autocomplete functionality for location search
 * Uses Phynd API V2/Typeahead endpoint to get location suggestions
 */

import React, { useState, useEffect, useRef } from 'react';
import { cn } from 'src/core/lib/utils';

interface LocationSuggestion {
  id: string;
  displayText: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

interface LocationAutocompleteProps {
  value: string;
  onLocationSelect: (location: string) => void;
  apiUrl: string;
  placeholder?: string;
  className?: string;
}

export const LocationAutocomplete: React.FC<LocationAutocompleteProps> = ({
  value,
  onLocationSelect,
  apiUrl,
  placeholder = 'City, State or Zipcode',
  className = '',
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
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

  // Fetch location suggestions from API
  const fetchSuggestions = async (searchTerm: string) => {
    if (searchTerm.length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    setIsLoading(true);

    try {
      // Use official Phynd Typeahead API for location suggestions
      const url = `${apiUrl}/V2/Typeahead/GetAllMatchingCitiesOrZipCodes?Filter=${encodeURIComponent(
        searchTerm
      )}`;

      console.log('🔍 Fetching location suggestions:', url);

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'x-bsw-clientid': 'BSWHealth.com',
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        console.warn(`Location typeahead API returned status ${response.status}`);
        // Fallback: Allow user to type freely without suggestions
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

      console.log('📍 Location suggestions response:', data);
      console.log('📍 First item type:', typeof data[0], data[0]);

      // Transform API response to our format
      // The API returns an array of location strings or objects
      let locationItems: Array<
        | string
        | {
            zip_city?: string;
            displayText?: string;
            text?: string;
            name?: string;
            location?: string;
            city?: string;
            state?: string;
            zipCode?: string;
            zip?: string;
          }
      > = [];

      if (Array.isArray(data)) {
        // Direct array of strings
        locationItems = data;
      } else if (data.results && Array.isArray(data.results)) {
        // Array wrapped in results property
        locationItems = data.results;
      } else if (data.locations && Array.isArray(data.locations)) {
        // Array wrapped in locations property
        locationItems = data.locations;
      }

      // Convert to suggestions format
      const transformedSuggestions: LocationSuggestion[] = locationItems
        .slice(0, 10) // Limit to 10 suggestions
        .map(
          (
            item:
              | string
              | {
                  zip_city?: string;
                  displayText?: string;
                  text?: string;
                  name?: string;
                  location?: string;
                  city?: string;
                  state?: string;
                  zipCode?: string;
                  zip?: string;
                },
            index: number
          ) => {
            // Handle if item is a string or object
            // API returns objects with zip_city property (e.g., { "zip_city": "New York, NY" })
            let displayText: string;

            if (typeof item === 'string') {
              displayText = item;
            } else if (item.zip_city) {
              // Handle zip_city format from API
              displayText = item.zip_city;
            } else {
              // Fallback to other possible properties
              displayText =
                item.displayText || item.text || item.name || item.location || JSON.stringify(item);
            }

            return {
              id: `location-${index}`,
              displayText: displayText,
              city: typeof item === 'object' ? item.city : undefined,
              state: typeof item === 'object' ? item.state : undefined,
              zipCode: typeof item === 'object' ? item.zipCode || item.zip : undefined,
            };
          }
        );

      // If no suggestions found, allow manual entry
      if (transformedSuggestions.length === 0) {
        transformedSuggestions.push({
          id: `manual-${searchTerm}`,
          displayText: searchTerm,
        });
      }

      setSuggestions(transformedSuggestions);
      setIsOpen(transformedSuggestions.length > 0);
      setHighlightedIndex(-1);
    } catch (error) {
      console.error('Error fetching location suggestions:', error);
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

  // Handle location selection
  const handleSelect = (suggestion: LocationSuggestion) => {
    setInputValue(suggestion.displayText);
    setIsOpen(false);
    setSuggestions([]);
    onLocationSelect(suggestion.displayText);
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
          'w-full pl-4 pr-10', // Standard left padding, extra right padding for spinner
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
                  'px-2 py-2 cursor-pointer text-sm font-sharp-sans-semibold rounded',
                  'hover:bg-secondary-a5 transition-colors',
                  highlightedIndex === index && 'bg-secondary-a5',
                  'text-primary-a2'
                )}
              >
                {suggestion.displayText}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No Results Message */}
      {isOpen && !isLoading && suggestions.length === 0 && inputValue.length >= 2 && (
        <div className="absolute z-50 w-full min-w-[300px] mt-2 bg-primary-c1 border border-primary-a3 rounded-lg shadow-lg">
          <div className="p-3 text-sm text-primary-a2 font-sharp-sans-semibold text-center">
            No locations found. Try a different search.
          </div>
        </div>
      )}
    </div>
  );
};
