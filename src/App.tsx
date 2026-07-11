import { useState } from 'react';
import { useToast } from './components/Toast.js';
import { TSConfigEditor } from './components/TSConfigEditor.js';
import { TSConfigGenerator } from './components/TSConfigGenerator.js';
import type { TSConfigPreference } from './preference.js';
import { decodePreferenceFromURL, defaultPreference, encodePreferenceToURL } from './preference.js';
import styles from './App.module.css';

export function App() {
  const [preference, setPreference] = useState<TSConfigPreference>(
    () => decodePreferenceFromURL() ?? defaultPreference,
  );
  const { showInfo, showError } = useToast();

  const handleShare = () => {
    const url = encodePreferenceToURL(preference);
    navigator.clipboard
      .writeText(url)
      .then(() => showInfo('URL copied!'))
      .catch((err) => showError(`Failed to copy URL: ${err}`));
  };

  return (
    <div>
      <header className={styles.header}>
        <div>
          <div className={styles.title}>tsconfig.json generator for @mizdra</div>
          <div className={styles.subtitle}>Requires TypeScript 6.0.0+</div>
        </div>
        <div>
          <a href="https://github.com/mizdra/tsconfig-generator" target="_blank" rel="noopener">
            GitHub
          </a>
        </div>
      </header>
      <main className={styles.main}>
        <TSConfigEditor preference={preference} onEdit={setPreference} onShare={handleShare} />
        <TSConfigGenerator className={styles.generator} preference={preference} />
      </main>
      <footer className={styles.footer}>
        <p>
          Copyright (c) 2025{' '}
          <a href="https://github.com/mizdra" target="_blank" rel="noopener">
            mizdra
          </a>
        </p>
      </footer>
    </div>
  );
}
