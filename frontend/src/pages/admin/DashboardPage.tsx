import { Link } from 'react-router-dom';
import { useQueries } from '@tanstack/react-query';
import { adminApi, IS_DEMO } from '../../api';
import { resetDemoData } from '../../api/mock';
import { AdminHeader } from '../../components/admin/AdminLayout';
import { useToast } from '../../components/admin/Feedback';
import { Icon, type IconName } from '../../components/ui/Icon';
import { useQueryClient } from '@tanstack/react-query';
import admin from '../../components/admin/Admin.module.css';
import styles from './DashboardPage.module.css';

export default function DashboardPage() {
  const client = useQueryClient();
  const toast = useToast();
  const [experiences, projects, skills, education, messages] = useQueries({
    queries: [
      { queryKey: ['admin', 'experiences'], queryFn: adminApi.experiences.list },
      { queryKey: ['admin', 'projects'], queryFn: adminApi.projects.list },
      { queryKey: ['admin', 'skills'], queryFn: adminApi.skills.list },
      { queryKey: ['admin', 'education'], queryFn: adminApi.education.list },
      { queryKey: ['admin', 'messages'], queryFn: adminApi.getMessages },
    ],
  });

  const unread = messages.data?.filter((m) => !m.read).length ?? 0;
  const featured = projects.data?.filter((p) => p.featured && p.visible).length ?? 0;
  const missingEn = projects.data?.filter((p) => p.titleFr && !p.titleEn.trim()).length ?? 0;

  const tiles: { to: string; icon: IconName; label: string; value: string; detail: string }[] = [
    {
      to: '/admin/messages',
      icon: 'mail',
      label: 'Messages reçus',
      value: String(messages.data?.length ?? '…'),
      detail: unread ? `${unread} non lu${unread > 1 ? 's' : ''}` : 'Tout est lu',
    },
    {
      to: '/admin/projets',
      icon: 'grid',
      label: 'Projets',
      value: String(projects.data?.length ?? '…'),
      detail: `${featured} sur 3 projets phares`,
    },
    {
      to: '/admin/experiences',
      icon: 'briefcase',
      label: 'Expériences',
      value: String(experiences.data?.length ?? '…'),
      detail: `${experiences.data?.filter((e) => !e.visible).length ?? 0} masquée(s)`,
    },
    {
      to: '/admin/competences',
      icon: 'tool',
      label: 'Compétences',
      value: String(skills.data?.length ?? '…'),
      detail: 'Réparties en 6 catégories',
    },
    {
      to: '/admin/formation',
      icon: 'cap',
      label: 'Formation',
      value: String(education.data?.length ?? '…'),
      detail: 'Diplômes et établissements',
    },
    {
      to: '/admin/profil',
      icon: 'user',
      label: 'Profil',
      value: 'Modifier',
      detail: 'Présentation, photo, liens, CV',
    },
  ];

  const onReset = () => {
    if (!window.confirm('Remettre toutes les données de démo à zéro ?')) return;
    resetDemoData();
    void client.invalidateQueries();
    toast.success('Données de démo réinitialisées.');
  };

  return (
    <>
      <AdminHeader title="Bonjour Kanto" />
      <p className={styles.intro}>Tout ce que tu modifies ici apparaît sur le site dès l’enregistrement.</p>

      <ul className={styles.tiles}>
        {tiles.map((tile) => (
          <li key={tile.to}>
            <Link to={tile.to} className={styles.tile}>
              <span className={styles.tileIcon}>
                <Icon name={tile.icon} size={20} />
              </span>
              <span className={styles.tileLabel}>{tile.label}</span>
              <span className={styles.tileValue}>{tile.value}</span>
              <span className={styles.tileDetail}>{tile.detail}</span>
            </Link>
          </li>
        ))}
      </ul>

      {missingEn > 0 && (
        <p className={styles.notice}>
          {missingEn} projet{missingEn > 1 ? 's n’ont' : ' n’a'} pas encore de titre en anglais : le français
          s’affiche à la place.
        </p>
      )}

      {IS_DEMO && (
        <div>
          <button type="button" className={admin.btnGhost} onClick={onReset}>
            Réinitialiser les données de démo
          </button>
        </div>
      )}
    </>
  );
}
