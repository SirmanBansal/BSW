import { createGraphQLClientFactory } from '@sitecore-content-sdk/nextjs/client';
import { useState, useEffect } from 'react';
import scConfig from 'sitecore.config';

const MEDICAL_REVIEW_QUERY = `
  query MedicalReview($datasource: String!, $language: String!) {
    datasource: item(path: $datasource, language: $language) {
      fields {
        name
        jsonValue
      }
      children(first: 5) {
        results {
          name
          fields {
            name
            jsonValue
          }
          children(first: 5) {
            results {
              name
              fields {
                name
                jsonValue
              }
            }
          }
        }
      }
    }
  }
`;

export interface MedicalReviewData {
  date: string;
  writtenBy?: string;
  editedBy?: string;
  medicallyReviewedBy?: string;
  copyEditedBy?: string;
  lastUpdated?: string;
}

export interface SourceItemData {
  description: string;
}

export const useMedicalReviewData = (datasource: string, language: string) => {
  const [historyData, setHistoryData] = useState<MedicalReviewData[]>([]);
  const [sourceData, setSourceData] = useState<SourceItemData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!datasource) {
        setLoading(false);
        return;
      }

      try {
        const graphQLClient = createGraphQLClientFactory({
          api: scConfig.api,
          retries: scConfig.retries.count,
          retryStrategy: scConfig.retries.retryStrategy,
        })();
        const response = await graphQLClient.request(MEDICAL_REVIEW_QUERY, {
          datasource,
          language,
        });

        interface Field {
          name: string;
          jsonValue: {
            value: string;
          };
        }

        interface HistoryItem {
          name: string;
          fields: Field[];
        }

        interface HistoryFolder {
          name: string;
          children: {
            results: HistoryItem[];
          };
        }

        interface RawData {
          datasource: {
            fields: Field[];
            children: {
              results: HistoryFolder[];
            };
          };
        }

        const parseHistoryData = (rawData: RawData): MedicalReviewData[] => {
          // Get the root level __Updated field first
          const rootFields = rawData?.datasource?.fields || [];
          const updatedField = rootFields.find((f) => f.name === '__Updated');
          const updatedDate = updatedField?.jsonValue?.value || '';
          const formattedUpdatedDate = updatedDate
            ? new Date(updatedDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })
            : '';

          // Find the HistoryFolder in children
          const historyFolder = rawData?.datasource?.children?.results?.find(
            (child) => child.name === 'HistoryFolder'
          );

          if (!historyFolder?.children?.results) {
            return [];
          }

          return historyFolder.children.results.map((entry) => {
            const fields = entry.fields.reduce<Record<string, { value: string }>>((acc, field) => {
              acc[field.name] = field.jsonValue;
              return acc;
            }, {});

            // Get date from the Date field
            const dateField = entry.fields.find((field) => field.name === 'Date');
            const rawDate = dateField?.jsonValue?.value || '';

            let formattedDate = '';
            if (rawDate) {
              try {
                // Handle Sitecore date format (e.g., "2025-02-11T00:00:00Z")
                const date = new Date(rawDate);
                if (!isNaN(date.getTime())) {
                  formattedDate = date.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  });
                }
              } catch (e) {
                // Silently handle invalid date format
              }
            }

            // Use the root level updated date for all entries

            return {
              date: formattedDate,
              writtenBy: fields.WrittenBy?.value || '',
              editedBy: fields.EditedBy?.value || '',
              medicallyReviewedBy: fields.MedicallyReviewedBy?.value || '',
              copyEditedBy: fields.CopyEditedBy?.value || '',
              lastUpdated: formattedUpdatedDate, // This is now the root level updated date
            };
          });
        };

        const parseSourceData = (rawData: RawData): SourceItemData[] => {
          // Find the SourceFolder in children
          const sourceFolder = rawData?.datasource?.children?.results?.find(
            (child) => child.name === 'SourceFolder'
          );

          if (!sourceFolder?.children?.results) {
            return [];
          }

          return sourceFolder.children.results.map((entry) => {
            const descriptionField = entry.fields.find((field) => field.name === 'Description');
            return {
              description: descriptionField?.jsonValue?.value || '',
            };
          });
        };

        setHistoryData(parseHistoryData(response as RawData));
        setSourceData(parseSourceData(response as RawData));
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
        setHistoryData([]);
        setSourceData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [datasource, language]);

  return {
    historyData,
    sourceData,
    loading,
    error,
  };
};
