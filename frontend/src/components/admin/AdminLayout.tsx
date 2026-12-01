import { useState, type ReactNode } from 'react';
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { adminApi, IS_DEMO } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { Star } from '../decor/Decor';
import { Icon, type IconName } from '../ui/Icon';
import { ToastProvider } from './Feedback';
import styles from './Admin.module.css';

const MENU: { to: string; label: string; icon: IconName }[] = [
  { to: '/admin/profil', label: 'Profil', icon: 'user' },
  { to: '/admin/experiences', label: 'Expériences', icon: 'briefcase' },
  { to: '/admin/projets', label: 'Projets', icon: 'grid' },
  { to: '/admin/competences', label: 'Compétences', icon: 'tool' },
  { to: '/admin/formation', label: 'Formation', icon: 'cap' },
  { to: '/admin/messages', label: 'Messages reçus', icon: 'mail' },
];

/** Redirige vers la connexion si aucun jeton valide. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  return <>{children}</>;
}

/** Zone admin : toujours en thème clair. */
export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div data-theme="light" className={styles.shell}>
      <ToastProvider>{children}</ToastProvider>
    </div>
  );
}

export function AdminHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className={styles.header}>
      <div className={styles.headerText}>
        <p className={styles.headerKicker}>Contenu du site</p>
        <h1 className={styles.headerTitle}>{title}</h1>
      </div>
      {children}
    </div>
  );
}

export function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: messages } = useQuery({ queryKey: ['admin', 'messages'], queryFn: adminApi.getMessages });
  const unread = messages?.filter((m) => !m.read).length ?? 0;

  const onLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.brandRow}>
          <NavLink to="/admin" end className={styles.brand}>
            <span className={styles.brandName}>
              Kanto
              <Star size={16} outlined={false} />
            </span>
            <span className={`script ${styles.brandNote}`}>espace admin</span>
          </NavLink>
          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={menuOpen}
            aria-controls="admin-menu"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>

        <div id="admin-menu" className={`${styles.menuWrap} ${menuOpen ? styles.menuOpen : ''}`}>
          <nav aria-label="Menu admin">
            <ul className={styles.menu}>
              {MENU.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) => `${styles.menuLink} ${isActive ? styles.menuLinkOn : ''}`}
                  >
                    <Icon name={item.icon} size={18} />
                    {item.label}
                    {item.to === '/admin/messages' && unread > 0 && (
                      <span className={styles.menuCount} aria-label={`${unread} non lus`}>
                        {unread}
                      </span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.menuFoot}>
            <a href="/" target="_blank" rel="noreferrer" className={styles.menuLinkSmall}>
              <Icon name="external" size={16} />
              Voir le site
            </a>
            <button type="button" className={styles.menuLinkSmall} onClick={onLogout}>
              <Icon name="logout" size={16} />
              Se déconnecter
            </button>
          </div>
        </div>
      </aside>

      <main className={styles.main} id="contenu">
        {IS_DEMO && (
          <p className={styles.demoBanner}>
            Mode démo : les modifications sont enregistrées dans ce navigateur seulement, en attendant le
            backend.
          </p>
        )}
        <Outlet />
      </main>
    </div>
  );
}
