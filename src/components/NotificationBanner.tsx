import { useEffect, useId, useMemo, useState } from 'react';
import type {
  NotificationBannerProps as SitecoreNotificationBannerProps,
  BannerVariant,
  InternalBannerProps,
} from 'src/types/NotificationBanner.types';
import { RichText } from '@sitecore-content-sdk/nextjs';
import { CTA, LinkTarget } from 'src/core/atom';

const VARIANT_STYLES: Record<
  BannerVariant,
  {
    container: string;
    border: string;
    text: string;
    link: string;
    linkHover: string;
    close: string;
    closeHover: string;
  }
> = {
  yellow: {
    container: 'bg-[--color-secondary-b2]',
    border: 'border-[--color-secondary-b1]',
    text: 'text-[--color-primary-a2] text-sm',
    link: 'text-[--color-primary-a2] text-sm',
    linkHover: 'hover:text-primary-a3 hover:text-[--color-bsw-blue]',
    close: 'text-[--color-primary-a2]',
    closeHover: 'hover:bg-[--color-secondary-b1]',
  },
  'dark-yellow': {
    container: 'bg-[--color-secondary-b1]',
    border: 'border-[--color-secondary-b1]',
    text: 'text-[--color-primary-a2] text-sm',
    link: 'text-[--color-primary-a2] text-sm',
    linkHover: 'hover:text-primary-a3 hover:text-[--color-bsw-blue]',
    close: 'text-[--color-primary-a2]',
    closeHover: 'hover:bg-[--color-secondary-b2]',
  },
  pink: {
    container: 'bg-[--color-system-b3]',
    border: 'border-[--color-system-b2]',
    text: 'text-[--color-primary-a2] text-sm',
    link: 'text-[--color-primary-a2] text-sm',
    linkHover: 'hover:text-primary-a3 hover:text-[--color-bsw-blue]',
    close: 'text-[--color-primary-a2]',
    closeHover: 'hover:bg-[--color-system-b2]',
  },
  'dark-pink': {
    container: 'bg-[--color-system-b2]',
    border: 'border-[--color-system-b2]',
    text: 'text-[--color-primary-c1] text-sm',
    link: 'text-[--color-primary-c1] text-sm',
    linkHover: 'hover:text-primary-a3 hover:text-[--color-bsw-blue]',
    close: 'text-[--color-primary-c1]',
    closeHover: 'hover:bg-[--color-system-b3]',
  },
  green: {
    container: 'bg-[--color-system-a2]',
    border: 'border-[--color-system-a1]',
    text: 'text-[--color-primary-a2] text-sm',
    link: 'text-[--color-primary-a2] text-sm',
    linkHover: 'hover:text-primary-a3 hover:text-[--color-bsw-blue]',
    close: 'text-[--color-primary-a2]',
    closeHover: 'hover:bg-[--color-system-a1]',
  },
  'dark-green': {
    container: 'bg-[--color-system-a1]',
    border: 'border-[--color-system-a1]',
    text: 'text-[--color-primary-c1] text-sm',
    link: 'text-[--color-primary-c1] text-sm',
    linkHover: 'hover:text-primary-a3 hover:text-[--color-bsw-blue]',
    close: 'text-[--color-primary-c1]',
    closeHover: 'hover:bg-[--color-system-a2]',
  },
};

function safeKey(id: string) {
  return `notification_banner_dismissed:${id}`;
}

function usePersistentDismiss(bannerId: string, defaultDismissed?: boolean) {
  const [dismissed, setDismissed] = useState<boolean>(true); // start hidden
  const [initialized, setInitialized] = useState<boolean>(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(safeKey(bannerId));
      if (stored === 'true') {
        setDismissed(true);
      } else {
        setDismissed(!!defaultDismissed);
      }
    } catch {
      setDismissed(!!defaultDismissed);
    } finally {
      setInitialized(true);
    }
  }, [bannerId, defaultDismissed]);

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(safeKey(bannerId), 'true');
    } catch (error) {
      console.error('Failed to set banner dismissal in localStorage:', error);
    }
  };

  return { dismissed, initialized, dismiss };
}

