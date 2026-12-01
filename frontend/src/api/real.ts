// Implémentation réelle : appels à l'API Spring Boot (cahier des charges, section 8).

import axios, { AxiosError } from 'axios';
import type { AdminApi, PublicApi, Resource } from './contract';
import { AUTH_EXPIRED_EVENT, HttpError, TOKEN_KEY } from './errors';
import type { ApiError, Draft } from '../types';

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Ajoute le jeton JWT aux appels admin.
http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token && config.url?.startsWith('/admin')) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Transforme les erreurs Axios en HttpError ; signale un jeton expiré.
http.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    const status = error.response?.status ?? 0;
    if (status === 401 && error.config?.url?.startsWith('/admin')) {
      window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
    }
    const data = error.response?.data;
    const message = data?.message ?? (status === 0 ? 'network' : error.message);
    return Promise.reject(new HttpError(status, message, data?.errors));
  },
);

function resource<T extends { id: number }>(path: string): Resource<T> {
  return {
    list: () => http.get<T[]>(`/admin/${path}`).then((r) => r.data),
    create: (data: Draft<T>) => http.post<T>(`/admin/${path}`, data).then((r) => r.data),
    update: (id: number, data: Draft<T>) => http.put<T>(`/admin/${path}/${id}`, data).then((r) => r.data),
    remove: (id: number) => http.delete(`/admin/${path}/${id}`).then(() => undefined),
  };
}

export const realPublicApi: PublicApi = {
  getProfile: (lang) => http.get('/public/profile', { params: { lang } }).then((r) => r.data),
  getExperiences: (lang) => http.get('/public/experiences', { params: { lang } }).then((r) => r.data),
  getEducation: (lang) => http.get('/public/education', { params: { lang } }).then((r) => r.data),
  getSkills: (lang) => http.get('/public/skills', { params: { lang } }).then((r) => r.data),
  getProjects: (lang, query = {}) =>
    http.get('/public/projects', { params: { lang, ...query } }).then((r) => r.data),
  getProject: (slug, lang) =>
    http.get(`/public/projects/${encodeURIComponent(slug)}`, { params: { lang } }).then((r) => r.data),
  sendContact: (payload) => http.post('/public/contact', payload).then(() => undefined),
};

export const realAdminApi: AdminApi = {
  login: (email, password) => http.post('/auth/login', { email, password }).then((r) => r.data),
  getProfile: () => http.get('/admin/profile').then((r) => r.data),
  updateProfile: (data) => http.put('/admin/profile', data).then((r) => r.data),
  experiences: resource('experiences'),
  projects: resource('projects'),
  skills: resource('skills'),
  education: resource('education'),
  reorder: (type, ids) => http.put(`/admin/${type}/reorder`, ids).then(() => undefined),
  getMessages: () => http.get('/admin/messages').then((r) => r.data),
  setMessageRead: (id, read) => http.patch(`/admin/messages/${id}`, { read }).then(() => undefined),
  deleteMessage: (id) => http.delete(`/admin/messages/${id}`).then(() => undefined),
  upload: (file) => {
    const form = new FormData();
    form.append('file', file);
    return http
      .post('/admin/uploads', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((r) => r.data);
  },
};
