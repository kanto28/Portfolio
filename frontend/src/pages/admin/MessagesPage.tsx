import { useState } from 'react';
import { useMessages } from '../../hooks/useAdmin';
import { formatDateTime } from '../../lib/format';
import type { ContactMessage } from '../../types';
import { AdminHeader } from '../../components/admin/AdminLayout';
import { ConfirmDialog, useToast } from '../../components/admin/Feedback';
import { Icon } from '../../components/ui/Icon';
import s from '../../components/admin/Admin.module.css';
import styles from './MessagesPage.module.css';

export default function MessagesPage() {
  const { list, setRead, remove } = useMessages();
  const toast = useToast();
  const [openId, setOpenId] = useState<number | null>(null);
  const [toDelete, setToDelete] = useState<ContactMessage | null>(null);

  const messages = list.data ?? [];
  const unread = messages.filter((m) => !m.read).length;

  const open = (m: ContactMessage) => {
    setOpenId(openId === m.id ? null : m.id);
    // Ouvrir un message non lu le marque comme lu.
    if (!m.read) setRead.mutate({ id: m.id, read: true });
  };

  const confirmDelete = () => {
    if (!toDelete) return;
    remove.mutate(toDelete.id, {
      onSuccess: () => toast.success('Message supprimé.'),
      onError: (e) => toast.error(e, 'La suppression a échoué.'),
    });
    setToDelete(null);
  };

  return (
    <>
      <AdminHeader title="Messages reçus">
        <p className={s.muted}>
          {messages.length} message{messages.length > 1 ? 's' : ''}
          {unread > 0 && `, dont ${unread} non lu${unread > 1 ? 's' : ''}`}
        </p>
      </AdminHeader>

      {list.isPending && <p className={s.muted}>Chargement…</p>}
      {list.isError && (
        <p className={s.fieldError}>
          Les messages n’ont pas pu être chargés.{' '}
          <button type="button" className={s.btnText} onClick={() => void list.refetch()}>
            Réessayer
          </button>
        </p>
      )}
      {list.isSuccess && messages.length === 0 && (
        <div className={s.panelEmpty}>
          <p className="script">boîte vide</p>
          <p>Les messages envoyés depuis le formulaire de contact du site apparaîtront ici.</p>
        </div>
      )}

      <ul className={styles.list}>
        {messages.map((m) => {
          const isOpen = openId === m.id;
          return (
            <li key={m.id} className={`${styles.item} ${m.read ? '' : styles.unread}`}>
              <button
                type="button"
                className={styles.summary}
                aria-expanded={isOpen}
                aria-controls={`msg-${m.id}`}
                onClick={() => open(m)}
              >
                {!m.read && <span className={styles.dot} aria-label="Non lu" />}
                <span className={styles.who}>
                  <span className={styles.name}>{m.name}</span>
                  <span className={styles.email}>{m.email}</span>
                </span>
                <span className={styles.preview}>{m.message}</span>
                <time className={styles.date} dateTime={m.createdAt}>
                  {formatDateTime(m.createdAt)}
                </time>
              </button>

              {isOpen && (
                <div id={`msg-${m.id}`} className={styles.body}>
                  <p className={styles.text}>{m.message}</p>
                  <div className={styles.actions}>
                    <a
                      href={`mailto:${m.email}?subject=${encodeURIComponent('Re : votre message')}`}
                      className={s.btnSoft}
                    >
                      <Icon name="mail" size={16} />
                      Répondre
                    </a>
                    <button
                      type="button"
                      className={s.btnGhost}
                      onClick={() => setRead.mutate({ id: m.id, read: !m.read })}
                    >
                      {m.read ? 'Marquer comme non lu' : 'Marquer comme lu'}
                    </button>
                    <button type="button" className={s.btnGhost} onClick={() => setToDelete(m)}>
                      <Icon name="trash" size={16} />
                      Supprimer
                    </button>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <ConfirmDialog
        open={toDelete !== null}
        title="Supprimer ce message ?"
        text={toDelete ? `Le message de ${toDelete.name} sera supprimé définitivement.` : ''}
        confirmLabel="Supprimer"
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}
