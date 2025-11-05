/**
 * Provider Filters Panel Component
 *
 * Clean implementation matching Figma designs
 */

import React, { useState } from 'react';
import { cn } from 'src/core/lib/utils';
import { RadioSelect } from 'src/core/atom';
import { LocationAutocomplete } from './LocationAutocomplete';
import { InsuranceAutocomplete } from './InsuranceAutocomplete';
import { MoreFiltersModal } from './MoreFiltersModal';
import type { ProviderFilters } from './ProviderListingResults.types';
import type { ProviderFiltersData } from './hooks/useProviderFilters';

interface ProviderFiltersPanelProps {
  filters: ProviderFilters;
  onFilterChange: (filters: ProviderFilters) => void;
  resultCount: number;
  isLoading?: boolean;
  apiUrl?: string;
  insuranceApiUrl?: string;
  filterOptions?: ProviderFiltersData | null;
}

export const ProviderFiltersPanel: React.FC<ProviderFiltersPanelProps> = ({
  filters,
  onFilterChange,
  apiUrl = 'https://phyndapi.bswapi.com',
  insuranceApiUrl = 'https://phyndapi.bswapi.com/V3/Typeahead/GetAllMatchingInsurance',
  filterOptions = null,
}) => {
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  // Use filter options from GraphQL ONLY - NO STATIC FALLBACKS
  const specialties = filterOptions?.specialties || [];

  // Sort options from GraphQL ONLY
  const sortOptions = filterOptions?.sortOptions || [];

  // Distance options from GraphQL ONLY
  const distances = filterOptions?.distances || [];

  // Handle main filter changes (immediate)
  const handleFilterChange = (
    key: keyof ProviderFilters,
    value: string | number | boolean | undefined
  ) => {
    onFilterChange({
      ...filters,
      [key]: value,
      pageNumber: 1,
    });
  };

  /**
   * Handle specialty selection - redirects to new URL path
   *
   * When a user selects a specialty, instead of filtering in place, we redirect
   * to a new URL with the specialty as part of the path.
   *
   * Examples:
   * - Current URL: /find-a-doctor
   * - Select: "Cardiology"
   * - New URL: /find-a-doctor/cardiology
   *
   * - Current URL: /providers/
   * - Select: "Family Medicine"
   * - New URL: /providers/family-medicine
   *
   * The specialty value is converted to URL-safe format:
   * - Lowercase
   * - Spaces replaced with hyphens
   * - Special characters removed
   *
   * Query parameters and hash fragments are preserved.
   */
  const handleSpecialtyChange = (value: string | number) => {
    if (typeof window !== 'undefined' && value) {
      const specialtyValue = String(value);
      const currentPath = window.location.pathname;
      const currentSearch = window.location.search; // Preserve query parameters
      const currentHash = window.location.hash; // Preserve hash

      // Convert specialty value to URL-safe format (lowercase, replace spaces with hyphens)
      const urlSafeSpecialty = specialtyValue
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');

      // Build new URL: currenturl/specialty-value
      const newPath = currentPath.endsWith('/')
        ? `${currentPath}${urlSafeSpecialty}`
        : `${currentPath}/${urlSafeSpecialty}`;

      // Redirect to the new URL with preserved query params and hash
      window.location.href = `${newPath}${currentSearch}${currentHash}`;
    }
  };

  // Handle location selection from autocomplete
  const handleLocationSelect = (location: string) => {
    handleFilterChange('location', location);
  };

  // Handle insurance selection from autocomplete
  const handleInsuranceSelect = (insurance: string) => {
    handleFilterChange('insurance', insurance || undefined);
  };

  // Apply filters from modal
  const applyMoreFilters = (newFilters: Partial<ProviderFilters>) => {
    onFilterChange({
      ...filters,
      ...newFilters,
      pageNumber: 1,
    });
    setShowMoreFilters(false);
  };

  // Close modal without applying
  const closeModal = () => {
    setShowMoreFilters(false);
  };

  return (
    <>
      <div className="w-full">
        <div className="py-6">
          <h3 className="text-lg font-sharp-sans-semibold text-secondary-a2 mb-4">
            Search by specialty
          </h3>
          {/* Search by Specialty Section - RadioSelect Atom - Redirects on selection */}
          <RadioSelect
            id="search-specialty"
            label="Search by specialty"
            value={filters.specialty || ''}
            options={specialties}
            onChange={handleSpecialtyChange}
            placeholder="Select a specialty"
            className="mb-4 md:max-w-[33%] md:mr-3"
          />
        </div>

        {/* Filter Results Section */}
        <div className="py-6">
          <h3 className="text-lg font-sharp-sans-semibold text-secondary-a2 mb-4">
            Filter Results
          </h3>

          {/* Mobile Layout (< 640px) - Vertical stack */}
          <div className="sm:hidden space-y-2.5">
            <LocationAutocomplete
              value={filters.location || ''}
              onLocationSelect={handleLocationSelect}
              apiUrl={apiUrl}
              placeholder="City, State or Zipcode"
              className="w-full"
            />

            <InsuranceAutocomplete
              value={filters.insurance || ''}
              onInsuranceSelect={handleInsuranceSelect}
              apiUrl={insuranceApiUrl}
              placeholder="Insurance accepted"
              className="w-full"
            />

            <button
              onClick={() => setShowMoreFilters(true)}
              className={cn(
                'w-full flex items-center justify-center gap-2 h-[56px] py-4 px-3',
                'bg-secondary-a5 border border-secondary-a4 rounded-lg',
                'hover:bg-secondary-a4 transition-colors'
              )}
            >
              <svg
                className="w-4 h-4 text-primary-a2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
              <span className="font-sharp-sans-bold text-sm text-primary-a2">More Filters</span>
            </button>

            <RadioSelect
              id="sort-mobile"
              label="Sort by"
              value={filters.sortBy || ''}
              options={sortOptions}
              onChange={(value) => handleFilterChange('sortBy', value as string)}
              placeholder="Select sort option"
            />
          </div>

          {/* Tablet Layout (640px - 991px) - Two rows */}
          <div className="hidden sm:block lg:hidden">
            <div className="space-y-3">
              {/* First Row: Location, Distance, and Insurance */}
              <div className="flex gap-3">
                <div className="flex-1">
                  <LocationAutocomplete
                    value={filters.location || ''}
                    onLocationSelect={handleLocationSelect}
                    apiUrl={apiUrl}
                    placeholder="City, State or Zipcode"
                  />
                </div>
                <div className="flex-1">
                  <RadioSelect
                    id="distance-tablet"
                    label="Distance Radius"
                    value={filters.distance || ''}
                    options={distances}
                    onChange={(value) =>
                      handleFilterChange('distance', (value as string) || undefined)
                    }
                    placeholder="Select distance"
                  />
                </div>
                <div className="flex-1">
                  <InsuranceAutocomplete
                    value={filters.insurance || ''}
                    onInsuranceSelect={handleInsuranceSelect}
                    apiUrl={insuranceApiUrl}
                    placeholder="Insurance accepted"
                  />
                </div>
              </div>

              {/* Second Row: More Filters, Primary Care Toggle, Sort By */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowMoreFilters(true)}
                  className={cn(
                    'inline-flex items-center gap-2 h-[56px] py-4 px-3',
                    'bg-secondary-a5 border border-secondary-a4 rounded',
                    'hover:bg-secondary-a4 transition-colors'
                  )}
                >
                  <svg
                    className="w-4 h-4 text-primary-a2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                    />
                  </svg>
                  <span className="font-sharp-sans-bold text-sm text-primary-a2">More Filters</span>
                </button>

                <label className="flex items-center gap-3 h-[56px] py-4 px-3 bg-white border border-secondary-a2 rounded cursor-pointer select-none group">
                  <div className="relative inline-block">
                    <input
                      type="checkbox"
                      checked={!!filters.acceptsNewPatients}
                      onChange={(e) =>
                        handleFilterChange('acceptsNewPatients', e.target.checked || undefined)
                      }
                      className="sr-only peer"
                    />
                    <div
                      className={cn(
                        'w-12 h-6 rounded-full transition-all duration-200 ease-in-out',
                        'peer-checked:bg-primary-a3 bg-secondary-a4',
                        'peer-focus:ring-2 peer-focus:ring-primary-a3 peer-focus:ring-offset-2'
                      )}
                    ></div>
                    <div
                      className={cn(
                        'absolute left-1 top-1/2 -translate-y-1/2 z-10',
                        'bg-white w-4 h-4 rounded-full',
                        'shadow-lg transition-transform duration-200 ease-in-out',
                        'peer-checked:translate-x-6'
                      )}
                    ></div>
                  </div>
                  <span className="text-sm font-sharp-sans text-primary-a2">
                    Primary Care Doctor
                  </span>
                </label>

                <div className="ml-auto" style={{ minWidth: '200px' }}>
                  <RadioSelect
                    id="sort-by-tablet"
                    label="Sort by"
                    value={filters.sortBy || ''}
                    options={sortOptions}
                    onChange={(value) => handleFilterChange('sortBy', value as string)}
                    placeholder="Select sort option"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Layout (>= 992px) - Single row with all filters */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex-1">
              <LocationAutocomplete
                value={filters.location || ''}
                onLocationSelect={handleLocationSelect}
                apiUrl={apiUrl}
                placeholder="City, State or Zipcode"
              />
            </div>

            <div className="flex-1">
              <RadioSelect
                id="distance-desktop"
                label="Distance Radius"
                value={filters.distance || ''}
                options={distances}
                onChange={(value) => handleFilterChange('distance', (value as string) || undefined)}
                placeholder="Select distance"
              />
            </div>

            <div className="flex-1">
              <InsuranceAutocomplete
                value={filters.insurance || ''}
                onInsuranceSelect={handleInsuranceSelect}
                apiUrl={insuranceApiUrl}
                placeholder="Insurance accepted"
              />
            </div>

            <label className="flex items-center gap-3 h-[56px] py-4 px-3 bg-white border border-secondary-a2 rounded cursor-pointer select-none group whitespace-nowrap">
              <div className="relative inline-block">
                <input
                  type="checkbox"
                  checked={!!filters.acceptsNewPatients}
                  onChange={(e) =>
                    handleFilterChange('acceptsNewPatients', e.target.checked || undefined)
                  }
                  className="sr-only peer"
                />
                <div
                  className={cn(
                    'w-12 h-6 rounded-full transition-all duration-200 ease-in-out',
                    'peer-checked:bg-primary-a3 bg-secondary-a4',
                    'peer-focus:ring-2 peer-focus:ring-primary-a3 peer-focus:ring-offset-2'
                  )}
                ></div>
                <div
                  className={cn(
                    'absolute left-1 top-1/2 -translate-y-1/2 z-10',
                    'bg-white w-4 h-4 rounded-full',
                    'shadow-lg transition-transform duration-200 ease-in-out',
                    'peer-checked:translate-x-6'
                  )}
                ></div>
              </div>
              <span className="text-sm font-sharp-sans text-primary-a2">Primary Care Doctor</span>
            </label>

            <button
              onClick={() => setShowMoreFilters(true)}
              className={cn(
                'inline-flex items-center gap-2 h-[56px] py-4 px-3 whitespace-nowrap',
                'bg-[#FEE9BC] border border-secondary-a4 rounded',
                'hover:bg-[#FDD896] transition-colors'
              )}
            >
              <svg
                className="w-4 h-4 text-primary-a2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
              <span className="font-sharp-sans-bold text-sm text-primary-a2">More Filters</span>
            </button>

            <div style={{ minWidth: '200px' }}>
              <RadioSelect
                id="sort-by-desktop"
                label="Sort by"
                value={filters.sortBy || ''}
                options={sortOptions}
                onChange={(value) => handleFilterChange('sortBy', value as string)}
                placeholder="Select sort option"
              />
            </div>
          </div>
        </div>
      </div>

      {/* More Filters Modal */}
      <MoreFiltersModal
        isOpen={showMoreFilters}
        onClose={closeModal}
        filters={filters}
        onApplyFilters={applyMoreFilters}
        filterOptions={filterOptions}
      />
    </>
  );
};
