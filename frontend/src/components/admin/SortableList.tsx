// Liste réordonnable par glisser-déposer (souris, tactile et clavier).

import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { ReactNode } from 'react';
import { Icon } from '../ui/Icon';
import styles from './Admin.module.css';

interface SortableListProps<T extends { id: number }> {
  items: T[];
  onReorder: (ids: number[]) => void;
  renderItem: (item: T) => ReactNode;
  itemLabel: (item: T) => string;
  selectedId?: number | null;
  isMuted?: (item: T) => boolean;
}

function Row({
  id,
  label,
  selected,
  muted,
  children,
}: {
  id: number;
  label: string;
  selected: boolean;
  muted: boolean;
  children: ReactNode;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`${styles.row} ${selected ? styles.rowSelected : ''} ${muted ? styles.rowMuted : ''} ${isDragging ? styles.rowDragging : ''}`}
    >
      <button
        type="button"
        ref={setActivatorNodeRef}
        className={styles.grip}
        aria-label={`Déplacer « ${label} »`}
        {...attributes}
        {...listeners}
      >
        <Icon name="grip" size={18} />
      </button>
      {children}
    </li>
  );
}

export function SortableList<T extends { id: number }>({
  items,
  onReorder,
  renderItem,
  itemLabel,
  selectedId,
  isMuted,
}: SortableListProps<T>) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = items.findIndex((i) => i.id === active.id);
    const to = items.findIndex((i) => i.id === over.id);
    onReorder(arrayMove(items, from, to).map((i) => i.id));
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={onDragEnd}
      accessibility={{
        screenReaderInstructions: {
          draggable:
            'Pour déplacer un élément, appuie sur Espace, utilise les flèches, puis Espace pour le poser.',
        },
      }}
    >
      <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
        <ul className={styles.list}>
          {items.map((item) => (
            <Row
              key={item.id}
              id={item.id}
              label={itemLabel(item)}
              selected={selectedId === item.id}
              muted={isMuted?.(item) ?? false}
            >
              {renderItem(item)}
            </Row>
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}
