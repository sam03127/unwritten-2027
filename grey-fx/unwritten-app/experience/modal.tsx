import { useEffect, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import styles from './stage.module.css';

/** Props for {@link Modal}. */
export interface ModalProps {
  /** Called on close button, backdrop click or Escape. */
  onClose: () => void;
  /** Accessible label for the dialog. */
  label: string;
  /** Dialog content. */
  children: ReactNode;
  /** Max width in px. */
  width?: number;
}

/**
 * Accessible modal with spring entrance. Closes on Escape and backdrop tap.
 * @param props - see {@link ModalProps}
 */
export function Modal({ onClose, label, children, width = 560 }: ModalProps) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);
  return (
    <motion.div
      className={styles.modalBack}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.7, y: 40, rotate: -2, opacity: 0 }}
        animate={{ scale: 1, y: 0, rotate: 0, opacity: 1 }}
        exit={{ scale: 0.85, y: 24, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        style={{ position: 'relative', width: '100%', maxWidth: width, maxHeight: '92vh' }}
      >
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          ×
        </button>
        {children}
      </motion.div>
    </motion.div>
  );
}
