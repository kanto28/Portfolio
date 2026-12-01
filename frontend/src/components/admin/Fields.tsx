// Champs de formulaire de l'admin.

import {
  createContext,
  useContext,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { UPLOAD_MAX_BYTES } from '../../api/errors';
import { useUpload } from '../../hooks/useAdmin';
import { Icon } from '../ui/Icon';
import { useToast } from './Feedback';
import styles from './Admin.module.css';

/* ---------- Champ avec libellé et erreur ---------- */

interface FieldProps {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactNode;
}

export function Field({ label, error, hint, required, className = '', children }: FieldProps) {
  const id = useId();
  const describedBy =
    [error ? `${id}-err` : '', hint ? `${id}-hint` : ''].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`${styles.field} ${className}`}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && (
          <span className={styles.required} aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy })}
      {hint && !error && (
        <span id={`${id}-hint`} className={styles.hint}>
          {hint}
        </span>
      )}
      {error && (
        <span id={`${id}-err`} className={styles.fieldError}>
          {error}
        </span>
      )}
    </div>
  );
}

/* ---------- Onglets Français / English ---------- */

type FormLang = 'fr' | 'en';
const LangContext = createContext<FormLang>('fr');

interface LangTabsProps {
  /** Nombre de traductions anglaises manquantes. */
  missingEn: number;
  /** Erreurs dans les champs français (pour signaler l'onglet). */
  frHasError?: boolean;
  children: ReactNode;
}

/** Les champs traduisibles s'affichent dans l'onglet actif ; les deux restent enregistrés. */
export function LangTabs({ missingEn, frHasError, children }: LangTabsProps) {
  const [lang, setLang] = useState<FormLang>('fr');
  const tabs: { id: FormLang; label: string }[] = [
    { id: 'fr', label: 'Français' },
    { id: 'en', label: 'English' },
  ];

  return (
    <LangContext.Provider value={lang}>
      <div className={styles.langTabs} role="tablist" aria-label="Langue du contenu">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={lang === tab.id}
            className={`${styles.langTab} ${lang === tab.id ? styles.langTabOn : ''}`}
            onClick={() => setLang(tab.id)}
          >
            {tab.label}
            {tab.id === 'fr' && frHasError && <span className={styles.tabAlert}>à corriger</span>}
            {tab.id === 'en' && missingEn > 0 && (
              <span
                className={styles.tabMissing}
                title="Traductions anglaises manquantes : le français s’affichera à la place."
              >
                {missingEn} à traduire
              </span>
            )}
          </button>
        ))}
      </div>
      {children}
    </LangContext.Provider>
  );
}

/** Affiche seulement le contenu de la langue active (le reste reste monté, donc enregistré). */
export function ForLang({ lang, children }: { lang: FormLang; children: ReactNode }) {
  const active = useContext(LangContext);
  return <div hidden={active !== lang}>{children}</div>;
}

/** Compte les champs remplis en français mais vides en anglais. */
// eslint-disable-next-line react-refresh/only-export-components
export function countMissingEn(pairs: [string | undefined | null, string | undefined | null][]): number {
  return pairs.filter(([fr, en]) => (fr ?? '').trim() && !(en ?? '').trim()).length;
}

/* ---------- Étiquettes (technologies, stack) ---------- */

interface TagInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  label: string;
  placeholder?: string;
}

export function TagInput({ value, onChange, label, placeholder = 'Ajouter…' }: TagInputProps) {
  const id = useId();
  const [draft, setDraft] = useState('');

  const add = () => {
    const tag = draft.trim().replace(/,$/, '');
    if (tag && !value.some((v) => v.toLowerCase() === tag.toLowerCase())) onChange([...value, tag]);
    setDraft('');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      add();
    } else if (e.key === 'Backspace' && !draft && value.length) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <div className={styles.tagBox}>
        {value.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
            <button
              type="button"
              aria-label={`Retirer ${tag}`}
              onClick={() => onChange(value.filter((v) => v !== tag))}
            >
              <Icon name="close" size={14} />
            </button>
          </span>
        ))}
        <input
          id={id}
          value={draft}
          placeholder={placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={add}
        />
      </div>
      <span className={styles.hint}>Entrée ou virgule pour ajouter.</span>
    </div>
  );
}

/* ---------- Envoi de fichier avec aperçu ---------- */

interface FileFieldProps {
  label: string;
  value: string | null;
  onChange: (url: string | null) => void;
  accept: 'image' | 'pdf';
  hint?: string;
}

export function FileField({ label, value, onChange, accept, hint }: FileFieldProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const upload = useUpload();
  const toast = useToast();

  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (file.size > UPLOAD_MAX_BYTES) {
      toast.error(null, 'Fichier trop lourd : 5 Mo maximum.');
      return;
    }
    upload.mutate(file, {
      onSuccess: ({ url }) => onChange(url),
      onError: (error) => toast.error(error, 'L’envoi du fichier a échoué.'),
      onSettled: () => {
        if (input.current) input.current.value = '';
      },
    });
  };

  return (
    <div className={styles.field}>
      <span className={styles.label} id={`${id}-label`}>
        {label}
      </span>
      <div className={styles.fileRow}>
        {value && accept === 'image' && <img src={value} alt="Aperçu" className={styles.preview} />}
        {value && accept === 'pdf' && (
          <a href={value} target="_blank" rel="noreferrer" className={styles.pdfLink}>
            <Icon name="file" size={18} />
            Voir le PDF
          </a>
        )}
        <input
          ref={input}
          id={id}
          type="file"
          className="visually-hidden"
          accept={accept === 'image' ? 'image/jpeg,image/png,image/webp' : 'application/pdf'}
          aria-labelledby={`${id}-label`}
          onChange={(e) => onFile(e.target.files?.[0])}
        />
        <label htmlFor={id} className={styles.btnSoft} aria-disabled={upload.isPending}>
          <Icon name="upload" size={16} />
          {upload.isPending ? 'Envoi…' : value ? 'Remplacer' : 'Choisir un fichier'}
        </label>
        {value && (
          <button type="button" className={styles.btnText} onClick={() => onChange(null)}>
            Retirer
          </button>
        )}
      </div>
      <span className={styles.hint}>
        {hint ?? (accept === 'image' ? 'JPEG, PNG ou WebP, 5 Mo maximum.' : 'PDF, 5 Mo maximum.')}
      </span>
    </div>
  );
}

/* ---------- Interrupteur (visible, phare, en cours…) ---------- */

interface SwitchRowProps {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function SwitchRow({ label, hint, checked, onChange }: SwitchRowProps) {
  const id = useId();
  return (
    <div className={styles.switchRow}>
      <label htmlFor={id} className={styles.switchText}>
        <span>{label}</span>
        {hint && <span className={styles.switchHint}>{hint}</span>}
      </label>
      <input
        id={id}
        type="checkbox"
        role="switch"
        className={styles.switch}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </div>
  );
}
