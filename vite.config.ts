import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/tsconfig-generator/',
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
  css: { transformer: 'lightningcss', lightningcss: { cssModules: { dashedIdents: true } } },
  build: { outDir: 'dist' },
});
