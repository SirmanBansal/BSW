import { JSX } from 'react';
import { SocialLink, SocialLinksProps } from 'src/types/SocialLinks.types';
import { SitecoreLink } from 'src/core/atom/Link';
import { SitecoreImage } from 'src/core/atom/Images';

export const Default = (props: SocialLinksProps): JSX.Element => {
  const items = props.fields?.items || [];
  const id = props.params?.RenderingIdentifier;

  return (
    <div className={`${props.params?.styles || ''}`} id={id}>
      <div className="flex flex-wrap md:flex-nowrap md:items-center w-full sm:w-auto">
        {items.map((socialLink: SocialLink, socialIndex: number) => (
          <SitecoreLink
            key={socialIndex}
            field={{
              ...socialLink.fields.SocialLink,
              value: {
                ...socialLink.fields.SocialLink.value,
                target:
                  socialLink.fields.SocialLink.value?.class === 'translate'
                    ? '_blank'
                    : socialLink.fields.SocialLink.value?.target,
                rel:
                  socialLink.fields.SocialLink.value?.class === 'translate'
                    ? 'noopener noreferrer'
                    : socialLink.fields.SocialLink.value?.rel,
              },
            }}
            className={`${
              socialLink.fields.SocialLink.value?.class === 'translate'
                ? 'group flex items-center gap-[8px] py-2 px-4 border border-secondary-a4 rounded-full translate ml-20 hover:bg-interaction-hover-bg hover:text-primary-a2 hover:border-primary-b2 !hover:text-primary-a2'
                : socialIndex === 0
                ? 'pl-4 pr-2 py-4'
                : socialIndex === items.length - 1
                ? 'pl-2 pr-4 py-4'
                : 'px-2 py-4'
            } block ${socialLink.fields.SocialLink.value?.class || ''}`}
          >
            <SitecoreImage
              field={socialLink.fields.SocialIcon}
              className={`max-w-12 h-auto rounded-full dark:bg-secondary-foreground ${
                socialLink.fields.SocialLink.value?.class === 'translate'
                  ? 'group-hover:brightness-0 !h-6 !w-6 hover:!h-6 hover:!w-6'
                  : ''
              }`}
              editable={true}
              width={24}
              height={24}
            />
            {socialLink.fields.SocialLink.value?.class === 'translate' && (
              <span className="text-sm leading-[14px] font-bold">
                {socialLink.fields.SocialLink.value?.text}
              </span>
            )}
          </SitecoreLink>
        ))}
      </div>
    </div>
  );
};
