import nextPlugin from '@next/eslint-plugin-next';
import { defineConfig } from 'eslint/config';
import nextTypescript from 'eslint-config-next/typescript';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';

export const react = defineConfig(
  reactHooks.configs.flat.recommended,
  jsxA11y.flatConfigs.recommended,
);

// Next.js 런타임에 의존하는 Babel 파서 대신 TypeScript 프리셋과 Next 규칙을 조합한다.
export const next = defineConfig(nextPlugin.configs['core-web-vitals'], {
  files: ['**/*.{ts,tsx,mts,cts}'],
  extends: [nextTypescript],
});
