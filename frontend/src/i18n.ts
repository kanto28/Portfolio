import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from './locales/fr.json';
import en from './locales/en.json';
import type { Lang } from './types';

const STORAGE_KEY = 'lang';

/** Langue mémorisée, sinon anglais si le navigateur est en anglais, sinon français. */
function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    /* stockage indisponible */
  }
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'fr';
}

void i18n.use(initReactI18next).init({
  resources: { fr: { translation: fr }, en: { translation: en } },
  lng: initialLang(),
  fallbackLng: 'fr',
  interpolation: { escapeValue: false }, // React échappe déjà le texte
});

function syncHtml(lang: string) {
  document.documentElement.lang = lang;
  document.title = i18n.t('meta.siteTitle');
  document.querySelector('meta[name="description"]')?.setAttribute('content', i18n.t('meta.description'));
}

syncHtml(i18n.language);
i18n.on('languageChanged', (lang) => {
  syncHtml(lang);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* stockage indisponible */
  }
});

export default i18n;
