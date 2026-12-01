// Messages de succès / d'erreur et confirmation avant suppression.

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { HttpError } from '../../api/errors';
import { Icon } from '../ui/Icon';
import styles from './Admin.module.css';

/* ---------- Toasts ---------- */

interface Toast {
  id: number;
  kind: 'success' | 'error';
  text: string;
}

interface ToastApi {
  success: (text: string) => void;
  error: (error: unknown, fallback?: string) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

/** Texte lisible pour une erreur d'API. */
// eslint-disable-next-line react-refresh/only-export-components
export function errorText(error: unknown, fallback = 'L’enregistrement a échoué. Réessaie.'): string {
  if (error instanceof HttpError) {
    if (error.status === 0) return 'Le serveur ne répond pas. Vérifie ta connexion puis réessaie.';
    if (error.errors) return Object.values(error.errors).join(' ');
    if (error.message && error.message !== 'Validation') return error.message;
  }
  return fallback;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);

  const push = useCallback((kind: Toast['kind'], text: string) => {
    const id = nextId.current++;
    setToasts((list) => [...list, { id, kind, text }]);
    window.setTimeout(
      () => setToasts((list) => list.filter((t) => t.id !== id)),
      kind === 'error' ? 6000 : 3500,
    );
  }, []);

  const api: ToastApi = {
    success: (text) => push('success', text),
    error: (error, fallback) => push('error', errorText(error, fallback)),
  };

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className={styles.toasts} role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`${styles.toast} ${toast.kind === 'error' ? styles.toastError : ''}`}
          >
            <Icon name={toast.kind === 'error' ? 'close' : 'check'} size={18} />
            {toast.text}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast doit être utilisé dans ToastProvider');
  return ctx;
}

/* ---------- Confirmation ---------- */

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  text: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ open, title, text, confirmLabel, onConfirm, onCancel }: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className={styles.dialog} onCancel={onCancel} aria-labelledby="confirm-title">
      <h2 id="confirm-title" className={styles.dialogTitle}>
        {title}
      </h2>
      <p className={styles.dialogText}>{text}</p>
      <div className={styles.dialogActions}>
        <button type="button" className={styles.btnGhost} onClick={onCancel} autoFocus>
          Annuler
        </button>
        <button type="button" className={styles.btnDanger} onClick={onConfirm}>
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
