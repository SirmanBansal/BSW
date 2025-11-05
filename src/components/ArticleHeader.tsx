import { SitecoreImage } from 'src/core/atom/Images';
import Link from 'next/link';

interface ArticleHeaderProps {
  fields?: {
    data?: {
      SocialShareFields?: {
        children?: {
          results?: Array<{
            title?: { jsonValue?: { value?: string } };
            socialIcon?: { jsonValue?: { value?: { src?: string; alt?: string } } };
            sharelink?: { jsonValue?: { value?: { href?: string } } };
          }>;
        };
      };
      ArticleHeaderDetails?: {
        title?: { jsonValue?: { value?: string } };
        Topic?: {
          name?: string;
          pageTitle?: { value?: string };
        };
        Authors?: {
          targetItems?: Array<{
            name?: string;
            Title?: { jsonValue?: { value?: string } };
            url?: { url?: string };
            ProviderProfileLink?: { jsonValue?: { value?: { href?: string } } };
          }>;
        };
        publishDate?: { jsonValue?: { value?: string } };
        headerImage?: {
          jsonValue?: { value?: { src?: string; height?: string; width?: string; alt?: string } };
        };
      };
    };
  };
}

export const Default = ({ fields }: ArticleHeaderProps) => {
  const articleData = fields?.data?.ArticleHeaderDetails;
  // Format the publish date
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    });
  };
  const handleNativeShare = async (title: string) => {
    try {
      const currentUrl = window.location.href;
      const articleTitle = title || '';
      if (navigator.share) {
        await navigator.share({ title: articleTitle, url: currentUrl });
      }
    } catch (err) {}
  };

  return (
    <div className="flex flex-col items-start justify-center gap-6  ">
      <div className="flex flex-col items-start justify-center gap-4">
        <h1 className="text-primary-a2  font-sharp-sans-bold text-3xl ">
          {articleData?.title?.jsonValue?.value || ''}
        </h1>

        <div className="flex flex-wrap items-center gap-1 text-secondary-a2 font-sharp-sans text-sm">
          {articleData?.Topic?.name ? (
            <Link
              href={`/blog/${articleData.Topic.name}`}
              className="text-primary-a2 hover:text-primary-a3-hover cursor-pointer transition-colors duration-200"
            >
              <span className="category  uppercase tracking-wide font-sharp-sans-bold">
                {articleData.Topic.pageTitle?.value || ''}
              </span>
            </Link>
          ) : (
            <span className="category text-primary-a2 uppercase tracking-wide font-sharp-sans-bold">
              {articleData?.Topic?.pageTitle?.value || ''}
            </span>
          )}

          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="16"
              viewBox="0 0 15 16"
              fill="none"
            >
              <path
                d="M13.75 1.75L1.25 14.25"
                stroke="var(--color-secondary-a8)"
                strokeWidth="1.33"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          {articleData?.Authors?.targetItems?.[0]?.url?.url ? (
            <Link
              href={articleData.Authors.targetItems[0].url.url}
              className="hover:text-primary-a3-hover cursor-pointer transition-colors duration-200"
            >
              <span className="author font-sharp-sans-semibold">
                by {articleData.Authors.targetItems[0].Title?.jsonValue?.value || ''}
              </span>
            </Link>
          ) : (
            <span className="author font-sharp-sans-semibold">
              by {articleData?.Authors?.targetItems?.[0]?.Title?.jsonValue?.value || ''}
            </span>
          )}

          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="16"
              viewBox="0 0 15 16"
              fill="none"
            >
              <path
                d="M13.75 1.75L1.25 14.25"
                stroke="var(--color-secondary-a8)"
                strokeWidth="1.33"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span className="author font-sharp-sans-semibold">
            {formatDate(articleData?.publishDate?.jsonValue?.value)}
          </span>
        </div>
        <div className="flex items-center gap-[1.3125rem]">
          {fields?.data?.SocialShareFields?.children?.results?.map((socialItem, index) => {
            const title = socialItem?.title?.jsonValue?.value;
            const iconSrc = socialItem?.socialIcon?.jsonValue?.value?.src;
            const iconAlt = socialItem?.socialIcon?.jsonValue?.value?.alt || title || '';
            const shareLink = socialItem?.sharelink?.jsonValue?.value?.href;

            // Generate fallback URLs for social sharing if shareLink is empty
            const getFallbackUrl = (platform: string) => {
              const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
              const articleTitle = articleData?.title?.jsonValue?.value || '';

              switch (platform?.toLowerCase()) {
                case 'facebook':
                  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    currentUrl
                  )}`;
                case 'x':
                case 'twitter':
                  return `https://twitter.com/intent/tweet?url=${encodeURIComponent(
                    currentUrl
                  )}&text=${encodeURIComponent(articleTitle)}`;
                case 'pinterest':
                  return `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
                    currentUrl
                  )}&media=${encodeURIComponent(
                    articleData?.headerImage?.jsonValue?.value?.src || ''
                  )}&description=${encodeURIComponent(articleTitle)}`;
                default:
                  return currentUrl;
              }
            };

            const finalUrl = shareLink || getFallbackUrl(title || '');

            // Handle Share button specially
            if (title?.toLowerCase() === 'share') {
              return (
                <button
                  key={index}
                  className="cursor-pointer"
                  onClick={() => handleNativeShare(articleData?.title?.jsonValue?.value || '')}
                >
                  {iconSrc ? (
                    <SitecoreImage
                      field={{ value: { src: iconSrc, alt: iconAlt } }}
                      className="w-6 h-6"
                    />
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                      viewBox="0 0 16 22"
                      fill="none"
                    >
                      <path
                        d="M12 4L10.58 5.42L8.99 3.83V15H7.01V3.83L5.42 5.42L4 4L8 0L12 4ZM16 9V20C16 21.1 15.1 22 14 22H2C0.89 22 0 21.1 0 20V9C0 7.89 0.89 7 2 7H5V9H2V20H14V9H11V7H14C15.1 7 16 7.89 16 9Z"
                        fill="var(--color-primary-a3)"
                      />
                    </svg>
                  )}
                </button>
              );
            }

            // Regular social media links
            return (
              <Link
                key={index}
                href={finalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className=""
              >
                {iconSrc ? (
                  <SitecoreImage
                    field={{ value: { src: iconSrc, alt: iconAlt } }}
                    className="w-6 h-6"
                  />
                ) : (
                  <div className="w-6 h-6 bg-gray-300 rounded" title={title} />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {articleData?.headerImage?.jsonValue?.value && (
        <div className="w-full">
          <SitecoreImage
            field={articleData.headerImage.jsonValue}
            className="object-cover w-full h-full  aspect-[16/10]"
          />
        </div>
      )}
    </div>
  );
};
export default Default;
