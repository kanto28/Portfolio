import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useProfile } from '../../hooks/usePublic';
import { Heart, Sparkle, Star } from '../decor/Decor';
import { CatFace, Paw } from '../decor/Cats';
import { Icon } from '../ui/Icon';
import styles from './Footer.module.css';

const NAV = [
  { key: 'about', to: { pathname: '/', hash: '#apropos' } },
  { key: 'projects', to: { pathname: '/projets' } },
  { key: 'experience', to: { pathname: '/', hash: '#experience' } },
  { key: 'contact', to: { pathname: '/', hash: '#contact' } },
] as const;

export function Footer() {
  const { t } = useTranslation();
  const { data: profile } = useProfile();
  const email = profile?.email ?? 'kantoandrianaivosoa28@gmail.com';

  return (
    <footer className={styles.footer}>
      {/* Bord festonné, comme un papier découpé aux ciseaux cranteurs */}
      <span aria-hidden="true" className={styles.scallop} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <p className={styles.logo}>
              Kanto
              <Star size={24} outlined={false} />
            </p>
            <p className={styles.title}>{profile?.title ?? ''}</p>
            <p className={`script ${styles.thanks}`}>
              {t('footer.thanks')}
              <CatFace size={40} className={styles.cat} />
            </p>
          </div>

          <nav aria-label={t('footer.navTitle')} className={styles.col}>
            <h2 className={styles.colTitle}>{t('footer.navTitle')}</h2>
            <ul>
              {NAV.map((link) => (
                <li key={link.key}>
                  <Link to={link.to} className={styles.link}>
                    {t(`nav.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h2 className={styles.colTitle}>{t('footer.findMe')}</h2>
            <ul>
              <li>
                <a href={`mailto:${email}`} className={styles.link}>
                  <Icon name="mail" size={16} />
                  {t('footer.email')}
                </a>
              </li>
              {profile?.linkedinUrl && (
                <li>
                  <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className={styles.link}>
                    <Icon name="linkedin" size={16} />
                    LinkedIn
                  </a>
                </li>
              )}
              {profile?.githubUrl && (
                <li>
                  <a href={profile.githubUrl} target="_blank" rel="noreferrer" className={styles.link}>
                    <Icon name="github" size={16} />
                    GitHub
                  </a>
                </li>
              )}
              {profile?.cvUrl && (
                <li>
                  <a href={profile.cvUrl} target="_blank" rel="noreferrer" className={styles.link}>
                    <Icon name="file" size={16} />
                    {t('contact.cv')}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Kanto Andrianaivosoa</span>
          <span className={styles.made}>
            {t('footer.madeIn')}
            <Heart size={14} className="heartbeat" />
          </span>
        </div>

        {/* Très grande signature, coupée par le bas de la page */}
        <p className={styles.wordmark} aria-hidden="true">
          <span className={styles.wordText}>
            Kanto
            <Sparkle size={48} className={`twinkle ${styles.wordSparkle}`} color="var(--star)" />
            <Paw size={34} className={styles.wordPaw} color="var(--paw)" />
          </span>
        </p>
      </div>
    </footer>
  );
}
