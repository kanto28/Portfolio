import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { Lang } from '../types';

/** Langue active, typée. */
export function useLang(): Lang {
  const { i18n } = useTranslation();
  return i18n.language === 'en' ? 'en' : 'fr';
}

/** Titre de l'onglet pour la page courante. */
export function useDocumentTitle(title: string | undefined) {
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);
}
