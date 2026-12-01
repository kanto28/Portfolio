import { m, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from 'framer-motion';
import { Fragment, useEffect, useRef, type PointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useProfile } from '../../../hooks/usePublic';
import { sparkleTrail } from '../../../lib/fx';
import { Bow, Flower, HandArrow, Heart, Sparkle, Star } from '../../../components/decor/Decor';
import { Button } from '../../../components/ui/Button';
import { Icon } from '../../../components/ui/Icon';
import { Skeleton } from '../../../components/ui/Feedback';
import styles from './Hero.module.css';

const EASE = [0.22, 1, 0.36, 1] as const;

// Une seule séquence orchestrée au chargement : textes l'un après l'autre, puis la photo.
const container: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
// Le titre arrive lettre par lettre, avec un petit rebond.
const title: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.035 } },
};
const letter: Variants = {
  hidden: { opacity: 0, y: '55%', rotate: 8 },
  shown: { opacity: 1, y: '0%', rotate: 0, transition: { type: 'spring', stiffness: 420, damping: 22 } },
};
const photo: Variants = {
  hidden: { opacity: 0, rotate: -6, y: 30, scale: 0.94 },
  shown: {
    opacity: 1,
    rotate: 3,
    y: 0,
    scale: 1,
    transition: { duration: 1, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 },
  },
};
const bow: Variants = {
  hidden: { scale: 0, rotate: -14 },
  shown: { scale: 1, rotate: -14, transition: { duration: 0.7, ease: [0.34, 1.56, 0.64, 1], delay: 0.9 } },
};
const pop = (delay: number): Variants => ({
  hidden: { opacity: 0, scale: 0 },
  shown: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 14, delay } },
});

/** Titre découpé en mots puis en lettres (les mots ne se coupent pas en fin de ligne). */
function AnimatedTitle({ text }: { text: string }) {
  return (
    <m.h1 id="hero-title" className={styles.title} variants={title} aria-label={text}>
      {text.split(' ').map((word, w, words) => (
        <Fragment key={w}>
          <span className={styles.word} aria-hidden="true">
            {Array.from(word).map((char, c) => (
              <m.span key={c} className={styles.letter} variants={letter}>
                {char}
              </m.span>
            ))}
          </span>
          {/* Vraie espace entre les mots : le texte reste lisible pour le copier-coller et le référencement */}
          {w < words.length - 1 && ' '}
        </Fragment>
      ))}
    </m.h1>
  );
}

/** Badge rond dont le texte tourne lentement autour d'un cœur. */
function RingBadge({ text }: { text: string }) {
  return (
    <span className={styles.ring} aria-hidden="true">
      <svg viewBox="0 0 120 120" className={styles.ringText}>
        <defs>
          <path id="ring-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text>
          <textPath href="#ring-path" startOffset="0" textLength="274" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <Heart size={30} className={`heartbeat ${styles.ringHeart}`} color="var(--bow)" />
    </span>
  );
}

export function Hero() {
  const { t } = useTranslation();
  const { data: profile } = useProfile();
  const reduce = useReducedMotion();
  const firstName = profile?.fullName.split(' ')[0] ?? 'Kanto';
  const blockRef = useRef<HTMLDivElement>(null);

  // La photo s'incline doucement vers la souris.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const shiftX = useSpring(useTransform(px, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 20 });
  const shiftY = useSpring(useTransform(py, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 20 });

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  // Petite traînée d'étincelles derrière la souris.
  useEffect(() => {
    if (!blockRef.current) return;
    return sparkleTrail(blockRef.current);
  }, []);

  return (
    <section id="accueil" className={`container ${styles.section}`} aria-labelledby="hero-title">
      <div
        ref={blockRef}
        className={styles.block}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <span aria-hidden="true" className={`${styles.paper} ${styles.paperTop}`} />
        <span aria-hidden="true" className={`${styles.paper} ${styles.paperBottom}`} />

        {/* Décorations qui flottent dans le fond */}
        <span aria-hidden="true" className={styles.floaters}>
          <Sparkle size={16} className={`float ${styles.f1}`} />
          <Heart size={14} className={`float ${styles.f2}`} />
          <Sparkle size={11} className={`float ${styles.f3}`} color="var(--script)" />
          <Heart size={10} className={`float ${styles.f4}`} color="var(--script)" />
          <Sparkle size={20} className={`float ${styles.f5}`} />
        </span>

        <m.div
          className={styles.text}
          variants={container}
          initial={reduce ? false : 'hidden'}
          animate="shown"
        >
          <m.p variants={item} className={`script ${styles.hello}`}>
            {t('hero.hello')}
            <Sparkle size={18} className={styles.helloSparkle} color="var(--script)" />
          </m.p>
          <AnimatedTitle text={t('hero.greeting', { name: firstName })} />
          <m.p variants={item} className={styles.role}>
            {profile ? profile.title : <Skeleton height={24} width={240} />}
          </m.p>
          <m.p variants={item} className={styles.lead}>
            {profile ? profile.tagline : <Skeleton height={60} />}
          </m.p>
          <m.div variants={item} className={styles.actions}>
            <Button to="/projets" variant="hero">
              {t('hero.ctaProjects')}
            </Button>
            <Button to={{ pathname: '/', hash: '#contact' }} variant="heroOutline">
              {t('hero.ctaContact')}
            </Button>
          </m.div>
          <m.p variants={item} className={styles.meta}>
            {profile && (
              <span className={styles.metaItem}>
                <Icon name="pin" size={16} />
                {profile.location}
              </span>
            )}
          </m.p>
        </m.div>

        <div className={styles.visual}>
          <m.div
            className={styles.photoWrap}
            variants={photo}
            initial={reduce ? false : 'hidden'}
            animate="shown"
          >
            <m.div
              className={styles.tilt}
              style={{ rotateX, rotateY, x: shiftX, y: shiftY, transformPerspective: 900 }}
            >
              <div className={styles.stamp}>
                <div className={styles.stampInner}>
                  {profile?.photoUrl ? (
                    <img
                      src={profile.photoUrl}
                      alt={t('hero.photoAlt', { name: profile.fullName })}
                      className={styles.photo}
                      fetchPriority="high"
                    />
                  ) : (
                    <div className={styles.monogram} aria-hidden="true">
                      K
                    </div>
                  )}
                  <span className={styles.photoShine} aria-hidden="true" />
                </div>
              </div>
              <m.span
                className={styles.bow}
                variants={bow}
                initial={reduce ? false : 'hidden'}
                animate="shown"
                aria-hidden="true"
              >
                <span className={styles.bowWiggle}>
                  <Bow size={80} />
                </span>
              </m.span>
              <m.span
                className={styles.star}
                variants={pop(1.15)}
                initial={reduce ? false : 'hidden'}
                animate="shown"
                aria-hidden="true"
              >
                <Star size={46} />
              </m.span>
            </m.div>
          </m.div>

          {profile?.availableForWork && (
            <m.span
              className={styles.ringWrap}
              variants={pop(1.35)}
              initial={reduce ? false : 'hidden'}
              animate="shown"
            >
              <RingBadge text={t('hero.ring')} />
              <span className="visually-hidden">{t('hero.available')}</span>
            </m.span>
          )}

          <m.p
            className={`script ${styles.note}`}
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)', transitionEnd: { clipPath: 'none' } }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.5 }}
          >
            {t('hero.photoNote')}
            <HandArrow className={styles.noteArrow} />
          </m.p>
          <Flower size={64} className={styles.flower} stem="#E4E9DC" />
        </div>
      </div>
    </section>
  );
}
