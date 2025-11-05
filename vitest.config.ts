import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    globals: true,
    coverage: {
      reporter: ['text', 'html'],
      include: [
        'src/components/**/*.ts',
        'src/components/**/*.tsx',
        'src/core/molecules/**/*.tsx',
        'src/core/molecules/**/*.ts',
      ],
      exclude: [
        'src/**/*.type.ts',
        'src/**/*.type.tsx',
        'src/components/CdpPageView.tsx',
        'src/components/ColumnSplitter.tsx',
        'src/components/Container.tsx',
        'src/components/ContentBlock.tsx',
        'src/components/FEAASScripts.tsx',
        'src/components/Footer.tsx',
        'src/components/Header.tsx',
        'src/components/HeroCarousel.tsx',
        'src/components/Image.tsx',
        'src/components/LinkList.tsx',
        'src/components/Navigation.tsx',
        'src/components/PageContent.tsx',
        'src/components/PartialDesignDynamicPlaceholder.tsx',
        'src/components/Promo.tsx',
        'src/components/RichText.tsx',
        'src/components/RowSplitter.tsx',
        'src/components/Title.tsx',
        'src/core/molecules/Footer/**/*.*',
        'src/core/molecules/Header/**/*.*',
        'src/core/molecules/HeroCarousel/**/*.*',
        'src/core/molecules/Breadcrumb/Breadcrumb.tsx',
        'src/core/molecules/Modal/ModalDemo.tsx',
        'src/core/molecules/Tabs/TabsDemo.tsx',
      ],
    },
  },
  esbuild: {
    jsx: 'automatic',
  },
  resolve: {
    alias: {
      'src': path.resolve(__dirname, './src'),
    },
  },
});
