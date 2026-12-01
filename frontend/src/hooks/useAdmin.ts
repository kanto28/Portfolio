// Hooks de données de l'espace admin.
// Après chaque enregistrement, le cache du site public est vidé : le site se met à jour tout de suite.

import { useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { adminApi } from '../api';
import type { Resource } from '../api/contract';
import type {
  AdminEducation,
  AdminExperience,
  AdminProject,
  AdminSkill,
  ContactMessage,
  Draft,
  ReorderType,
} from '../types';

type ResourceKey = 'experiences' | 'projects' | 'skills' | 'education';

interface ResourceMap {
  experiences: AdminExperience;
  projects: AdminProject;
  skills: AdminSkill;
  education: AdminEducation;
}

function refreshPublic(client: QueryClient) {
  void client.invalidateQueries({ queryKey: ['public'] });
}

/** Liste + création + modification + suppression + réordonnancement d'un type de contenu. */
export function useCrud<K extends ResourceKey>(key: K) {
  type T = ResourceMap[K];
  const client = useQueryClient();
  const api = adminApi[key] as unknown as Resource<T>;
  const queryKey = ['admin', key];

  const list = useQuery({ queryKey, queryFn: () => api.list() });

  const onDone = () => {
    void client.invalidateQueries({ queryKey });
    refreshPublic(client);
  };

  const create = useMutation({ mutationFn: (data: Draft<T>) => api.create(data), onSuccess: onDone });
  const update = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Draft<T> }) => api.update(id, data),
    onSuccess: onDone,
  });
  const remove = useMutation({ mutationFn: (id: number) => api.remove(id), onSuccess: onDone });

  // Réordonnancement optimiste : la liste bouge tout de suite, l'API suit.
  const reorder = useMutation({
    mutationFn: (ids: number[]) => adminApi.reorder(key as ReorderType, ids),
    onMutate: async (ids: number[]) => {
      await client.cancelQueries({ queryKey });
      const previous = client.getQueryData<T[]>(queryKey);
      if (previous) {
        const position = new Map(ids.map((id, i) => [id, i]));
        const next = previous.map((item) =>
          position.has(item.id) ? { ...item, displayOrder: position.get(item.id)! } : item,
        );
        next.sort((a, b) => a.displayOrder - b.displayOrder);
        client.setQueryData(queryKey, next);
      }
      return { previous };
    },
    onError: (_error, _ids, context) => {
      if (context?.previous) client.setQueryData(queryKey, context.previous);
    },
    onSettled: onDone,
  });

  return { list, create, update, remove, reorder };
}

export function useAdminProfile() {
  const client = useQueryClient();
  const profile = useQuery({ queryKey: ['admin', 'profile'], queryFn: adminApi.getProfile });
  const save = useMutation({
    mutationFn: adminApi.updateProfile,
    onSuccess: (data) => {
      client.setQueryData(['admin', 'profile'], data);
      refreshPublic(client);
    },
  });
  return { profile, save };
}

export function useMessages() {
  const client = useQueryClient();
  const queryKey = ['admin', 'messages'];
  const list = useQuery({ queryKey, queryFn: adminApi.getMessages });
  const onDone = () => void client.invalidateQueries({ queryKey });
  const setRead = useMutation({
    mutationFn: ({ id, read }: { id: number; read: boolean }) => adminApi.setMessageRead(id, read),
    // Mise à jour immédiate de l'affichage, avant la réponse de l'API.
    onMutate: ({ id, read }) => {
      client.setQueryData<ContactMessage[]>(queryKey, (list) =>
        list?.map((m) => (m.id === id ? { ...m, read } : m)),
      );
    },
    onSettled: onDone,
  });
  const remove = useMutation({ mutationFn: adminApi.deleteMessage, onSuccess: onDone });
  return { list, setRead, remove };
}

export function useUpload() {
  return useMutation({ mutationFn: adminApi.upload });
}
