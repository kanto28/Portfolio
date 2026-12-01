// Page admin générique : liste réordonnable à gauche, formulaire d'édition à droite.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { UseMutationResult, UseQueryResult } from '@tanstack/react-query';
import type { Draft } from '../../types';
import { Icon } from '../ui/Icon';
import { ConfirmDialog, useToast } from './Feedback';
import { SortableList } from './SortableList';
import { AdminHeader } from './AdminLayout';
import styles from './Admin.module.css';

export interface FormRenderProps<T> {
  /** null = création */
  item: T | null;
  saving: boolean;
  onSubmit: (data: Draft<T>) => void;
  onCancel: () => void;
}

interface CrudPageProps<T extends { id: number }> {
  title: string;
  addLabel: string;
  noun: string; // « l'expérience », « le projet »…
  emptyText: string;
  crud: {
    list: UseQueryResult<T[]>;
    create: UseMutationResult<T, Error, Draft<T>>;
    update: UseMutationResult<T, Error, { id: number; data: Draft<T> }>;
    remove: UseMutationResult<void, Error, number>;
    reorder: UseMutationResult<void, Error, number[], unknown>;
  };
  itemLabel: (item: T) => string;
  renderSummary: (item: T) => ReactNode;
  renderForm: (props: FormRenderProps<T>) => ReactNode;
  isHidden?: (item: T) => boolean;
  /** Filtre optionnel (ex. compétences par catégorie) */
  toolbar?: ReactNode;
  filter?: (item: T) => boolean;
  listHint?: string;
}

export function CrudPage<T extends { id: number }>({
  title,
  addLabel,
  noun,
  emptyText,
  crud,
  itemLabel,
  renderSummary,
  renderForm,
  isHidden,
  toolbar,
  filter,
  listHint = 'Glisse les cartes pour changer l’ordre d’affichage sur le site.',
}: CrudPageProps<T>) {
  const toast = useToast();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [creating, setCreating] = useState(false);
  const [toDelete, setToDelete] = useState<T | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const all = crud.list.data ?? [];
  const items = filter ? all.filter(filter) : all;
  const selected = all.find((i) => i.id === selectedId) ?? null;
  const editing = creating || selected !== null;

  // Sur petit écran, le formulaire est sous la liste : on y amène l'utilisateur.
  useEffect(() => {
    if (editing && window.matchMedia('(max-width: 1100px)').matches) {
      panel.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [editing, selectedId, creating]);

  const startCreate = () => {
    setSelectedId(null);
    setCreating(true);
  };

  const close = () => {
    setSelectedId(null);
    setCreating(false);
  };

  const onSubmit = (data: Draft<T>) => {
    if (creating) {
      crud.create.mutate(data, {
        onSuccess: (created) => {
          toast.success('Ajouté. Le site est à jour.');
          setCreating(false);
          setSelectedId(created.id);
        },
        onError: (error) => toast.error(error),
      });
    } else if (selected) {
      crud.update.mutate(
        { id: selected.id, data },
        {
          onSuccess: () => toast.success('Modifications enregistrées. Le site est à jour.'),
          onError: (error) => toast.error(error),
        },
      );
    }
  };

  const confirmDelete = () => {
    if (!toDelete) return;
    const id = toDelete.id;
    crud.remove.mutate(id, {
      onSuccess: () => {
        toast.success('Supprimé.');
        if (selectedId === id) close();
      },
      onError: (error) => toast.error(error, 'La suppression a échoué.'),
    });
    setToDelete(null);
  };

  return (
    <>
      <AdminHeader title={title}>
        <button type="button" className={styles.btnPrimary} onClick={startCreate}>
          <Icon name="plus" size={18} />
          {addLabel}
        </button>
      </AdminHeader>

      <div className={styles.columns}>
        <div className={styles.listCol}>
          {toolbar}
          <p className={styles.hint}>{listHint}</p>

          {crud.list.isPending && <p className={styles.muted}>Chargement…</p>}
          {crud.list.isError && (
            <p className={styles.fieldError}>
              La liste n’a pas pu être chargée.{' '}
              <button type="button" className={styles.btnText} onClick={() => void crud.list.refetch()}>
                Réessayer
              </button>
            </p>
          )}
          {crud.list.isSuccess && items.length === 0 && (
            <div className={styles.empty}>
              <p>{emptyText}</p>
              <button type="button" className={styles.btnSoft} onClick={startCreate}>
                <Icon name="plus" size={16} />
                {addLabel}
              </button>
            </div>
          )}

          <SortableList
            items={items}
            selectedId={selectedId}
            itemLabel={itemLabel}
            isMuted={isHidden}
            onReorder={(ids) =>
              crud.reorder.mutate(ids, {
                onError: (e) => toast.error(e, 'Le nouvel ordre n’a pas été enregistré.'),
              })
            }
            renderItem={(item) => (
              <>
                <div className={styles.rowBody}>{renderSummary(item)}</div>
                <div className={styles.rowActions}>
                  <button
                    type="button"
                    className={`${styles.iconBtn} ${selectedId === item.id ? styles.iconBtnOn : ''}`}
                    aria-label={`Modifier « ${itemLabel(item)} »`}
                    aria-pressed={selectedId === item.id}
                    onClick={() => {
                      setCreating(false);
                      setSelectedId(item.id);
                    }}
                  >
                    <Icon name="edit" size={17} />
                  </button>
                  <button
                    type="button"
                    className={styles.iconBtn}
                    aria-label={`Supprimer « ${itemLabel(item)} »`}
                    onClick={() => setToDelete(item)}
                  >
                    <Icon name="trash" size={17} />
                  </button>
                </div>
              </>
            )}
          />
        </div>

        <div ref={panel} className={styles.formCol}>
          {editing ? (
            // La clé force un formulaire neuf quand on change d'élément.
            <div key={creating ? 'new' : selectedId} className={styles.panel}>
              {renderForm({
                item: creating ? null : selected,
                saving: crud.create.isPending || crud.update.isPending,
                onSubmit,
                onCancel: close,
              })}
            </div>
          ) : (
            <div className={styles.panelEmpty}>
              <p className="script">rien de sélectionné</p>
              <p>Choisis un élément dans la liste pour le modifier, ou ajoute-en un nouveau.</p>
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={toDelete !== null}
        title={`Supprimer ${noun} ?`}
        text={
          toDelete
            ? `« ${itemLabel(toDelete)} » sera supprimé du site et de l’admin. Cette action est définitive.`
            : ''
        }
        confirmLabel="Supprimer"
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}

/** Pastille Visible / Masqué */
export function VisibilityBadge({ visible }: { visible: boolean }) {
  return (
    <span className={`${styles.badge} ${visible ? styles.badgeOn : styles.badgeOff}`}>
      {visible ? 'Visible' : 'Masqué'}
    </span>
  );
}

/** Pied de formulaire : Annuler + Enregistrer */
export function FormActions({
  saving,
  onCancel,
  isNew,
}: {
  saving: boolean;
  onCancel: () => void;
  isNew: boolean;
}) {
  return (
    <div className={styles.formActions}>
      <button type="button" className={styles.btnGhost} onClick={onCancel}>
        Annuler
      </button>
      <button type="submit" className={styles.btnSave} disabled={saving}>
        {saving ? 'Enregistrement…' : isNew ? 'Ajouter' : 'Enregistrer'}
      </button>
    </div>
  );
}
