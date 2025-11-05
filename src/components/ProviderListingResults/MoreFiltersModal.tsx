/**
 * More Filters Modal Component
 *
 * Mobile-first accordion-style filter modal matching Figma designs
 * Features expandable filter sections with back navigation
 */

import React, { useState, useEffect } from 'react';
import { CTA } from 'src/core/atom/CTA';
import type { ProviderFilters } from './ProviderListingResults.types';
import type { ProviderFiltersData } from './hooks/useProviderFilters';

interface MoreFiltersModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: ProviderFilters;
  onApplyFilters: (filters: Partial<ProviderFilters>) => void;
  filterOptions?: ProviderFiltersData | null;
}

interface FilterOption {
  id: string;
  label: string;
  value: string;
}

type FilterSection = 'main' | 'distance' | 'gender' | 'ages' | 'hospitals' | 'languages';

export const MoreFiltersModal: React.FC<MoreFiltersModalProps> = ({
  isOpen,
  onClose,
  filters,
  onApplyFilters,
  filterOptions = null,
}) => {
  // Current view state - 'main' shows all filter categories, others show expanded filter
  const [currentView, setCurrentView] = useState<FilterSection>('main');

  // Local state for filter selections
  const [selectedDistance, setSelectedDistance] = useState<string>(filters.distance || '');
  const [selectedGender, setSelectedGender] = useState<string>(filters.gender || '');
  const [selectedAgeGroups, setSelectedAgeGroups] = useState<string[]>(filters.ageGroups || []);
  const [selectedHospitals, setSelectedHospitals] = useState<string[]>(filters.hospitals || []);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(filters.languages || []);
  const [isPrimaryCare, setIsPrimaryCare] = useState<boolean>(filters.acceptsNewPatients || false);

  // Convert filter options from GraphQL response - NO STATIC FALLBACKS
  const distanceOptions = filterOptions?.distances || [];

  const genderOptions =
    filterOptions?.genders?.map((g) => ({
      id: g.value.toLowerCase(),
      label: g.label,
      value: g.value,
    })) || [];

  // Age groups - from GraphQL only
  const ageGroups: FilterOption[] =
    filterOptions?.ageGroups?.map((a) => ({
      id: a.value.toLowerCase().replace(/\s+/g, '-'),
      label: a.label,
      value: a.value,
    })) || [];

  // Hospitals - from GraphQL only
  const hospitals: FilterOption[] =
    filterOptions?.hospitals?.map((h) => ({
      id: h.value,
      label: h.label,
      value: h.value,
    })) || [];

  // Languages - from GraphQL only
  const languages: FilterOption[] =
    filterOptions?.languages?.map((l) => ({
      id: l.value.toLowerCase(),
      label: l.label,
      value: l.value,
    })) || [];

  // Reset current view to main when modal closes
  useEffect(() => {
    if (!isOpen) {
      setCurrentView('main');
    }
  }, [isOpen]);

  // Reset filters for a section
  const resetDistance = () => setSelectedDistance('');
  const resetGender = () => setSelectedGender('');
  const resetAgeGroups = () => setSelectedAgeGroups([]);
  const resetHospitals = () => setSelectedHospitals([]);
  const resetLanguages = () => setSelectedLanguages([]);

  // Handle checkbox toggle
  const handleCheckboxToggle = (
    value: string,
    selectedItems: string[],
    setSelectedItems: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (selectedItems.includes(value)) {
      setSelectedItems(selectedItems.filter((item) => item !== value));
    } else {
      setSelectedItems([...selectedItems, value]);
    }
  };

  // Check if any filters have been changed from the original state
  const hasActiveFilters =
    selectedDistance !== (filters.distance || '') ||
    selectedGender !== (filters.gender || '') ||
    JSON.stringify(selectedAgeGroups.sort()) !== JSON.stringify((filters.ageGroups || []).sort()) ||
    JSON.stringify(selectedHospitals.sort()) !== JSON.stringify((filters.hospitals || []).sort()) ||
    JSON.stringify(selectedLanguages.sort()) !== JSON.stringify((filters.languages || []).sort()) ||
    isPrimaryCare !== (filters.acceptsNewPatients || false);

  // Handle apply filters
  const handleApply = () => {
    onApplyFilters({
      distance: selectedDistance || undefined,
      gender: selectedGender || undefined,
      ageGroups: selectedAgeGroups.length > 0 ? selectedAgeGroups : undefined,
      hospitals: selectedHospitals.length > 0 ? selectedHospitals : undefined,
      languages: selectedLanguages.length > 0 ? selectedLanguages : undefined,
      acceptsNewPatients: isPrimaryCare ? true : undefined,
    });
    onClose();
  };

  // Navigate back to main view
  const goBack = () => setCurrentView('main');

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        if (currentView !== 'main') {
          goBack();
        } else {
          onClose();
        }
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, currentView, goBack, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Render main filter options list
  const renderMainView = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-secondary-a4 px-size-medium py-size-small z-10">
        <div className="flex items-center justify-center relative">
          <h2 className="text-2xl font-sharp-sans-semibold text-primary-a2">Filter Options</h2>
          <button
            onClick={onClose}
            className="absolute right-0 text-primary-a2 hover:text-primary-a3 transition-colors p-1"
            aria-label="Close filters"
          >
            <i className="bsw-icon-x text-2xl w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Filter Options List */}
      <div className="flex-1 overflow-y-auto">
        {/* Distance radius */}
        {distanceOptions.length > 0 && (
          <button
            onClick={() => setCurrentView('distance')}
            className="w-full flex items-center justify-between px-size-medium py-size-medium border-b border-secondary-a4 hover:bg-secondary-a5 transition-colors text-left"
          >
            <span className="text-lg font-sharp-sans-bold text-primary-a2">Distance radius</span>
            <i className="bsw-icon-chevron-right w-6 h-6 text-primary-a2" aria-hidden="true" />
          </button>
        )}

        {/* Gender */}
        {genderOptions.length > 0 && (
          <button
            onClick={() => setCurrentView('gender')}
            className="w-full flex items-center justify-between px-size-medium py-size-medium border-b border-secondary-a4 hover:bg-secondary-a5 transition-colors text-left"
          >
            <span className="text-lg font-sharp-sans-bold text-primary-a2">Gender</span>
            <i className="bsw-icon-chevron-right w-6 h-6 text-primary-a2" aria-hidden="true" />
          </button>
        )}

        {/* Ages Seen */}
        {ageGroups.length > 0 && (
          <button
            onClick={() => setCurrentView('ages')}
            className="w-full flex items-center justify-between px-size-medium py-size-medium border-b border-secondary-a4 hover:bg-secondary-a5 transition-colors text-left"
          >
            <span className="text-lg font-sharp-sans-bold text-primary-a2">Ages Seen</span>
            <i className="bsw-icon-chevron-right w-6 h-6 text-primary-a2" aria-hidden="true" />
          </button>
        )}

        {/* Works with these hospitals */}
        {hospitals.length > 0 && (
          <button
            onClick={() => setCurrentView('hospitals')}
            className="w-full flex items-center justify-between px-size-medium py-size-medium border-b border-secondary-a4 hover:bg-secondary-a5 transition-colors text-left"
          >
            <span className="text-lg font-sharp-sans-bold text-primary-a2">
              Works with these hospitals
            </span>
            <i className="bsw-icon-chevron-right w-6 h-6 text-primary-a2" aria-hidden="true" />
          </button>
        )}

        {/* Languages spoken */}
        {languages.length > 0 && (
          <button
            onClick={() => setCurrentView('languages')}
            className="w-full flex items-center justify-between px-size-medium py-size-medium border-b border-secondary-a4 hover:bg-secondary-a5 transition-colors text-left"
          >
            <span className="text-lg font-sharp-sans-bold text-primary-a2">Languages spoken</span>
            <i className="bsw-icon-chevron-right w-6 h-6 text-primary-a2" aria-hidden="true" />
          </button>
        )}

        {/* Primary Care Doctors Toggle */}
        <div className="px-size-small py-size-medium mt-size-small">
          <CTA
            text="Primary Care Doctors"
            onClick={() => setIsPrimaryCare(!isPrimaryCare)}
            variant={isPrimaryCare ? 'primary' : 'secondary'}
            size="large"
            fullWidth
            className="py-size-small"
          />
        </div>
      </div>

      {/* Apply Filters Button */}
      <div className="sticky bottom-0 bg-white border-t border-secondary-a4 px-size-small py-size-small">
        <CTA
          text="Apply Filters"
          onClick={handleApply}
          disabled={!hasActiveFilters}
          variant="primary"
          size="large"
          fullWidth
          className="py-size-small"
        />
      </div>
    </div>
  );

  // Render Distance filter detail view
  const renderDistanceView = () => (
    <div className="flex flex-col h-full bg-white">
      {/* Header with back button and close button */}
      <div className="sticky top-0 bg-white border-b border-secondary-a4 px-size-small py-size-small z-10">
        <div className="flex items-center justify-between">
          <button
            onClick={goBack}
            className="text-primary-a2 hover:text-primary-a3 transition-colors p-1"
            aria-label="Go back"
          >
            <i className="bsw-icon-chevron-left text-base" aria-hidden="true" />
          </button>
          <button
            onClick={onClose}
            className="text-primary-a2 hover:text-primary-a3 transition-colors p-1"
            aria-label="Close filters"
          >
            <i className="bsw-icon-x text-base" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Distance Options */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-size-medium">
          {distanceOptions.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-3 cursor-pointer group py-size-small border-b border-secondary-a5 last:border-b-0"
            >
              <input
                type="radio"
                name="distance"
                value={option.value}
                checked={selectedDistance === option.value}
                onChange={(e) => setSelectedDistance(e.target.value)}
                className="w-4 h-4 text-primary-a3 border-secondary-a3 focus:ring-primary-a3 cursor-pointer"
              />
              <span className="text-base font-sharp-sans-semibold text-primary-a2">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Footer with reset link and apply button */}
      <div className="sticky bottom-0 bg-white border-t border-secondary-a4 px-size-medium py-size-small">
        {selectedDistance && (
          <div className="flex justify-center mb-size-small">
            <button
              onClick={resetDistance}
              className="flex items-center gap-size-xsmall text-sm font-sharp-sans-bold text-primary-a3 hover:underline"
            >
              <span>Reset filter</span>
              <i className="bsw-icon-reset text-base" aria-hidden="true" />
            </button>
          </div>
        )}
        <CTA
          text="Apply Filters"
          onClick={handleApply}
          disabled={!hasActiveFilters}
          variant="primary"
          size="large"
          fullWidth
          className="py-size-small"
        />
      </div>
    </div>
  );

  // Render Gender filter detail view
  const renderGenderView = () => (
    <div className="flex flex-col h-full bg-white">
      {/* Header with back button and close button */}
      <div className="sticky top-0 bg-white border-b border-secondary-a4 px-4 py-4 z-10">
        <div className="flex items-center justify-between">
          <button
            onClick={goBack}
            className="text-primary-a2 hover:text-primary-a3 transition-colors p-1"
            aria-label="Go back"
          >
            <i className="bsw-icon-chevron-left text-base" aria-hidden="true" />
          </button>
          <button
            onClick={onClose}
            className="text-primary-a2 hover:text-primary-a3 transition-colors p-1"
            aria-label="Close filters"
          >
            <i className="bsw-icon-x text-base" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Gender Options */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-size-medium">
          {genderOptions.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-3 cursor-pointer group py-size-small border-b border-secondary-a5 last:border-b-0"
            >
              <input
                type="radio"
                name="gender"
                value={option.value}
                checked={selectedGender === option.value}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="w-4 h-4 text-primary-a3 border-secondary-a3 focus:ring-primary-a3 cursor-pointer"
              />
              <span className="text-base font-sharp-sans-semibold text-primary-a2">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Footer with reset link and apply button */}
      <div className="sticky bottom-0 bg-white border-t border-secondary-a4 px-size-medium py-size-small">
        {selectedGender && (
          <div className="flex justify-center mb-size-small">
            <button
              onClick={resetGender}
              className="flex items-center gap-size-xsmall text-sm font-sharp-sans-bold text-primary-a3 hover:underline"
            >
              <span>Reset filter</span>
              <i className="bsw-icon-reset text-base" aria-hidden="true" />
            </button>
          </div>
        )}
        <CTA
          text="Apply Filters"
          onClick={handleApply}
          disabled={!hasActiveFilters}
          variant="primary"
          size="large"
          fullWidth
          className="py-4"
        />
      </div>
    </div>
  );

  // Render Ages Seen filter detail view
  const renderAgesView = () => (
    <div className="flex flex-col h-full bg-white">
      {/* Header with back button and close button */}
      <div className="sticky top-0 bg-white border-b border-secondary-a4 px-size-small py-size-small z-10">
        <div className="flex items-center justify-between">
          <button
            onClick={goBack}
            className="text-primary-a2 hover:text-primary-a3 transition-colors p-1"
            aria-label="Go back"
          >
            <i className="bsw-icon-chevron-left text-base" aria-hidden="true" />
          </button>
          <button
            onClick={onClose}
            className="text-primary-a2 hover:text-primary-a3 transition-colors p-1"
            aria-label="Close filters"
          >
            <i className="bsw-icon-x text-base" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Age Group Options */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-size-medium">
          {ageGroups.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-3 cursor-pointer group py-size-small border-b border-secondary-a5 last:border-b-0"
            >
              <input
                type="checkbox"
                value={option.value}
                checked={selectedAgeGroups.includes(option.value)}
                onChange={() =>
                  handleCheckboxToggle(option.value, selectedAgeGroups, setSelectedAgeGroups)
                }
                className="w-4 h-4 text-primary-a3 border-secondary-a3 rounded focus:ring-primary-a3 cursor-pointer"
              />
              <span className="text-base font-sharp-sans-semibold text-primary-a2">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Footer with reset link and apply button */}
      <div className="sticky bottom-0 bg-white border-t border-secondary-a4 px-size-medium py-size-small">
        {selectedAgeGroups.length > 0 && (
          <div className="flex justify-center mb-size-small">
            <button
              onClick={resetAgeGroups}
              className="flex items-center gap-size-xsmall text-sm font-sharp-sans-bold text-primary-a3 hover:underline"
            >
              <span>Reset filter</span>
              <i className="bsw-icon-reset text-base" aria-hidden="true" />
            </button>
          </div>
        )}
        <CTA
          text="Apply Filters"
          onClick={handleApply}
          disabled={!hasActiveFilters}
          variant="primary"
          size="large"
          fullWidth
          className="py-4"
        />
      </div>
    </div>
  );

  // Render Hospitals filter detail view
  const renderHospitalsView = () => (
    <div className="flex flex-col h-full bg-white">
      {/* Header with back button and close button */}
      <div className="sticky top-0 bg-white border-b border-secondary-a4 px-size-small py-size-small z-10">
        <div className="flex items-center justify-between">
          <button
            onClick={goBack}
            className="text-primary-a2 hover:text-primary-a3 transition-colors p-1"
            aria-label="Go back"
          >
            <i className="bsw-icon-chevron-left text-base" aria-hidden="true" />
          </button>
          <button
            onClick={onClose}
            className="text-primary-a2 hover:text-primary-a3 transition-colors p-1"
            aria-label="Close filters"
          >
            <i className="bsw-icon-x text-base" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Hospital Options */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-size-medium">
          {hospitals.map((option) => (
            <label
              key={option.id}
              className="flex items-start gap-3 cursor-pointer group py-size-small border-b border-secondary-a5 last:border-b-0"
            >
              <input
                type="checkbox"
                value={option.value}
                checked={selectedHospitals.includes(option.value)}
                onChange={() =>
                  handleCheckboxToggle(option.value, selectedHospitals, setSelectedHospitals)
                }
                className="w-4 h-4 mt-0.5 text-primary-a3 border-secondary-a3 rounded focus:ring-primary-a3 cursor-pointer flex-shrink-0"
              />
              <span className="text-base font-sharp-sans-semibold text-primary-a2">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Footer with reset link and apply button */}
      <div className="sticky bottom-0 bg-white border-t border-secondary-a4 px-size-medium py-size-small">
        {selectedHospitals.length > 0 && (
          <div className="flex justify-center mb-size-small">
            <button
              onClick={resetHospitals}
              className="flex items-center gap-size-xsmall text-sm font-sharp-sans-bold text-primary-a3 hover:underline"
            >
              <span>Reset filter</span>
              <i className="bsw-icon-reset text-base" aria-hidden="true" />
            </button>
          </div>
        )}
        <CTA
          text="Apply Filters"
          onClick={handleApply}
          disabled={!hasActiveFilters}
          variant="primary"
          size="large"
          fullWidth
          className="py-4"
        />
      </div>
    </div>
  );

  // Render Languages filter detail view
  const renderLanguagesView = () => (
    <div className="flex flex-col h-full bg-white">
      {/* Header with back button and close button */}
      <div className="sticky top-0 bg-white border-b border-secondary-a4 px-size-small py-size-small z-10">
        <div className="flex items-center justify-between">
          <button
            onClick={goBack}
            className="text-primary-a2 hover:text-primary-a3 transition-colors p-1"
            aria-label="Go back"
          >
            <i className="bsw-icon-chevron-left text-base" aria-hidden="true" />
          </button>
          <button
            onClick={onClose}
            className="text-primary-a2 hover:text-primary-a3 transition-colors p-1"
            aria-label="Close filters"
          >
            <i className="bsw-icon-x text-base" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Language Options */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-size-medium">
          {languages.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-3 cursor-pointer group py-size-small border-b border-secondary-a5 last:border-b-0"
            >
              <input
                type="checkbox"
                value={option.value}
                checked={selectedLanguages.includes(option.value)}
                onChange={() =>
                  handleCheckboxToggle(option.value, selectedLanguages, setSelectedLanguages)
                }
                className="w-4 h-4 text-primary-a3 border-secondary-a3 rounded focus:ring-primary-a3 cursor-pointer"
              />
              <span className="text-base font-sharp-sans-semibold text-primary-a2">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Footer with reset link and apply button */}
      <div className="sticky bottom-0 bg-white border-t border-secondary-a4 px-size-medium py-size-small">
        {selectedLanguages.length > 0 && (
          <div className="flex justify-center mb-size-small">
            <button
              onClick={resetLanguages}
              className="flex items-center gap-size-xsmall text-sm font-sharp-sans-bold text-primary-a3 hover:underline"
            >
              <span>Reset filter</span>
              <i className="bsw-icon-reset text-base" aria-hidden="true" />
            </button>
          </div>
        )}
        <CTA
          text="Apply Filters"
          onClick={handleApply}
          disabled={!hasActiveFilters}
          variant="primary"
          size="large"
          fullWidth
          className="py-4"
        />
      </div>
    </div>
  );

  // Render desktop view (all filters visible at once)
  const renderDesktopView = () => (
    <div className="flex flex-col h-full max-h-[90vh]">
      {/* Header */}
      <div className="flex-shrink-0 bg-primary-c1 border-b border-secondary-a4 px-size-xlarge py-size-small z-10">
        <div className="flex items-center justify-center relative">
          <h2 className="text-2xl font-sharp-sans-semibold text-primary-a2">More Filters</h2>
          <button
            onClick={onClose}
            className="absolute right-0 flex items-center gap-size-xsmall text-primary-a3 hover:text-primary-a3-hover transition-colors"
            aria-label="Close filters"
          >
            <span className="text-sm font-sharp-sans-bold">Close</span>
            <i className="bsw-icon-x text-2xl" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-size-xlarge py-size-small overflow-y-auto">
        <div>
          {/* Gender Section */}
          {genderOptions.length > 0 && (
            <div className="pb-[50px]">
              <div className="flex items-center mb-size-small">
                <h3 className="text-lg font-sharp-sans-bold text-primary-a2">Gender</h3>
                {selectedGender && (
                  <div className="ml-size-xxlarge">
                    <CTA
                      text="Reset filter"
                      icon="bsw-icon-reset"
                      iconPosition="trailing"
                      onClick={resetGender}
                      variant="link"
                    />
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-size-small">
                {genderOptions.map((option) => (
                  <label
                    key={option.id}
                    className="flex items-center gap-size-xsmall cursor-pointer group"
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={option.value}
                      checked={selectedGender === option.value}
                      onChange={(e) => setSelectedGender(e.target.value)}
                      className="w-4 h-4 text-primary-a3 border-secondary-a4 focus:ring-primary-a3 cursor-pointer"
                    />
                    <span className="text-sm font-sharp-sans-semibold text-primary-a2 group-hover:text-primary-a3 transition-colors">
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Ages Seen Section */}
          {ageGroups.length > 0 && (
            <div className="pb-[50px]">
              <div className="flex items-center mb-size-small">
                <h3 className="text-lg font-sharp-sans-bold text-primary-a2">Ages Seen</h3>
                {selectedAgeGroups.length > 0 && (
                  <div className="ml-size-xxlarge">
                    <CTA
                      text="Reset filter"
                      icon="bsw-icon-reset"
                      iconPosition="trailing"
                      onClick={resetAgeGroups}
                      variant="link"
                    />
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-size-small">
                {ageGroups.map((option) => (
                  <label
                    key={option.id}
                    className="flex items-center gap-size-xsmall cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      value={option.value}
                      checked={selectedAgeGroups.includes(option.value)}
                      onChange={() =>
                        handleCheckboxToggle(option.value, selectedAgeGroups, setSelectedAgeGroups)
                      }
                      className="w-4 h-4 text-primary-a3 border-secondary-a4 rounded focus:ring-primary-a3 cursor-pointer"
                    />
                    <span className="text-sm font-sharp-sans-semibold text-primary-a2 group-hover:text-primary-a3 transition-colors">
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Works with these hospitals Section */}
          {hospitals.length > 0 && (
            <div className="pb-[50px]">
              <div className="flex items-center mb-size-small">
                <h3 className="text-lg font-sharp-sans-bold text-primary-a2">
                  Works with these hospitals
                </h3>
                {selectedHospitals.length > 0 && (
                  <div className="ml-size-xxlarge">
                    <CTA
                      text="Reset filter"
                      icon="bsw-icon-reset"
                      iconPosition="trailing"
                      onClick={resetHospitals}
                      variant="link"
                    />
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-size-small">
                {hospitals.map((option) => (
                  <label
                    key={option.id}
                    className="flex items-start gap-size-xsmall cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      value={option.value}
                      checked={selectedHospitals.includes(option.value)}
                      onChange={() =>
                        handleCheckboxToggle(option.value, selectedHospitals, setSelectedHospitals)
                      }
                      className="w-4 h-4 mt-0.5 text-primary-a3 border-secondary-a4 rounded focus:ring-primary-a3 cursor-pointer flex-shrink-0"
                    />
                    <span className="text-sm font-sharp-sans-semibold text-primary-a2 group-hover:text-primary-a3 transition-colors leading-tight">
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Languages Spoken Section */}
          {languages.length > 0 && (
            <div>
              <div className="flex items-center mb-size-small">
                <h3 className="text-lg font-sharp-sans-bold text-primary-a2">Languages Spoken</h3>
                {selectedLanguages.length > 0 && (
                  <div className="ml-size-xxlarge">
                    <CTA
                      text="Reset filter"
                      icon="bsw-icon-reset"
                      iconPosition="trailing"
                      onClick={resetLanguages}
                      variant="link"
                    />
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-size-small">
                {languages.map((option) => (
                  <label
                    key={option.id}
                    className="flex items-center gap-size-xsmall cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      value={option.value}
                      checked={selectedLanguages.includes(option.value)}
                      onChange={() =>
                        handleCheckboxToggle(option.value, selectedLanguages, setSelectedLanguages)
                      }
                      className="w-4 h-4 text-primary-a3 border-secondary-a4 rounded focus:ring-primary-a3 cursor-pointer"
                    />
                    <span className="text-sm font-sharp-sans-semibold text-primary-a2 group-hover:text-primary-a3 transition-colors">
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 bg-primary-c1 border-t border-secondary-a4 px-size-xlarge py-size-small flex justify-end">
        <CTA
          text="Apply Filters"
          variant="primary"
          size="default"
          fullWidth={false}
          disabled={!hasActiveFilters}
          onClick={handleApply}
          className="md:min-w-[200px]"
          ariaLabel="Apply selected filters"
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        className="fixed inset-0 z-50 sm:flex sm:items-center sm:justify-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="more-filters-title"
      >
        {/* Mobile View (< 640px) - Bottom-aligned Accordion Style */}
        <div className="sm:hidden fixed bottom-0 left-0 right-0 w-full max-w-[639px] h-full mx-auto bg-white shadow-xl overflow-hidden">
          {/* Render the appropriate mobile view */}
          {currentView === 'main' && renderMainView()}
          {currentView === 'distance' && renderDistanceView()}
          {currentView === 'gender' && renderGenderView()}
          {currentView === 'ages' && renderAgesView()}
          {currentView === 'hospitals' && renderHospitalsView()}
          {currentView === 'languages' && renderLanguagesView()}
        </div>

        {/* Desktop View (>= 640px) - All filters visible, centered */}
        <div className="hidden sm:block relative w-full max-w-3xl max-h-[90vh] bg-primary-c1 shadow-xl rounded-lg overflow-hidden">
          {renderDesktopView()}
        </div>
      </div>
    </>
  );
};
