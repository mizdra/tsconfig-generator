import { createHighlighter } from '@tanstack/highlight/core';
import { json } from '@tanstack/highlight/languages/json';
import { createThemeCss } from '@tanstack/highlight/theme';
import { githubLightTheme } from '@tanstack/highlight/themes/github-light';
import styles from './CodeBlock.module.css';

const highlighter = createHighlighter({ languages: [json] });
const themeCss = createThemeCss({ light: githubLightTheme });

interface Props {
  code: string;
}

export function CodeBlock({ code }: Props) {
  const renderedHtml = highlighter.highlightToHtml(code, { lang: 'jsonc' });

  return (
    <div className={styles.container}>
      <style>{themeCss}</style>
      <div className={styles.codeBlock} dangerouslySetInnerHTML={{ __html: renderedHtml }} />
    </div>
  );
}
