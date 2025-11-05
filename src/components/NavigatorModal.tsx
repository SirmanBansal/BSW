import { JSX, useState } from 'react';
import { CTA } from 'src/core/atom/CTA/CTA';
import { Dialog, DialogContent } from 'src/core/ui/dialog';
import localFont from 'next/font/local';
import {
  LocationCardProps,
  NavigatorModalProps,
} from 'src/core/molecules/NavigatorModal/NavigatorModal.types';
import { SitecoreImage } from 'src/core/atom';
import { RichText, Text } from '@sitecore-content-sdk/nextjs';

// Load SharpSans fonts directly in the component
const sharpSansBold = localFont({
  src: [
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-bold-woff2.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-bold-woff.woff',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-sharp-sans-bold',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

const sharpSansSemibold = localFont({
  src: [
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-semibold-woff2.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-semibold-woff.woff',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-sharp-sans-semibold',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

const sharpSansBook = localFont({
  src: [
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-book-woff2.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-book-woff.woff',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-sharp-sans-book',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

const LocationCard = ({ location }: { location: LocationCardProps }): JSX.Element => {
  const phoneData = location.PhoneNumber?.jsonValue?.value || '';
  const phoneEntries =
    phoneData
      .toString()
      .split('&')
      .map((entry: string) => {
        const [label, number] = entry.split('=').map((s) => s.trim());
        return { label, number };
      })
      .filter(
        (entry: { label: string; number: string }) => entry.number && entry.number.trim() !== ''
      ) ?? [];

  const isMultiple = phoneEntries.length > 1;
  return (
    <>
      <div
        className={`flex ${
          isMultiple ? 'flex-col sm:flex-row' : 'flex-row'
        }  align-center justify-between p-[20px] gap-4 bg-section-light w-full border-b border-secondary-a4`}
      >
        <div className="flex items-center gap-2">
          {location.Image?.jsonValue?.value?.src ? (
            <SitecoreImage
              className=" object-cover w-[50px] h-[50px] rounded-[8px] "
              field={location.Image?.jsonValue}
            />
          ) : (
            <>
              <svg
                width="50"
                height="50"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="0.5" y="0.5" width="99" height="99" rx="7.5" fill="white" />
                <rect x="0.5" y="0.5" width="99" height="99" rx="7.5" stroke="#DDDDDD" />
                <path d="M2 61.674H50V75.0691H2L2 61.674Z" fill="#FFC342" stroke="#FFC342" />
                <path d="M50 61.674H98V75.0691H50V61.674Z" fill="#FEE9BC" stroke="#FEE9BC" />
                <path
                  d="M62.6838 39.3043C62.6838 38.0713 63.6834 37.0718 64.9164 37.0718H77.579C78.812 37.0718 79.8115 38.0713 79.8115 39.3043V72.7644C79.8115 73.9973 78.812 74.9969 77.5789 74.9969H64.9164C63.6834 74.9969 62.6838 73.9973 62.6838 72.7644V39.3043Z"
                  fill="white"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M61.8466 39.3043C61.8466 37.6089 63.221 36.2346 64.9164 36.2346H77.579C79.2743 36.2346 80.6487 37.6089 80.6487 39.3043V72.7644C80.6487 74.4597 79.2743 75.8341 77.5789 75.8341H64.9164C63.221 75.8341 61.8466 74.4597 61.8466 72.7644V39.3043ZM64.9164 37.909C64.1457 37.909 63.521 38.5337 63.521 39.3043V72.7644C63.521 73.535 64.1457 74.1597 64.9164 74.1597H77.5789C78.3496 74.1597 78.9743 73.535 78.9743 72.7644V39.3043C78.9743 38.5337 78.3496 37.909 77.579 37.909H64.9164Z"
                  fill="#364248"
                />
                <path
                  d="M21.0901 39.3043C21.0901 38.0713 22.0897 37.0718 23.3227 37.0718H35.9853C37.2183 37.0718 38.2178 38.0713 38.2178 39.3043V72.7643C38.2178 73.9973 37.2183 74.9969 35.9853 74.9969H21.0901V39.3043Z"
                  fill="white"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M20.2529 39.3043C20.2529 37.6089 21.6273 36.2346 23.3227 36.2346H35.9853C37.6807 36.2346 39.055 37.6089 39.055 39.3043V72.7643C39.055 74.4597 37.6807 75.8341 35.9853 75.8341H20.2529V39.3043ZM23.3227 37.909C22.5521 37.909 21.9273 38.5337 21.9273 39.3043V74.1597H35.9853C36.7559 74.1597 37.3806 73.535 37.3806 72.7643V39.3043C37.3806 38.5337 36.7559 37.909 35.9853 37.909H23.3227Z"
                  fill="#364248"
                />
                <path d="M20.9766 60.0927L35.0969 74.2128H20.9766V60.0927Z" fill="#364248" />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M20.2529 39.3043C20.2529 37.6089 21.6273 36.2346 23.3227 36.2346H35.9853C37.6807 36.2346 39.055 37.6089 39.055 39.3043V72.7643C39.055 74.4597 37.6807 75.8341 35.9853 75.8341H20.2529V39.3043ZM23.3227 37.909C22.5521 37.909 21.9273 38.5337 21.9273 39.3043V74.1597H35.9853C36.7559 74.1597 37.3806 73.535 37.3806 72.7643V39.3043C37.3806 38.5337 36.7559 37.909 35.9853 37.909H23.3227Z"
                  fill="#364248"
                />
                <path
                  d="M36.9933 27.0697C36.9933 25.8367 37.9929 24.8372 39.2259 24.8372H61.6757C62.9087 24.8372 63.9083 25.8367 63.9083 27.0697V74.9962H36.9933V27.0697Z"
                  fill="white"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M36.1561 27.0697C36.1561 25.3744 37.5305 24 39.2259 24H61.6757C63.3711 24 64.7455 25.3744 64.7455 27.0697V75.8334H36.1561V27.0697ZM39.2259 25.6744C38.4552 25.6744 37.8305 26.2991 37.8305 27.0697V74.159H63.0711V27.0697C63.0711 26.2991 62.4463 25.6744 61.6757 25.6744H39.2259Z"
                  fill="#364248"
                />
                <path
                  d="M44.3323 56.8714C44.3323 56.3782 44.7321 55.9784 45.2253 55.9784H55.6734C56.1666 55.9784 56.5664 56.3782 56.5664 56.8714V74.8853H44.3323V56.8714Z"
                  fill="#FEE9BC"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M43.4951 56.8714C43.4951 55.9158 44.2698 55.1412 45.2253 55.1412H55.6734C56.6289 55.1412 57.4036 55.9158 57.4036 56.8714V75.7225H43.4951V56.8714ZM45.2253 56.8156C45.1945 56.8156 45.1695 56.8406 45.1695 56.8714V74.0481H55.7292V56.8714C55.7292 56.8406 55.7042 56.8156 55.6734 56.8156H45.2253Z"
                  fill="#364248"
                />
                <path
                  d="M56.5664 41.5129C56.5664 41.3896 56.4664 41.2897 56.3431 41.2897H52.5716C52.4483 41.2897 52.3484 41.1897 52.3484 41.0664V37.295C52.3484 37.1717 52.2484 37.0718 52.1251 37.0718H48.7736C48.6503 37.0718 48.5503 37.1717 48.5503 37.295V41.0664C48.5503 41.1897 48.4503 41.2897 48.327 41.2897H44.5556C44.4323 41.2897 44.3323 41.3896 44.3323 41.5129V44.8645C44.3323 44.9878 44.4323 45.0877 44.5556 45.0877H48.327C48.4503 45.0877 48.5503 45.1877 48.5503 45.311V49.0803C48.5503 49.2036 48.6503 49.3036 48.7736 49.3036H52.1251C52.2484 49.3036 52.3484 49.2036 52.3484 49.0803V45.311C52.3484 45.1877 52.4483 45.0877 52.5716 45.0877H56.3431C56.4664 45.0877 56.5664 44.9878 56.5664 44.8645V41.5129Z"
                  fill="#FEE9BC"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M47.7131 37.295C47.7131 36.7093 48.1879 36.2346 48.7736 36.2346H52.1251C52.7108 36.2346 53.1856 36.7093 53.1856 37.295V40.4525H56.3431C56.9288 40.4525 57.4036 40.9273 57.4036 41.5129V44.8645C57.4036 45.4501 56.9288 45.9249 56.3431 45.9249H53.1856V49.0803C53.1856 49.666 52.7108 50.1408 52.1251 50.1408H48.7736C48.1879 50.1408 47.7131 49.666 47.7131 49.0803V45.9249H44.5556C43.9699 45.9249 43.4951 45.4501 43.4951 44.8645V41.5129C43.4951 40.9273 43.9699 40.4525 44.5556 40.4525H47.7131V37.295ZM49.3875 37.909V41.0664C49.3875 41.6521 48.9127 42.1269 48.327 42.1269H45.1695V44.2505H48.327C48.9127 44.2505 49.3875 44.7253 49.3875 45.311V48.4664H51.5112V45.311C51.5112 44.7253 51.986 44.2505 52.5716 44.2505H55.7292V42.1269H52.5716C51.986 42.1269 51.5112 41.6521 51.5112 41.0664V37.909H49.3875Z"
                  fill="#364248"
                />
                <path d="M25.4264 45.9692H33.2117V50.4179H25.4264V45.9692Z" fill="#FFF8E6" />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M24.5892 45.9692C24.5892 45.5068 24.9641 45.132 25.4264 45.132H33.2117C33.6741 45.132 34.049 45.5068 34.049 45.9692V50.4179C34.049 50.8803 33.6741 51.2551 33.2117 51.2551H25.4264C24.9641 51.2551 24.5892 50.8803 24.5892 50.4179V45.9692ZM26.2636 46.8064V49.5807H32.3745V46.8064H26.2636Z"
                  fill="#364248"
                />
                <path d="M67.6879 45.9692H75.4733V50.4179H67.6879V45.9692Z" fill="#FFF8E6" />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M66.8507 45.9692C66.8507 45.5068 67.2256 45.132 67.6879 45.132H75.4733C75.9356 45.132 76.3105 45.5068 76.3105 45.9692V50.4179C76.3105 50.8803 75.9356 51.2551 75.4733 51.2551H67.6879C67.2256 51.2551 66.8507 50.8803 66.8507 50.4179V45.9692ZM68.5251 46.8064V49.5807H74.636V46.8064H68.5251Z"
                  fill="#364248"
                />
                <path d="M67.6879 57.089H75.4733V61.5377H67.6879V57.089Z" fill="#FFF8E6" />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M66.8507 57.089C66.8507 56.6266 67.2256 56.2518 67.6879 56.2518H75.4733C75.9356 56.2518 76.3105 56.6266 76.3105 57.089V61.5377C76.3105 62.0001 75.9356 62.3749 75.4733 62.3749H67.6879C67.2256 62.3749 66.8507 62.0001 66.8507 61.5377V57.089ZM68.5251 57.9262V60.7005H74.636V57.9262H68.5251Z"
                  fill="#364248"
                />
                <path
                  d="M25.4264 57.089H33.2117V61.5377L27.206 61.5377L25.4264 59.7026V57.089Z"
                  fill="#FFF8E6"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M24.5892 57.089C24.5892 56.6266 24.9641 56.2518 25.4264 56.2518H33.2117C33.6741 56.2518 34.049 56.6266 34.049 57.089V61.5377C34.049 61.7598 33.9607 61.9727 33.8037 62.1297C33.6467 62.2867 33.4338 62.3749 33.2117 62.3749L27.206 62.3749C26.9795 62.3749 26.7626 62.2831 26.605 62.1205L24.8254 60.2854C24.6739 60.1292 24.5892 59.9202 24.5892 59.7026V57.089ZM26.2636 57.9262V59.3633L27.5603 60.7005L32.3745 60.7005V57.9262H26.2636Z"
                  fill="#364248"
                />
                <path
                  d="M33.918 26.6022C33.918 25.6274 34.7083 24.8372 35.6831 24.8372H65.1004C66.0752 24.8372 66.8654 25.6274 66.8654 26.6022C66.8654 27.577 66.0752 28.3672 65.1004 28.3672H35.6831C34.7083 28.3672 33.918 27.577 33.918 26.6022Z"
                  fill="#FFC342"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M33.0808 26.6022C33.0808 25.1651 34.2459 24 35.6831 24H65.1004C66.5376 24 67.7026 25.1651 67.7026 26.6022C67.7026 28.0394 66.5376 29.2044 65.1004 29.2044H35.6831C34.2459 29.2044 33.0808 28.0394 33.0808 26.6022ZM35.6831 25.6744C35.1707 25.6744 34.7553 26.0898 34.7553 26.6022C34.7553 27.1146 35.1707 27.53 35.6831 27.53H65.1004C65.6128 27.53 66.0282 27.1146 66.0282 26.6022C66.0282 26.0898 65.6128 25.6744 65.1004 25.6744H35.6831Z"
                  fill="#364248"
                />
              </svg>
            </>
          )}

          <div className="flex flex-col gap-[0.375rem]">
            <div className=" text-base font-sharp-sans-bold leading-4 text-primary-a2">
              <Text field={location.Alias?.jsonValue} />
            </div>

            <div className="text-xs font-sharp-sans-semibold leading-[120%] text-base-foreground">
              <Text field={location.Location?.jsonValue} />
            </div>
          </div>
        </div>
        <div className=" flex items-center justify-center sm:justify-start md:gap-2  ">
          {isMultiple ? (
            <>
              {phoneEntries.map(
                ({ label, number }: { label: string; number: string }, idx: number) => {
                  const isLast = idx === phoneEntries.length - 1;
                  return (
                    <a
                      href={`tel:${number}`}
                      className={` flex flex-col md:flex-row items-center md:items-start gap-2 px-1 md:px-0  border-r border-[#DDD] md:border-r-0 ${
                        isLast ? 'border-r-0' : 'border-r'
                      } w-1/3 sm:w-auto`}
                      key={idx}
                    >
                      <div className="flex   w-9 h-9 justify-center items-center gap-2.5  w-9 h-9 ">
                        <i className="bsw-icon-phone text-2xl leading-none text-primary-a2"></i>
                      </div>
                      <div className="  sm:min-w-[116px] md:min-w-[140px] flex flex-col justify-center items-center  md:items-start gap-0.5">
                        <p className="text-xs font-sharp-sans-bold leading-4 text-primary-a2 text-center md:text-left">
                          {label}
                        </p>
                        <p className="text-sm font-sharp-sans-bold text-primary-a3 "> {number}</p>
                      </div>
                    </a>
                  );
                }
              )}
            </>
          ) : phoneEntries.length > 0 ? (
            <a
              href={`tel:${phoneEntries[0].number}`}
              className="flex flex-col md:flex-row items-center  gap-2"
            >
              <div className="flex w-9 h-9 justify-center items-center gap-2.5  w-9 h-9 ">
                <i className="bsw-icon-phone text-2xl leading-none text-primary-a2"></i>
              </div>
              <p className="text-sm font-sharp-sans-bold text-primary-a3 text-center md:text-left sm:min-w-[116px] md:min-w-[140px]">
                {phoneEntries[0].number}
              </p>
            </a>
          ) : null}
        </div>
      </div>
    </>
  );
};

const NavigatorModal = (props: NavigatorModalProps): JSX.Element => {
  const [open, setOpen] = useState(false);

  const heading = props.fields?.data?.datasource?.Heading?.jsonValue;
  const description = props.fields?.data?.datasource?.Description?.jsonValue;
  const buttonText = props.fields?.data?.datasource?.NavigationButtonText?.jsonValue?.value || '';
  const locations = props.fields?.data?.datasource?.children?.results || [];

  return (
    <>
      <CTA
        text={buttonText as string}
        variant="primary"
        iconPosition="trailing"
        size="large"
        className="px-4 py-2 [&_span]:font-sharp-sans-bold [&_span]:text-sm"
        ariaLabel="Start your journey today"
        onClick={() => setOpen(true)}
      />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className={`w-full h-full max-h-screen max-w-none rounded-none data-[state=open]:animate-in 
        bg-white
        md:flex md:w-[62rem] md:min-w-[40rem] md:max-w-[62rem]  md:h-auto md:max-h-[90vh] 
        md:flex-col md:justify-center md:items-center md:gap-9 md:left-[50%] md:top-[50%] 
        md:translate-x-[-50%] md:translate-y-[-50%] ${sharpSansBold.variable} ${sharpSansSemibold.variable} ${sharpSansBook.variable}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="navigator-modal-heading"
          aria-describedby="navigator-modal-description"
        >
          <div className="w-[100vw] md:w-full max-h-[100vh] md:max-h-[90vh] h-full flex flex-col gap-9 items-center justify-start p-9">
            {/* Header Section */}
            <div className="flex gap-9 items-start justify-center w-full">
              <div className="flex flex-col gap-4 flex-1">
                <div className="text-2xl font-sharp-sans-bold leading-8 text-primary-a3">
                  <Text field={heading} />
                </div>

                <div className="text-sm font-sharp-sans-semibold leading-5 text-primary-a2">
                  <RichText field={description} />
                </div>
              </div>
              {/* Close button */}
              <CTA
                onClick={() => setOpen(false)}
                iconPosition="icon-only"
                icon="x"
                variant="ghost"
                className="border border-secondary-a4 rounded-full w-[2.75rem] h-[2.75rem] shrink-0 
                  [&_i.bsw-icon-x]:text-2xl 
                  [&_i.bsw-icon-x]:text-primary-a3 "
                ariaLabel="Close modal"
              />
            </div>

            <div className="flex flex-col w-full overflow-y-auto custom-scrollbar">
              {locations?.length > 0 &&
                locations?.map((location, index) => {
                  return <LocationCard location={location} key={index} />;
                })}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default NavigatorModal;
