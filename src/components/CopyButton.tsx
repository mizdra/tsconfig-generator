import { Button } from './Button.js';
import { useToast } from './Toast.js';
import styles from './CopyButton.module.css';

export function CopyButton({ content }: { content: string }) {
  const { showInfo, showError } = useToast();
  const handleCopy = () => {
    navigator.clipboard
      .writeText(content)
      .then(() => showInfo('Copied!'))
      .catch((err) => showError(`Failed to copy: ${err}`));
  };

  return (
    <Button className={styles.button} onClick={handleCopy}>
      Copy
    </Button>
  );
}
