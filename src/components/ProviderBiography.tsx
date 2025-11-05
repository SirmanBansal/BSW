import React, { useMemo } from 'react';
import { RichText } from '@sitecore-content-sdk/nextjs';
import { useI18n } from 'next-localization';
// Data interfaces
interface AgeGroup {
  id: number;
  name: string;
  ageGroupId: number;
  createdDate: string;
  modifiedDate: string;
  healthSystemID: string | null;
}

interface Training {
  id: string;
  educationFieldOfStudy: string;
  educationGraduationBeginyear: string;
  educationGraduationyear: string;
  educationInstitution: string;
  educationDescription: string;
}

interface BoardCertification {
  boardCertificationName: string;
  boardCertificationSpecialty: string;
  boardCertificationYear: string | null;
}

interface HospitalAffiliation {
  billingTIN: string | null;
  name: string;
  rank: string;
  type: string;
  locationId: number;
}

interface ProviderBiographyProps {
  fields?: {
    data?: {
      contextItem?: {
        providerBiography?: { jsonValue?: { value?: string } };
        providerAgeGroupsSeen?: { jsonValue?: { value?: string } };
        providerLanguage?: { jsonValue?: { value?: string } } | null;
        providerTraining?: { jsonValue?: { value?: string } };
        providerBoardCertifications?: { jsonValue?: { value?: string } };
        providerHospitalAffiliations?: { jsonValue?: { value?: string } };
      };
    };
  };
  params?: Record<string, string>;
  rendering?: {
    componentName?: string;
    dataSource?: string;
    uid?: string;
  };
  className?: string;
}

const ProviderBiography: React.FC<ProviderBiographyProps> = ({ fields, className = '' }) => {
  const { t } = useI18n();
  // Parse JSON fields with error handling (moved before early return to follow Rules of Hooks)
  const ageGroups = useMemo(() => {
    try {
      const jsonValue = fields?.data?.contextItem?.providerAgeGroupsSeen?.jsonValue?.value;
      if (!jsonValue) return [];
      return JSON.parse(jsonValue) as AgeGroup[];
    } catch (error) {
      return [];
    }
  }, [fields?.data?.contextItem?.providerAgeGroupsSeen?.jsonValue?.value]);

  const training = useMemo(() => {
    try {
      const jsonValue = fields?.data?.contextItem?.providerTraining?.jsonValue?.value;
      if (!jsonValue) return [];
      return JSON.parse(jsonValue) as Training[];
    } catch (error) {
      return [];
    }
  }, [fields?.data?.contextItem?.providerTraining?.jsonValue?.value]);

  const boardCertifications = useMemo(() => {
    try {
      const jsonValue = fields?.data?.contextItem?.providerBoardCertifications?.jsonValue?.value;
      if (!jsonValue) return [];
      return JSON.parse(jsonValue) as BoardCertification[];
    } catch (error) {
      return [];
    }
  }, [fields?.data?.contextItem?.providerBoardCertifications?.jsonValue?.value]);

  const hospitalAffiliations = useMemo(() => {
    try {
      const jsonValue = fields?.data?.contextItem?.providerHospitalAffiliations?.jsonValue?.value;
      if (!jsonValue) return [];
      return JSON.parse(jsonValue) as HospitalAffiliation[];
    } catch (error) {
      return [];
    }
  }, [fields?.data?.contextItem?.providerHospitalAffiliations?.jsonValue?.value]);

  // Early return if no data
  if (!fields?.data?.contextItem) {
    return (
      <div className={`provider-biography ${className}`}>
        <div className="text-center text-muted-foreground p-8">
          <p>Provider information is not available.</p>
        </div>
      </div>
    );
  }

  // Data extraction with safe access
  const biography = fields?.data?.contextItem?.providerBiography?.jsonValue?.value || '';
  const language = fields?.data?.contextItem?.providerLanguage?.jsonValue?.value || '';

  // Render bullet point icon matching Figma design
  const BulletIcon = () => (
    <div className="w-6 h-6 flex items-center justify-center">
      <span className="bsw-icon-chip w-6 h-6 text-primary-b2"></span>
    </div>
  );

  return (
    <div className={`provider-biography bg-white ${className}`}>
      <div className="flex flex-col gap-10 bsw-container">
        {/* Biography Section */}
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-sharp-sans-semibold text-primary-a2 leading-none">
            {t('Biography')}
          </h2>
          <div className="text-lg font-sharp-sans-semibold text-secondary-a2 leading-7">
            <RichText field={{ value: biography }} />
          </div>
        </div>

        {/* Age Groups */}
        {ageGroups.length > 0 && (
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-20 sm:items-start">
            <div className="w-full sm:w-48 sm:flex-shrink-0">
              <h3 className="text-lg font-sharp-sans-bold text-primary-a2 leading-7">
                {t('AgesSeen')}
              </h3>
            </div>
            <div className="flex-1 space-y-2">
              {ageGroups.map((group, index) => (
                <div key={index} className="flex items-center gap-2">
                  <BulletIcon />
                  <span className="text-lg font-sharp-sans-semibold text-secondary-a2 leading-7">
                    {group.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {language && (
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-20 sm:items-start">
            <div className="w-full sm:w-48 sm:flex-shrink-0">
              <h3 className="text-lg font-sharp-sans-bold text-primary-a2 leading-7">
                {t('LanguagesSpoken')}
              </h3>
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <BulletIcon />
                <span className="text-lg font-sharp-sans-semibold text-secondary-a2 leading-7">
                  {language}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Education & Training */}
        {training.length > 0 && (
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-20 sm:items-start">
            <div className="w-full sm:w-48 sm:flex-shrink-0">
              <h3 className="text-lg font-sharp-sans-bold text-primary-a2 leading-7">
                {t('Education')}
              </h3>
            </div>
            <div className="flex-1 space-y-2">
              {training.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <BulletIcon />
                  <span className="text-lg font-sharp-sans-semibold text-secondary-a2 leading-7">
                    {item.educationInstitution}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Board Certifications */}
        {boardCertifications.length > 0 && (
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-20 sm:items-start">
            <div className="w-full sm:w-48 sm:flex-shrink-0">
              <h3 className="text-lg font-sharp-sans-bold text-primary-a2 leading-7">
                {t('Certifications')}
              </h3>
            </div>
            <div className="flex-1 space-y-2">
              {boardCertifications.map((cert, index) => (
                <div key={index} className="flex items-center gap-2">
                  <BulletIcon />
                  <span className="text-lg font-sharp-sans-semibold text-secondary-a2 leading-7">
                    {cert.boardCertificationName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hospital Affiliations */}
        {hospitalAffiliations.length > 0 && (
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-20 sm:items-start">
            <div className="w-full sm:w-48 sm:flex-shrink-0">
              <h3 className="text-lg font-sharp-sans-bold text-primary-a2 leading-7">
                {t('HospitalAffiliations')}
              </h3>
            </div>
            <div className="flex-1 space-y-2">
              {hospitalAffiliations.map((hospital, index) => (
                <div key={index} className="flex items-center gap-2">
                  <BulletIcon />
                  <span className="text-lg font-sharp-sans-semibold text-secondary-a2 leading-7">
                    {hospital.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const Default = ProviderBiography;
export default ProviderBiography;
