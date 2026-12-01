import { m } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../context/ThemeContext';
import { useLang } from '../../hooks/useLang';
import type { Lang } from '../../types';
import { Star } from '../decor/Decor';
import { Icon } from '../ui/Icon';
import styles from './Navbar.module.css';

const LINKS = [
  { key: 'about', to: { pathname: '/', hash: '#apropos' } },
  { key: 'projects', to: { pathname: '/projets' } },
  { key: 'experience', to: { pathname: '/', hash: '#experience' } },
  { key: 'contact', to: { pathname: '/', hash: '#contact' } },
] as const;

function LangSwitch() {
  const { t, i18n } = useTranslation();
  const lang = useLang();

  const choose = (next: Lang) => {
    if (next === lang) return;
    const html = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      void i18n.changeLanguage(next);
      return;
    }
    // Fondu : on cache, on change la langue, on réaffiche (0,3 s au total).
    html.classList.add('is-switching-lang');
    window.setTimeout(() => {
      void i18n.changeLanguage(next);
      window.requestAnimationFrame(() => html.classList.remove('is-switching-lang'));
    }, 150);
  };

  return (
    <div role="group" aria-label={t('nav.langLabel')} className={styles.lang}>
      {(['fr', 'en'] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          className={`${styles.langBtn} ${lang === l ? styles.langOn : ''}`}
          onClick={() => choose(l)}
        >
          {/* Pastille qui glisse d'une langue à l'autre */}
          {lang === l && (
            <m.span
              layoutId="lang-pill"
              className={styles.langPill}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            />
          )}
          <span className={styles.langText}>{l.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}

function ThemeToggle() {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'dark';

  return (
    <button
      type="button"
      className={styles.iconBtn}
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
      }}
      aria-label={dark ? t('nav.themeLight') : t('nav.themeDark')}
    >
      {/* La clé change à chaque bascule : l'icône rejoue son animation */}
      <span key={theme} className={styles.spinIn}>
        <Icon name={dark ? 'sun' : 'moon'} />
      </span>
    </button>
  );
}

export function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Ferme le menu mobile à chaque navigation.
  const [lastLocation, setLastLocation] = useState(location);
  if (location !== lastLocation) {
    setLastLocation(location);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (pathname: string, hash?: string) =>
    hash ? location.pathname === '/' && location.hash === hash : location.pathname.startsWith(pathname);

  return (
    <header className={`${styles.wrap} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.bar}>
        <Link to="/" className={styles.logo} aria-label={`Kanto, ${t('nav.home')}`}>
          Kanto
          <Star size={18} outlined={false} />
        </Link>

        <nav aria-label={t('nav.main')} className={styles.nav}>
          <ul id="menu-principal" className={`${styles.links} ${open ? styles.open : ''}`}>
            {LINKS.map((link) => (
              <li key={link.key}>
                <Link
                  to={link.to}
                  className={styles.link}
                  aria-current={
                    isActive(link.to.pathname, 'hash' in link.to ? link.to.hash : undefined)
                      ? 'page'
                      : undefined
                  }
                >
                  {t(`nav.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.tools}>
          <LangSwitch />
          <ThemeToggle />
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.burger}`}
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
