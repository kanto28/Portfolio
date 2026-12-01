// Petits éléments flottants du site public.

import { AnimatePresence, m, useScroll, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Sparkle, Star } from '../decor/Decor';
import styles from './Extras.module.css';

/** Fine barre rose en haut de l'écran, qui avance avec le défilement. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const left = useTransform(scaleX, (v) => `${v * 100}%`);

  return (
    <div className={styles.progress} aria-hidden="true">
      <m.span className={styles.progressBar} style={{ scaleX }} />
      <m.span className={styles.progressStar} style={{ left }}>
        <Sparkle size={14} />
      </m.span>
    </div>
  );
}

/** Étoile flottante qui ramène en haut de la page. */
export function BackToTop() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          className={styles.top}
          aria-label={t('nav.backToTop')}
          initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.4, rotate: 90 }}
          transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Star size={26} animated={false} />
        </m.button>
      )}
    </AnimatePresence>
  );
}
