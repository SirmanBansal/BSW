// components/atoms/SitecoreImage.tsx
import { Image as ContentSdkImage, ImageField } from '@sitecore-content-sdk/nextjs';
import { useEditor } from 'src/hooks/useEditor';
import { ComponentProps } from 'react';
import Image from 'next/image';

interface SitecoreImageProps extends ComponentProps<typeof ContentSdkImage> {
  field?: ImageField;
  className?: string;
  fill?: boolean;
  priority?: boolean;
}

export const SitecoreImage = ({
  field,
  className,
  fill,
  priority,
  ...rest
}: SitecoreImageProps) => {
  const isEditing = useEditor();

  if (isEditing) {
    return (
      <ContentSdkImage
        field={field}
        className={className}
        fill={fill}
        priority={priority}
        {...rest}
      />
    );
  }

  if (!field?.value?.src) {
    return null;
  }

  const imageProps = fill
    ? {
        fill: true,
      }
    : {
        width: field?.value?.width ? parseFloat(field.value.width.toString()) : 300,
        height: field?.value?.height ? parseFloat(field.value.height.toString()) : 300,
      };

  const altText = (field?.value?.alt || '') as string;
  const src = field.value.src;

  // Handle both direct URLs and Sitecore Content Hub URLs
  const imageUrl = src.startsWith('http')
    ? src
    : `https://bswh-p-001-delivery.sitecorecontenthub.cloud${src}`;

  return (
    <Image
      src={imageUrl}
      alt={altText}
      {...imageProps}
      className={className}
      priority={priority}
      unoptimized={src.includes('sitecorecontenthub.cloud')} // Skip optimization for Content Hub images
    />
  );
};
