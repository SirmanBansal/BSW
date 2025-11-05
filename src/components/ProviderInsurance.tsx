import { JSX, useState, useMemo, useEffect } from 'react';
import { useI18n } from 'next-localization';
// Import UI components
import {
  Accordion as UIAccordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from 'src/core/ui/accordion';

// Import component types
import type {
  InsuranceItem,
  ProviderInsuranceProps,
  AccordionItem as ProcessedAccordionItem,
} from './ProviderInsurance.types';

const ProviderInsurance = (props: ProviderInsuranceProps): JSX.Element => {
  const { t } = useI18n();
  const [searchValue, setSearchValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expandedValue, setExpandedValue] = useState<string>('');
  const id = props.params?.RenderingIdentifier;

  const isLabelFloated = isFocused || searchValue.length > 0;

  // Get modal content from props
  const modalContent =
    props.rendering?.fields?.data?.InsuranceModal?.insuranceModalText?.jsonValue?.value || '';

  // Handle modal close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false);
      }
    };

    if (isModalOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  // Handle click outside modal to close
  const handleModalBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      setIsModalOpen(false);
    }
  };

  // Parse insurance data from props
  const insuranceData = useMemo(() => {
    try {
      const jsonString =
        props.rendering?.fields?.data?.ProviderInsuranceDetails?.insurance?.jsonValue?.value;

      if (jsonString) {
        const parsedData: InsuranceItem[] = JSON.parse(jsonString);

        // Group by carrier
        const groupedByCarrier = parsedData.reduce((acc, item) => {
          const carrier = item.insurancePlanCarrier;
          if (!acc[carrier]) {
            acc[carrier] = [];
          }
          acc[carrier].push(item.insuranceProduct);
          return acc;
        }, {} as Record<string, string[]>);

        // Convert to accordion format
        const accordionData: ProcessedAccordionItem[] = Object.entries(groupedByCarrier).map(
          ([carrier, products], index) => ({
            id: `carrier-${index}`,
            url: '',
            name: carrier.toLowerCase().replace(/\s+/g, '-'),
            displayName: carrier,
            fields: {
              Header: { value: `${carrier} (${products.length} plans)` },
              Content: {
                value: `<ul>${products.map((product) => `<li>${product}</li>`).join('')}</ul>`,
              },
            },
          })
        );

        return accordionData;
      }
      return [];
    } catch (error) {
      console.error('Error parsing insurance data:', error);
      return [];
    }
  }, [props.rendering?.fields?.data?.ProviderInsuranceDetails?.insurance?.jsonValue?.value]);

  // Filter insurance data based on search - search in both titles (Header) and descriptions (Content)
  const filteredInsuranceData = useMemo(() => {
    if (!searchValue.trim()) {
      return insuranceData;
    }

    const searchTerm = searchValue.toLowerCase();
    return insuranceData.filter((item) => {
      // Search in header (title)
      const headerMatch = item.fields.Header.value.toLowerCase().includes(searchTerm);

      // Search in content (description) - strip HTML tags for text search
      const contentText = item.fields.Content.value.replace(/<[^>]*>/g, '').toLowerCase();
      const contentMatch = contentText.includes(searchTerm);

      return headerMatch || contentMatch;
    });
  }, [insuranceData, searchValue]);

  // Auto-expand accordion when only one result
  useEffect(() => {
    if (filteredInsuranceData.length === 1 && searchValue.trim()) {
      setExpandedValue('item-0');
    } else if (filteredInsuranceData.length !== 1) {
      setExpandedValue('');
    }
  }, [filteredInsuranceData.length, searchValue]);
  return (
    <>
      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: var(--color-primary-b2) var(--color-secondary-a5);
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: var(--spacing-size-small);
          background-color: var(--color-secondary-a5);
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background-color: var(--color-secondary-a5);
          border-radius: 0;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: var(--color-primary-b2);
          border-radius: var(--rounded-lg);
          box-shadow: var(--shadow-light);
          border-top: var(--spacing-size-xxsmall) solid var(--color-secondary-a5);
          border-bottom: var(--spacing-size-xxsmall) solid var(--color-secondary-a5);
          border-left: var(--spacing-size-xsmall) solid var(--color-secondary-a5);
          border-right: var(--spacing-size-xsmall) solid var(--color-secondary-a5);
          background-clip: padding-box;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: var(--color-primary-b1);
        }

        /* Last anchor only styles */
        .modal-content a:last-of-type {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
        }
      `}</style>

      <div className={`${props.params?.styles} bg-primary-c1`} id={id}>
        <div className="flex flex-col gap-size-medium w-full">
          {/* Search Bar - Full Width */}
          <div className="w-full flex flex-col items-start">
            <div className="flex flex-col gap-size-xsmall items-start w-full">
              <div className="flex flex-col gap-size-xsmall items-start w-full">
                <div className="bg-primary-c1 h-[62px] rounded-lg w-full relative">
                  <div className="box-border flex gap-size-small h-[62px] items-center overflow-hidden px-size-small py-size-small w-full">
                    <div>
                      <span className="bsw-icon-search text-secondary-a2"></span>
                    </div>
                    <div className="flex-1 relative font-sharp-sans font-semibold max-w-full overflow-hidden">
                      {/* Floating Label */}
                      <div
                        className={`absolute transition-all duration-200 ease-in-out pointer-events-none text-secondary-a2 ${
                          isLabelFloated
                            ? 'text-xs top-0 transform -translate-y-0'
                            : 'text-sm top-1/2 transform -translate-y-1/2'
                        }`}
                      >
                        {t('Insuranceplanorcarrier')}
                      </div>

                      {/* Input Field */}
                      <input
                        type="text"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        className={`w-full max-w-full bg-transparent border-none outline-none text-primary-a2 text-sm leading-5 font-semibold ${
                          isLabelFloated ? 'pt-size-small' : 'pt-size-none'
                        } ${searchValue ? 'pr-size-small' : ''}`}
                        style={{ maxWidth: '100%' }}
                      />

                      {/* Clear/Close Icon */}
                      {searchValue && (
                        <button
                          type="button"
                          onClick={() => setSearchValue('')}
                          className="absolute right-size-small top-1/2 transform -translate-y-1/2 text-secondary-a2 hover:text-primary-a2 transition-colors duration-200"
                          aria-label="Clear search"
                        >
                          <span className="bsw-icon-x"></span>
                        </button>
                      )}
                    </div>
                  </div>
                  <div
                    className={`absolute inset-0 pointer-events-none rounded-lg border transition-colors duration-200 ${
                      isFocused ? 'border-secondary-a2' : 'border-secondary-a4'
                    }`}
                  />
                </div>

                <div className="font-sharp-sans font-semibold text-secondary-a2 text-xs text-right w-full">
                  {t('Bysearchingyouagreeto')}{' '}
                  <span
                    className="text-primary-a3 cursor-pointer hover:underline"
                    onClick={() => setIsModalOpen(true)}
                  >
                    {t('theseterms')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Insurance Carriers Accordion - Full Width */}
          <div className="w-full flex flex-col items-start">
            {filteredInsuranceData.length > 0 ? (
              <div className="w-full max-h-[486px] overflow-y-auto custom-scrollbar">
                {/* Main Insurance Accordion - Using UI Components Directly */}
                <UIAccordion
                  type="single"
                  collapsible
                  value={expandedValue}
                  onValueChange={setExpandedValue}
                  className="w-full font-satoshi"
                >
                  {filteredInsuranceData.map((item, index) => {
                    const isFirst = index === 0;
                    const isLast = index === filteredInsuranceData.length - 1;
                    const isOnlyItem = filteredInsuranceData.length === 1;

                    return (
                      <AccordionItem
                        key={item.id}
                        value={`item-${index}`}
                        className={`border border-secondary-a4 p-size-small hover:border-primary-b2 hover:bg-secondary-b2 hover:cursor-pointer focus:rounded-md focus:bg-transparent focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)] transition-all duration-200 group ${
                          isOnlyItem ? 'rounded-lg' : ''
                        } ${!isOnlyItem && isFirst ? 'rounded-t-lg' : ''} ${
                          !isOnlyItem && isLast ? 'rounded-b-lg border-t-0' : ''
                        } ${!isOnlyItem && !isFirst && !isLast ? 'border-t-0' : ''}`}
                      >
                        <AccordionTrigger className="text-sm font-bold group-hover:underline group-hover:text-primary-a2 !font-satoshi text-primary-a3">
                          {item.fields.Header.value}
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="[&_p]:text-sm [&_p]:font-semibold [&_p]:!font-sharp-sans [&_p]:text-primary-a2 [&_p]:leading-5 [&_ul]:space-y-4 [&_li]:text-sm [&_li]:font-semibold [&_li]:!font-sharp-sans [&_li]:leading-5 [&_li]:text-primary-a2 [&_li:first-child]:mt-4">
                            <div dangerouslySetInnerHTML={{ __html: item.fields.Content.value }} />
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </UIAccordion>
              </div>
            ) : searchValue.trim() ? (
              <div className="bg-secondary-b2 border border-secondary-a4 rounded-lg p-size-medium w-full max-w-full relative">
                <div className="flex flex-col gap-size-xsmall items-start justify-center w-full max-w-full">
                  <div className="font-sharp-sans font-semibold text-primary-a3 text-2xl leading-8 text-center w-full max-w-full break-words">
                    {t('Notfoundresultstitle')}
                  </div>
                  <div className="font-sharp-sans font-semibold text-secondary-a2 text-lg leading-7 text-center w-full max-w-full break-words overflow-hidden">
                    {t('Notfoundresultsdescription')} &ldquo;{searchValue}&rdquo;
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-secondary-a2 p-size-small w-full max-w-full">
                <p className="mb-size-xsmall max-w-full break-words overflow-hidden">
                  {t('Noinsurancedataavailable')}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Terms Modal */}
        {isModalOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-end md:items-center justify-center z-100 p-size-small"
            onClick={handleModalBackdropClick}
          >
            <div
              className="bg-primary-c1 rounded-lg md:rounded-lg rounded-t-lg w-full md:w-[69%] max-h-[90vh] overflow-y-auto custom-scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-size-large py-size-xsmall border-b border-secondary-a4">
                <h2 className="font-sharp-sans font-semibold text-primary-a2 text-2xl text-center flex-1">
                  {t('Terms')}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="flex items-center gap-size-xsmall text-primary-a3 font-sharp-sans font-bold text-sm"
                >
                  {t('closemodal')}
                  <span className="bsw-icon-x"></span>
                </button>
              </div>

              {/* Modal Content */}
              <div className="px-size-large py-size-small">
                <div
                  className="modal-content font-sharp-sans [&_a]:font-bold [&_a]:text-primary-a3 [&_a]:underline [&_a]:cursor-pointer text-secondary-a2 text-lg leading-7"
                  dangerouslySetInnerHTML={{ __html: modalContent }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ProviderInsurance;
