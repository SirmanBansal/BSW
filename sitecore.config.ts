import { defineConfig } from '@sitecore-content-sdk/nextjs/config';
/**
 * @type {import('@sitecore-content-sdk/nextjs/config').SitecoreConfig}
 * See the documentation for `defineConfig`:
 * https://doc.sitecore.com/xmc/en/developers/content-sdk/the-sitecore-configuration-file.html
 */
export default defineConfig({
  // Build performance optimization - only generate static paths for production exports
  generateStaticPaths: process.env.NODE_ENV === 'production' && process.env.EXPORT_MODE === 'true',
});
