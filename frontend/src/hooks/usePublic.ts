// Hooks de données du site public (TanStack Query).
// La langue fait partie de la clé : changer de langue recharge le bon contenu.

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { publicApi, type ProjectQuery } from '../api';
import { isNotFound } from '../api/errors';
import { useLang } from './useLang';

export function useProfile() {
  const lang = useLang();
  return useQuery({
    queryKey: ['public', 'profile', lang],
    queryFn: () => publicApi.getProfile(lang),
    placeholderData: keepPreviousData,
  });
}

export function useExperiences() {
  const lang = useLang();
  return useQuery({
    queryKey: ['public', 'experiences', lang],
    queryFn: () => publicApi.getExperiences(lang),
    placeholderData: keepPreviousData,
  });
}

export function useEducation() {
  const lang = useLang();
  return useQuery({
    queryKey: ['public', 'education', lang],
    queryFn: () => publicApi.getEducation(lang),
    placeholderData: keepPreviousData,
  });
}

export function useSkills() {
  const lang = useLang();
  return useQuery({
    queryKey: ['public', 'skills', lang],
    queryFn: () => publicApi.getSkills(lang),
    placeholderData: keepPreviousData,
  });
}

export function useProjects(query: ProjectQuery = {}) {
  const lang = useLang();
  return useQuery({
    queryKey: ['public', 'projects', lang, query],
    queryFn: () => publicApi.getProjects(lang, query),
    placeholderData: keepPreviousData,
  });
}

export function useProject(slug: string) {
  const lang = useLang();
  return useQuery({
    queryKey: ['public', 'project', slug, lang],
    queryFn: () => publicApi.getProject(slug, lang),
    retry: (count, error) => !isNotFound(error) && count < 2,
  });
}
