import mizdra from '@mizdra/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [mizdra.base, mizdra.typescript, mizdra.react],
  rules: {
    // @mizdra/oxlint-config does not enable react/react-compiler
    'react/react-compiler': 'error',
  },
});
