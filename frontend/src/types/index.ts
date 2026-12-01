// Types partagés. Ils suivent les DTO prévus pour l'API Spring Boot.

export type Lang = 'fr' | 'en';

export type ProjectCategory = 'WEB' | 'MOBILE' | 'DATA' | 'POWER_PLATFORM';
export const PROJECT_CATEGORIES: ProjectCategory[] = ['WEB', 'MOBILE', 'DATA', 'POWER_PLATFORM'];

export type SkillCategory = 'BACKEND' | 'FRONTEND' | 'MOBILE' | 'DATA_BI' | 'POWER_PLATFORM' | 'TOOLS_DESIGN';
export const SKILL_CATEGORIES: SkillCategory[] = [
  'BACKEND',
  'FRONTEND',
  'MOBILE',
  'DATA_BI',
  'POWER_PLATFORM',
  'TOOLS_DESIGN',
];

export type FeatureIcon =
  | 'box'
  | 'swap'
  | 'qr'
  | 'shield'
  | 'chart'
  | 'user'
  | 'phone'
  | 'spark'
  | 'database'
  | 'flow'
  | 'search'
  | 'lock';
export const FEATURE_ICONS: FeatureIcon[] = [
  'box',
  'swap',
  'qr',
  'shield',
  'chart',
  'user',
  'phone',
  'spark',
  'database',
  'flow',
  'search',
  'lock',
];

/* ---------- Site public (une seule langue par champ) ---------- */

export interface AboutCard {
  id: number;
  title: string;
  text: string;
}

export interface Profile {
  fullName: string;
  title: string;
  tagline: string;
  location: string;
  photoUrl: string | null;
  email: string;
  linkedinUrl: string | null;
  githubUrl: string | null;
  cvUrl: string | null;
  availableForWork: boolean;
  aboutCards: AboutCard[];
}

export interface Experience {
  id: number;
  position: string;
  organization: string;
  location: string;
  startDate: string; // AAAA-MM
  endDate: string | null; // AAAA-MM
  current: boolean;
  description: string;
  technologies: string[];
}

export interface Education {
  id: number;
  degree: string;
  school: string;
  startYear: number;
  endYear: number | null;
}

export interface SkillGroup {
  category: SkillCategory;
  skills: { id: number; name: string }[];
}

export interface ProjectSummary {
  id: number;
  slug: string;
  title: string;
  badge: string | null;
  categories: ProjectCategory[];
  tagline: string;
  shortDescription: string;
  stack: string[];
  coverImageUrl: string | null;
  featured: boolean;
}

export interface ArchitectureStep {
  title: string;
  subtitle: string;
}

export interface ProjectFeature {
  id: number;
  icon: FeatureIcon;
  title: string;
  description: string;
}

export interface ProjectChallenge {
  id: number;
  title: string;
  description: string;
}

export interface ProjectImage {
  id: number;
  url: string;
  caption: string;
}

export interface ProjectLink {
  slug: string;
  title: string;
}

export interface ProjectDetail extends ProjectSummary {
  role: string;
  period: string;
  contextLabel: string;
  status: string;
  contextText: string;
  quote: string;
  architectureSteps: ArchitectureStep[];
  features: ProjectFeature[];
  challenges: ProjectChallenge[];
  images: ProjectImage[];
  codeUrl: string | null;
  demoUrl: string | null;
  previous: ProjectLink | null;
  next: ProjectLink | null;
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  website?: string; // champ piège anti-robots, doit rester vide
}

/* ---------- Admin (les deux langues) ---------- */

export interface AdminAboutCard {
  id: number;
  titleFr: string;
  titleEn: string;
  textFr: string;
  textEn: string;
  displayOrder: number;
}

export interface AdminProfile {
  fullName: string;
  titleFr: string;
  titleEn: string;
  taglineFr: string;
  taglineEn: string;
  locationFr: string;
  locationEn: string;
  photoUrl: string | null;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  cvUrlFr: string | null;
  cvUrlEn: string | null;
  availableForWork: boolean;
  aboutCards: AdminAboutCard[];
}

export interface AdminExperience {
  id: number;
  positionFr: string;
  positionEn: string;
  organization: string;
  locationFr: string;
  locationEn: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  descriptionFr: string;
  descriptionEn: string;
  technologies: string[];
  displayOrder: number;
  visible: boolean;
}

export interface AdminArchitectureStep {
  titleFr: string;
  titleEn: string;
  subtitleFr: string;
  subtitleEn: string;
}

export interface AdminProjectFeature {
  id?: number;
  icon: FeatureIcon;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
}

export interface AdminProjectChallenge {
  id?: number;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
}

export interface AdminProjectImage {
  id?: number;
  url: string;
  captionFr: string;
  captionEn: string;
}

export interface AdminProject {
  id: number;
  slug: string;
  titleFr: string;
  titleEn: string;
  badgeFr: string;
  badgeEn: string;
  categories: ProjectCategory[];
  taglineFr: string;
  taglineEn: string;
  shortDescriptionFr: string;
  shortDescriptionEn: string;
  stack: string[];
  roleFr: string;
  roleEn: string;
  periodFr: string;
  periodEn: string;
  contextLabelFr: string;
  contextLabelEn: string;
  statusFr: string;
  statusEn: string;
  contextTextFr: string;
  contextTextEn: string;
  quoteFr: string;
  quoteEn: string;
  architectureSteps: AdminArchitectureStep[];
  features: AdminProjectFeature[];
  challenges: AdminProjectChallenge[];
  images: AdminProjectImage[];
  coverImageUrl: string | null;
  codeUrl: string;
  demoUrl: string;
  featured: boolean;
  displayOrder: number;
  visible: boolean;
}

export interface AdminSkill {
  id: number;
  nameFr: string;
  nameEn: string;
  category: SkillCategory;
  displayOrder: number;
}

export interface AdminEducation {
  id: number;
  degreeFr: string;
  degreeEn: string;
  school: string;
  startYear: number;
  endYear: number | null;
  displayOrder: number;
  visible: boolean;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string; // ISO
}

export type ReorderType = 'experiences' | 'projects' | 'skills' | 'education' | 'about-cards';

/** Données envoyées à la création / modification (sans id ni ordre). */
export type Draft<T> = Omit<T, 'id' | 'displayOrder'>;

/** Erreur renvoyée par l'API : { status, message, errors } */
export interface ApiError {
  status: number;
  message: string;
  errors?: Record<string, string>;
}
