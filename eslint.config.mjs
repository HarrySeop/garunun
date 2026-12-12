import { codeStyle, javascript, typescript } from '@garunun/eslint-config/base';
import { next, react } from '@garunun/eslint-config/frontend';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig(
  globalIgnores([
    '**/.pnpm-store/',
    '**/dist/',
    '**/.next/',
    '**/.vite/',
    '**/coverage/',
    '**/next-env.d.ts',
    'apps/blog/out/',
  ]),
  javascript,
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    ignores: ['apps/blog/**'],
    extends: [typescript],
  },
  {
    files: [
      'apps/{blog,backoffice,design-docs}/**/*.{js,jsx,mjs,ts,tsx,mts}',
      'packages/design-system/**/*.{js,jsx,mjs,ts,tsx,mts}',
    ],
    extends: [react],
  },
  {
    files: ['apps/blog/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    extends: [next],
    settings: { next: { rootDir: 'apps/blog/' } },
  },
  codeStyle,
);
