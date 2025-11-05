import { JSX } from 'react';
import type { AppProps } from 'next/app';
import { I18nProvider } from 'next-localization';
import Bootstrap from 'src/Bootstrap';
import { SitecorePageProps } from '@sitecore-content-sdk/nextjs';
import scConfig from 'sitecore.config';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ThemeProvider } from 'src/core/context/ThemeContext';
import { AppProvider } from 'src/core/context/AppContext';
import '../../style/main.css';
import '../../style/global.scss';
import '../fonts/BSWSharpSans/cssOvverride/bsw-icons.scss';
import localFont from 'next/font/local';

// SharpSans Font Variants - Direct font family approach
const sharpSansThin = localFont({
  src: [
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-thin-woff2.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-thin-woff.woff',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-sharp-sans-thin',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

const sharpSansLight = localFont({
  src: [
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-light-woff2.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-light-woff.woff',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-sharp-sans-light',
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

const sharpSansMedium = localFont({
  src: [
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-medium-woff2.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-medium-woff.woff',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-sharp-sans-medium',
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

const sharpSansExtrabold = localFont({
  src: [
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-extrabold-woff2.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/BSWSharpSans/sharpsans/sharpsans-extrabold-woff.woff',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-sharp-sans-extrabold',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

// GT-Maru Font Variants
const gtMaruRegular = localFont({
  src: [
    {
      path: '../fonts/GT-Maru/GT-Maru-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-gt-maru-regular',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

const gtMaruBold = localFont({
  src: [
    {
      path: '../fonts/GT-Maru/GT-Maru-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-gt-maru-bold',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

const gtMaruBlack = localFont({
  src: [
    {
      path: '../fonts/GT-Maru/GT-Maru-Black.ttf',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-gt-maru-black',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

function App({ Component, pageProps }: AppProps<SitecorePageProps>): JSX.Element | null {
  const { dictionary, ...rest } = pageProps;

  return (
    <div
      className={`${sharpSansThin.variable} ${sharpSansLight.variable} ${sharpSansBook.variable} 
      ${sharpSansMedium.variable} ${sharpSansSemibold.variable} ${sharpSansBold.variable} ${sharpSansExtrabold.variable}
       ${gtMaruRegular.variable} ${gtMaruBold.variable} ${gtMaruBlack.variable}`}
    >
      <Bootstrap {...pageProps} />
      {/*
      // Use the next-localization (w/ rosetta) library to provide our translation dictionary to the app.
        // Note Next.js does not (currently) provide anything for translation, only i18n routing.
        // If your app is not multilingual, next-localization and references to it can be removed.
      */}
      <I18nProvider
        lngDict={dictionary}
        locale={pageProps.page?.locale || scConfig.defaultLanguage}
      >
        <AppProvider>
          <ThemeProvider>
            <Component {...rest} />
          </ThemeProvider>
        </AppProvider>
      </I18nProvider>
    </div>
  );
}

export default App;
