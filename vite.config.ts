import mizdraOxfmt from '@mizdra/oxfmt-config';
import mizdraOxlint from '@mizdra/oxlint-config';
import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  fmt: mizdraOxfmt,
  lint: {
    extends: [mizdraOxlint.base, mizdraOxlint.typescript, mizdraOxlint.react],
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: {
      'vite-plus/prefer-vite-plus-imports': 'error',
      'react/react-compiler': 'error',
    },
    options: { typeAware: true, typeCheck: true },
  },
  base: '/tsconfig-generator/',
  plugins: lazyPlugins(() => [react(), babel({ presets: [reactCompilerPreset()] })]) ?? [],
  css: { transformer: 'lightningcss', lightningcss: { cssModules: { dashedIdents: true } } },
});
