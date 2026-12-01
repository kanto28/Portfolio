// Point d'entrée unique pour les données.
// Sans VITE_API_URL, le site tourne en mode démo avec des données locales.

import type { AdminApi, PublicApi } from './contract';
import { mockAdminApi, mockPublicApi } from './mock';
import { realAdminApi, realPublicApi } from './real';

export const IS_DEMO = !import.meta.env.VITE_API_URL;

export const publicApi: PublicApi = IS_DEMO ? mockPublicApi : realPublicApi;
export const adminApi: AdminApi = IS_DEMO ? mockAdminApi : realAdminApi;

export type { ProjectQuery } from './contract';
