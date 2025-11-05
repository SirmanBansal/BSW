import { FC, useState } from 'react';
import { useI18n } from 'next-localization';
import Link from 'next/link';
import { Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { MedicalReviewProps } from './MedicalReview.types';
import {
  useMedicalReviewData,
  MedicalReviewData,
  SourceItemData,
} from 'src/core/molecules/MedicalReview/useMedicalReviewData';

const MedicalReview: FC<MedicalReviewProps> = (props) => {
  const { fields, rendering } = props;
  const i18n = useI18n();
  const { page } = useSitecore();
  const isEditing = page?.mode?.isEditing || page?.mode?.isPreview;
  const [activeTab, setActiveTab] = useState<'SOURCES' | 'HISTORY'>('SOURCES');
  const { historyData, sourceData, loading } = useMedicalReviewData(
    rendering.dataSource || '',
    'en'
  );

  if (loading) {
    return <div className="text-secondary-a2 text-center py-8">Loading...</div>;
  }

  // Filter entries to only show ones with both date and writer info
  const validEntries = historyData.filter((entry) => entry.date && entry.writtenBy);

  return (
    <div>
      {fields?.Heading && (
        <Text field={fields.Heading} tag="h2" className="bsw-title-4 mb-4" editable={isEditing} />
      )}
      {validEntries[0]?.lastUpdated && (
        <p className="text-sm text-secondary-a2 mb-4 font-sharp-sans-semibold">
          {i18n.t('Lastmedicallyreviewedon') || 'Last medically reviewed on'}{' '}
          {validEntries[0].lastUpdated}
        </p>
      )}

      {/* Tabs - Show if at least one tab should be visible */}
      {((sourceData.length > 0 && fields?.SourcesTitle) || fields?.HistoryTitle || isEditing) && (
        <div className="flex gap-4 mb-4">
          {/* Sources Tab - Only show if there's source data OR in editing mode */}
          {(sourceData.length > 0 || isEditing) && fields?.SourcesTitle && (
            <button
              className={`flex items-center ${
                activeTab === 'SOURCES' ? 'border-b-4 border-primary-b2' : ''
              }`}
              onClick={() => setActiveTab('SOURCES')}
              aria-selected={activeTab === 'SOURCES'}
              role="tab"
            >
              <i
                className="bsw-icon-information text-primary-a2 pl-2 before:w-[18px] before:h-[18px] before:inline-block"
                aria-hidden="true"
              />
              <Text
                field={fields.SourcesTitle}
                tag="span"
                className={`text-base font-sharp-sans-semibold leading-4 p-2 uppercase ${
                  activeTab === 'SOURCES' ? 'text-primary-a2' : 'text-secondary-a2'
                }`}
                editable={isEditing}
              />
            </button>
          )}

          {/* History Tab - Show if HistoryTitle field exists */}
          {fields?.HistoryTitle && (
            <button
              className={`flex items-center ${
                activeTab === 'HISTORY' || sourceData.length === 0
                  ? 'border-b-4 border-primary-b2'
                  : ''
              }`}
              onClick={() => setActiveTab('HISTORY')}
              aria-selected={activeTab === 'HISTORY' || sourceData.length === 0}
              role="tab"
            >
              <i
                className="bsw-icon-clock text-primary-a2 pl-2 before:w-[18px] before:h-[18px] before:inline-block"
                aria-hidden="true"
              />
              <Text
                field={fields.HistoryTitle}
                tag="span"
                className={`text-base font-sharp-sans-semibold leading-4 p-2 uppercase ${
                  activeTab === 'HISTORY' ? 'text-primary-a2' : 'text-secondary-a2'
                }`}
                editable={isEditing}
              />
            </button>
          )}
        </div>
      )}

      {/* Timeline Section - Show when History tab is active OR when there's no source data */}
      {(activeTab === 'HISTORY' || sourceData.length === 0) && validEntries.length > 0 && (
        <div className="mt-10 space-y-6">
          {validEntries.map((entry: MedicalReviewData, index: number) => {
            const isLastItem = index === validEntries.length - 1;

            return (
              <div key={index} className="flex">
                {/* Timeline container */}
                <div className="w-[14px] relative flex flex-col items-center">
                  {/* Current version dot (only for first item) */}
                  {index === 0 && (
                    <div className="w-3 h-3 rounded-full bg-primary-b2 border-2 border-primary-b2" />
                  )}

                  {/* Vertical line connecting current version to date (only for first item) */}
                  {index === 0 && <div className="w-[2px] h-[30px] bg-primary-b2" />}

                  {/* Date dot */}
                  <div className="w-3 h-3 rounded-full bg-white border-2 border-primary-b2" />

                  {/* Vertical line to next item (don't show for last item) */}
                  {!isLastItem && <div className="w-[2px] flex-grow bg-primary-b2" />}
                </div>

                {/* Content container with 16px spacing */}
                <div className="flex flex-col gap-2 ml-4">
                  {index === 0 && (
                    <h3 className="text-sm font-sharp-sans-bold text-secondary-a2 leading-[14px]">
                      {i18n.t('Currentversion') || 'Current version'}
                    </h3>
                  )}

                  {index === 0 && (
                    <div className="mt-6">
                      <p className="text-sm font-sharp-sans-bold text-primary-a2 leading-[14px]">
                        {entry.date}
                      </p>
                    </div>
                  )}

                  {index !== 0 && (
                    <h3 className="text-sm font-sharp-sans-bold text-secondary-a2 leading-[14px]">
                      {entry.date}
                    </h3>
                  )}

                  {entry.writtenBy && (
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-sharp-sans-semibold text-secondary-a2 leading-[14.4px]">
                        {i18n.t('Writtenby') || 'Written by'}:
                      </p>
                      <Link
                        href="#"
                        className="text-xs text-interaction-active-border underline font-sharp-sans-semibold [text-underline-position:from-font] leading-[14.4px]"
                      >
                        {entry.writtenBy}
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sources Section - Show when Sources tab is active and there's data */}
      {activeTab === 'SOURCES' && sourceData.length > 0 && (
        <div className="mt-10 space-y-4">
          {sourceData.map((source: SourceItemData, index: number) => (
            <div
              key={index}
              className="bg-secondary-b2 border border-secondary-a4 rounded-lg p-6 w-full"
            >
              <p className="font-sharp-sans-semibold text-lg leading-7 text-secondary-a2">
                {source.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MedicalReview;
