import { JSX } from 'react';
import { PageTitleBannerProps } from 'src/core/molecules/PageTitleBanner/PageTitleBanner.type';
import MediaWithBackgroundComponent from 'src/core/molecules/PageTitleBanner/MediaWithBackground';

const ContentSection = (props: PageTitleBannerProps): JSX.Element | null => {
  const id = props.params.RenderingIdentifier;

  // Don't render anything if there's no content
  if (!props.fields?.Title?.value && !props.params?.DynamicPlaceholderId) {
    return null;
  }

  return (
    <div className={props.params.styles} id={id}>
      <MediaWithBackgroundComponent
        fields={props.fields}
        params={props.params}
        rendering={props.rendering}
        headerTag={props.params.HeaderTag || 'h2'}
      />
    </div>
  );
};

export const Default = ContentSection;
export const MediaWithBackground = ContentSection;
