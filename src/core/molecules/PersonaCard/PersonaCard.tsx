import { RichText, Text } from '@sitecore-content-sdk/nextjs';
import Link from 'next/link';
import { JSX } from 'react';
import { PersonaCardFields } from './PersonaCard.types';
import { Card } from 'src/core/ui/card';
import { SitecoreImage } from 'src/core/atom/Images';

export const PersonaCard = (props: PersonaCardFields): JSX.Element => {
  const { fields, params: { HeaderTag: headingTag, HideImage } = {} } = props;

  const hideImage = HideImage === '1';

  // Reusable text field styles
  const textFieldClassName =
    'font-sharp-sans-semibold text-sm leading-[19.6px] text-secondary-a2 overflow-hidden text-ellipsis [&_p]:m-0 [&_span]:!bg-transparent [&_span]:!text-inherit';

  // Reusable link styles
  const linkClassName =
    'font-sharp-sans-semibold text-sm leading-[19.6px] text-ex-link-light overflow-hidden text-ellipsis hover:underline hover:text-primary-a2 hover:decoration-primary-a2';

  return (
    <section className="mx-auto">
      <Card className="bsw-flex flex-col h-full border border-border rounded-lg overflow-hidden">
        {/* Image Area - Prominent */}
        {fields?.ProviderImage?.value && !hideImage && (
          <div className="relative overflow-hidden w-full">
            <SitecoreImage
              field={fields.ProviderImage}
              className="object-cover w-full h-full aspect-[3/4]"
              priority
            />
          </div>
        )}

        {/* Text Area */}
        <div className="flex flex-col px-3 pt-3 pb-6 gap-2">
          {/* Provider Name - Bold text (not clickable) */}
          {fields?.ProviderName?.value && (
            <Text
              tag={headingTag || 'h3'}
              field={fields.ProviderName}
              className="font-sharp-sans-semibold text-base leading-4 text-primary-a2"
            />
          )}

          {/* Title/Designation - Secondary text */}
          {fields?.Title?.value && (
            <div className={textFieldClassName}>
              <RichText field={fields.Title} />
            </div>
          )}

          {/* Role(s) / Position - Secondary text */}
          {fields?.Role?.value && (
            <div className={textFieldClassName}>
              <RichText field={fields.Role} />
            </div>
          )}

          {/* Specialties */}
          {fields?.Specialties?.value && (
            <div className={textFieldClassName}>
              <RichText field={fields.Specialties} />
            </div>
          )}

          {/* City, State (Combined) */}
          {fields?.ProviderCityState?.value && (
            <div className={textFieldClassName}>
              <RichText field={fields.ProviderCityState} />
            </div>
          )}

          {/* Phone Number (link) */}
          {fields?.PhoneNumber?.value && (
            <Link href={`tel:${fields.PhoneNumber.value}`} className={linkClassName}>
              {fields.PhoneNumber.value}
            </Link>
          )}

          {/* Email (plain text with mailto link) */}
          {fields?.Email?.value && (
            <Link href={`mailto:${fields.Email.value}`} className={linkClassName}>
              {fields.Email.value}
            </Link>
          )}

          {/* Degree, Graduation Year (Combined) */}
          {fields?.ProviderDegreeGraduationYear?.value && (
            <div className={textFieldClassName}>
              <RichText field={fields.ProviderDegreeGraduationYear} />
            </div>
          )}

          {/* Schooling */}
          {fields?.Schooling?.value && (
            <div className={textFieldClassName}>
              <RichText field={fields.Schooling} />
            </div>
          )}

          {/* Post Grad Activity, City and State (Combined) */}
          {fields?.ProviderPostGradActivityCityState?.value && (
            <div className={textFieldClassName}>
              <RichText field={fields.ProviderPostGradActivityCityState} />
            </div>
          )}

          {/* Description */}
          {fields?.Description?.value && (
            <div className={textFieldClassName}>
              <RichText field={fields.Description} />
            </div>
          )}
        </div>
      </Card>
    </section>
  );
};
