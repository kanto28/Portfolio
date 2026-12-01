import { AnimatePresence, m } from 'framer-motion';
import { useEffect } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BackToTop, ScrollProgress } from './Extras';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import styles from './PublicLayout.module.css';

/** Sur un lien « /#contact », attend que la section existe puis y défile. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    let tries = 0;
    let timer = 0;
    const tryScroll = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (tries++ < 20) {
        timer = window.setTimeout(tryScroll, 100);
      }
    };
    tryScroll();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

export function PublicLayout() {
  const { t } = useTranslation();
  const location = useLocation();
  const outlet = useOutlet();

  // Curseur cœur / patte sur le site public (l'admin garde le curseur normal).
  useEffect(() => {
    document.documentElement.classList.add('cute-cursor');
    return () => document.documentElement.classList.remove('cute-cursor');
  }, []);

  return (
    <>
      <a href="#contenu" className="skip-link">
        {t('nav.skip')}
      </a>
      <ScrollManager />
      <ScrollProgress />
      <Navbar />
      <main id="contenu" tabIndex={-1} className={styles.main}>
        {/* Transition douce entre les pages (pas entre les filtres d'une même page) */}
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {outlet}
          </m.div>
        </AnimatePresence>
      </main>
      <BackToTop />
      <Footer />
    </>
  );
}
