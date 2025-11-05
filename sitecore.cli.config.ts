import config from './sitecore.config';
import { defineCliConfig } from '@sitecore-content-sdk/nextjs/config-cli';
import { generateSites, generateMetadata, extractFiles } from '@sitecore-content-sdk/nextjs/tools';

export default defineCliConfig({
  build: {
    commands: [
      generateMetadata(),
      generateSites({
        scConfig: config,
      }),
      extractFiles({
        scConfig: config,
      }),
    ],
  },
  componentMap: {
    paths: ['src/components'],
    // Exclude content-sdk auxillary components, types, examples, utilities, hooks, and index files
    exclude: [
      'src/components/content-sdk/*',
      'src/components/*.test.tsx',
      'src/components/**/*.types.ts',
      'src/components/**/*.types.tsx',
      'src/components/**/*.example.tsx',
      'src/components/**/utils/**',
      'src/components/**/hooks/**',
      'src/components/**/index.ts',
      'src/components/**/index.tsx',
      'src/components/ui/**',
      'src/components/types/**',
      'src/components/**/wrapper/**',
      'src/components/**/types.ts',
      'src/components/**/types.tsx',
      'src/components/ProviderInsurance.types.ts',
      'src/components/LocalizedTabSwitcher/CustomScrollbar.tsx',
    ],
  },
});