function NotificationBannerInternal(props: InternalBannerProps) {
  const {
    bannerId,
    icon,
    closeIcon,
    title,
    description,
    variant = 'yellow',
    className = '',
    cta,
    defaultDismissed,
    onDismiss,
  } = props;
  const { dismissed, initialized, dismiss } = usePersistentDismiss(bannerId, defaultDismissed);
  const generatedId = useId();
  const regionId = useMemo(
    () => `notification-region-${bannerId || generatedId}`,
    [bannerId, generatedId]
  );

  const styles = VARIANT_STYLES[variant];

  if (!initialized || dismissed) return null;

  const handleDismiss = () => {
    dismiss();
    if (onDismiss) onDismiss(bannerId);
  };

  return (
    <section
      id={regionId}
      role="region"
      aria-label={title ? `Notification: ${title}` : 'Notification banner'}
      className={['w-full border rounded-[10px]', styles.container, styles.border, className].join(
        ' '
      )}
    >
      {/* Layout wrapper */}
      <div className={'grid grid-cols-[auto,1fr,auto,auto] items-start px-[16px] py-[12px]'}>
        {/* Desktop/Tablet icon column */}
        <div className="flex items-start mr-[12px]">{icon}</div>

        {/* Text + CTA (stack below on small screens) */}
        <div className="min-w-0">
          {title && (
            <h2 className={[styles.text, 'sm:block font-sharp-sans-bold font-bold'].join(' ')}>
              {title}
            </h2>
          )}
          {description && (
            <RichText
              className={[
                styles.text,
                'mt-1 font-sharp-sans-semibold',
                '[&_*]:font-sharp-sans-semibold',
                // lists
                '[&_ul]:ml-[21px] [&_ul]:list-none [&_li]:relative [&_li]:mb-1',
                '[&_li::before]:content-["•"] [&_li::before]:absolute [&_li::before]:left-[-12px]',
                '[&_li::before]:top-1/2 [&_li::before]:-translate-y-1/2 [&_li::before]:text-[15px] [&_li::before]:text-current',
              ].join(' ')}
              field={description}
            />
          )}
          {/* CTA below text on small and tablet */}
          {cta && (
            <div className="mt-2 md:hidden">
              <CTA
                text={cta.label ?? cta.field?.value?.text}
                variant="link"
                href={`${cta.field?.value?.href}`}
                // target={cta.field?.value?.target as CtaTarget}
                iconPosition="trailing"
                icon="arrow"
              />
            </div>
          )}
        </div>

        <div className="flex h-full sm:items-center">
          {/* Inline CTA on desktop (3rd grid column) */}
          <div className="hidden md:flex md:items-center md:justify-end mr-12">
            {cta && (
              <CTA
                text={cta.label ?? cta.field?.value?.text}
                variant="link"
                href={`${cta.field?.value?.href}`}
                target={cta.field?.value?.target as LinkTarget | undefined}
                iconPosition="trailing"
                icon="arrow"
              />
            )}
          </div>

          {/* Desktop/Tablet dismiss button in its own rightmost column */}
          <div className="sm:mt-0 sm:mr-0 sm:flex sm:items-start sm:justify-end">
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={handleDismiss}
              className={[
                'ml-auto inline-flex  items-center justify-center rounded-full focus:outline-none transition-colors p-1',
                styles.close,
                styles.closeHover,
              ].join(' ')}
            >
              {closeIcon}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Map Sitecore values to internal variant keys
function mapBackgroundColor(value?: string): BannerVariant {
  switch ((value || '').toLowerCase()) {
    case 'light yellow':
    case 'yellow':
      return 'yellow';
    case 'dark yellow':
      return 'dark-yellow';
    case 'light pink':
      return 'pink';
    case 'dark pink':
      return 'dark-pink';
    case 'light green':
      return 'green';
    case 'dark green':
      return 'dark-green';
    default:
      return 'yellow';
  }
}

export function NotificationBanner(props: SitecoreNotificationBannerProps) {
  const { fields, rendering } = props;

  const generatedId = useId();
  const bannerId = rendering.uid ?? generatedId;

  const variant = mapBackgroundColor(fields?.BackgroundColor?.value as unknown as string);

  const leadingIcon = fields?.BannerIcon?.value?.src ? (
    <img
      src={fields.BannerIcon.value.src}
      alt={String(fields.BannerIcon.value.alt ?? '')}
      width={Number(fields.BannerIcon.value.width || 24)}
      height={Number(fields.BannerIcon.value.height || 24)}
    />
  ) : undefined;

  const closeIconNode = fields?.CloseIcon?.value?.src ? (
    <img
      src={fields.CloseIcon.value.src}
      alt=""
      aria-hidden="true"
      width={Number(fields.CloseIcon.value.width || 24)}
      height={Number(fields.CloseIcon.value.height || 24)}
      className="h-4 w-4"
    />
  ) : undefined;
  const ctaField = fields?.BannerLink;
  const cta = ctaField?.value?.href
    ? {
        field: ctaField,
        label: ctaField.value.text,
        target: (ctaField.value.target as LinkTarget) || undefined,
      }
    : undefined;

  return (
    <NotificationBannerInternal
      bannerId={bannerId}
      icon={leadingIcon}
      closeIcon={closeIconNode}
      title={(fields?.BannerTitle?.value as unknown as string) || undefined}
      description={fields?.BannerText}
      variant={variant}
      cta={cta}
    />
  );
}

// Back-compat named exports
export const Default = NotificationBanner;
export const Error = NotificationBanner;
