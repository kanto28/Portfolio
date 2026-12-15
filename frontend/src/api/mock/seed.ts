// Données de test (mode démo, sans backend).
// Elles reprennent le contenu initial du cahier des charges (section 13).
// La liste des projets est provisoire : les projets finaux seront saisis dans l'admin.

import type {
  AdminEducation,
  AdminExperience,
  AdminProfile,
  AdminProject,
  AdminSkill,
  ContactMessage,
  SkillCategory,
} from '../../types';

export interface MockDb {
  profile: AdminProfile;
  experiences: AdminExperience[];
  projects: AdminProject[];
  skills: AdminSkill[];
  education: AdminEducation[];
  messages: ContactMessage[];
  nextId: number;
}

const profile: AdminProfile = {
  fullName: 'Kanto Andrianaivosoa',
  titleFr: 'Développeuse Full Stack · Digitalisation & Data',
  titleEn: 'Full Stack Developer · Digital Transformation & Data',
  taglineFr:
    'Je conçois des applications, automatise des processus et transforme les données en solutions utiles.',
  taglineEn: 'I build applications, automate processes and turn data into useful solutions.',
  locationFr: 'Antananarivo, Madagascar',
  locationEn: 'Antananarivo, Madagascar',
  photoUrl: null,
  email: 'kantoandrianaivosoa28@gmail.com',
  linkedinUrl: '',
  githubUrl: 'https://github.com/kanto28',
  cvUrlFr: null,
  cvUrlEn: null,
  availableForWork: false,
  aboutCards: [
    {
      id: 1,
      displayOrder: 0,
      titleFr: 'Qui je suis',
      titleEn: 'Who I am',
      textFr:
        'Développeuse full stack basée à Antananarivo, en Master 2 MBDS (IT University × Université Côte d’Azur). Je travaille sur le web, le mobile et la data.',
      textEn:
        'Full stack developer based in Antananarivo, in the second year of the MBDS master’s programme (IT University × Université Côte d’Azur). I work across web, mobile and data.',
    },
    {
      id: 2,
      displayOrder: 1,
      titleFr: 'Ce que j’aime faire',
      titleEn: 'What I enjoy',
      textFr:
        'Transformer un processus compliqué en un outil simple, du schéma de base de données jusqu’à l’interface.',
      textEn:
        'Turning a tangled process into a simple tool, from the database schema all the way to the interface.',
    },
    {
      id: 3,
      displayOrder: 2,
      titleFr: 'Où j’en suis',
      titleEn: 'Where I am now',
      textFr: 'Assistante technique de digitalisation et de suivi-évaluation au PNUD Madagascar.',
      textEn: 'Digital transformation and monitoring & evaluation technical assistant at UNDP Madagascar.',
    },
  ],
};

const experiences: AdminExperience[] = [
  {
    id: 1,
    displayOrder: 0,
    visible: true,
    positionFr: 'Développeuse Power Platform (stage)',
    positionEn: 'Power Platform developer (internship)',
    organization: 'PNUD Madagascar',
    locationFr: 'Antananarivo',
    locationEn: 'Antananarivo',
    startDate: '2026-02',
    endDate: null,
    current: true,
    descriptionFr:
      'Solution de gestion d’actifs et automatisation des processus métier : suivi des équipements, workflows Power Automate, tags et scan, tableau de bord Power BI.',
    descriptionEn:
      'Asset management solution and business process automation: equipment tracking, Power Automate workflows, tagging and scanning, Power BI dashboard.',
    technologies: ['Power Apps', 'Power Automate', 'SharePoint', 'Power BI'],
  },
  {
    id: 2,
    displayOrder: 1,
    visible: true,
    positionFr: 'Développeuse full stack (stage)',
    positionEn: 'Full stack developer (internship)',
    organization: 'SEMBA Madagascar',
    locationFr: 'Antananarivo',
    locationEn: 'Antananarivo',
    startDate: '2024-08',
    endDate: '2024-10',
    current: false,
    descriptionFr:
      'Application web de GMAO pour la gestion des interventions et des demandes de maintenance : backend, interfaces, workflows et authentification.',
    descriptionEn:
      'Maintenance management (CMMS) web app for work orders and maintenance requests: backend, interfaces, workflows and authentication.',
    technologies: ['PHP', 'CodeIgniter', 'MySQL'],
  },
];

const education: AdminEducation[] = [
  {
    id: 1,
    displayOrder: 0,
    visible: true,
    degreeFr: 'Master 2 MBDS',
    degreeEn: 'Master’s degree, year 2 (MBDS)',
    school: 'IT University × Université Côte d’Azur',
    startYear: 2025,
    endYear: 2026,
  },
  {
    id: 2,
    displayOrder: 1,
    visible: true,
    degreeFr: 'Master 1',
    degreeEn: 'Master’s degree, year 1',
    school: 'IT University',
    startYear: 2024,
    endYear: 2025,
  },
  {
    id: 3,
    displayOrder: 2,
    visible: true,
    degreeFr: 'Licence Informatique',
    degreeEn: 'Bachelor’s degree in Computer Science',
    school: 'IT University',
    startYear: 2021,
    endYear: 2024,
  },
  {
    id: 4,
    displayOrder: 3,
    visible: true,
    degreeFr: 'Baccalauréat série D',
    degreeEn: 'Baccalaureate (science track)',
    school: 'ACEEM Antananarivo',
    startYear: 2020,
    endYear: 2021,
  },
];

const skillList: Record<SkillCategory, string[]> = {
  BACKEND: ['Spring Boot', 'Spring Cloud', 'FastAPI', 'Node.js', 'Express.js', 'Laravel', 'CodeIgniter'],
  FRONTEND: ['React', 'Angular', 'TypeScript', 'HTML', 'CSS'],
  MOBILE: ['Kotlin', 'Jetpack Compose', 'React Native (Expo)', 'TensorFlow Lite'],
  DATA_BI: ['PostgreSQL', 'MySQL', 'MongoDB', 'Power BI', 'SurveyCTO'],
  POWER_PLATFORM: ['Power Apps', 'Power Automate', 'SharePoint'],
  TOOLS_DESIGN: ['Git', 'GitHub', 'Postman', 'Adobe XD', 'Photoshop'],
};

let skillId = 1;
const skills: AdminSkill[] = Object.entries(skillList).flatMap(([category, names]) =>
  names.map((name, i) => ({
    id: skillId++,
    nameFr: name,
    nameEn: name,
    category: category as SkillCategory,
    displayOrder: i,
  })),
);

/** Projet minimal : les champs détaillés restent vides. */
function baseProject(p: Partial<AdminProject> & Pick<AdminProject, 'id' | 'slug' | 'titleFr'>): AdminProject {
  return {
    titleEn: p.titleFr,
    badgeFr: '',
    badgeEn: '',
    categories: [],
    taglineFr: '',
    taglineEn: '',
    shortDescriptionFr: '',
    shortDescriptionEn: '',
    stack: [],
    roleFr: '',
    roleEn: '',
    periodFr: '',
    periodEn: '',
    contextLabelFr: '',
    contextLabelEn: '',
    statusFr: '',
    statusEn: '',
    contextTextFr: '',
    contextTextEn: '',
    quoteFr: '',
    quoteEn: '',
    architectureSteps: [],
    features: [],
    challenges: [],
    images: [],
    coverImageUrl: null,
    codeUrl: '',
    demoUrl: '',
    featured: false,
    displayOrder: p.id - 1,
    visible: true,
    ...p,
  };
}

const projects: AdminProject[] = [
  baseProject({
    id: 1,
    slug: 'asset-management',
    titleFr: 'Asset Management',
    titleEn: 'Asset Management',
    badgeFr: 'Mémoire M2',
    badgeEn: 'Master’s thesis',
    categories: ['WEB'],
    featured: true,
    taglineFr:
      'Une plateforme web pour suivre chaque équipement : qui le détient, où il se trouve, comment il a circulé, et quels contrôles prioriser lors des inventaires.',
    taglineEn:
      'A web platform to follow every piece of equipment: who holds it, where it is, how it moved, and which checks to prioritise during inventories.',
    shortDescriptionFr:
      'Gestion et traçabilité des actifs : rôles, transferts, inventaire par QR code et journal d’audit.',
    shortDescriptionEn:
      'Asset management and traceability: roles, transfers, QR code inventory and audit log.',
    stack: ['Java 21', 'Spring Boot', 'Spring Security', 'JPA', 'PostgreSQL', 'React', 'TypeScript', 'Vite'],
    roleFr: 'Conception et développement full stack',
    roleEn: 'Full stack design and development',
    periodFr: '2026',
    periodEn: '2026',
    contextLabelFr: 'Mémoire M2, contexte PNUD Madagascar',
    contextLabelEn: 'Master’s thesis, UNDP Madagascar context',
    statusFr: 'Prototype fonctionnel',
    statusEn: 'Working prototype',
    contextTextFr:
      'Pendant mon stage au PNUD Madagascar, j’ai travaillé sur le suivi des équipements avec la Power Platform. Pour mon mémoire, j’ai conçu à côté un prototype personnel, distinct de la solution utilisée par le PNUD, pour répondre à une question : comment garantir à la fois la traçabilité des opérations, le contrôle d’accès par périmètre et la fiabilité des inventaires ? Ce prototype n’est pas en production.',
    contextTextEn:
      'During my internship at UNDP Madagascar, I worked on equipment tracking with the Power Platform. For my thesis I built a separate personal prototype, distinct from the solution UNDP uses, to answer one question: how do you guarantee traceable operations, scoped access control and reliable inventories at the same time? The prototype is not in production.',
    quoteFr: 'Savoir à tout moment où est un équipement, qui l’a, et ce qui lui est arrivé.',
    quoteEn: 'Knowing at any moment where a piece of equipment is, who has it, and what happened to it.',
    architectureSteps: [
      {
        titleFr: 'React + Vite',
        titleEn: 'React + Vite',
        subtitleFr: 'Interface en TypeScript, tableaux de bord et formulaires',
        subtitleEn: 'TypeScript interface, dashboards and forms',
      },
      {
        titleFr: 'API REST Spring Boot',
        titleEn: 'Spring Boot REST API',
        subtitleFr: 'Java 21, Spring Security + JWT, documentation Swagger',
        subtitleEn: 'Java 21, Spring Security + JWT, Swagger docs',
      },
      {
        titleFr: 'PostgreSQL',
        titleEn: 'PostgreSQL',
        subtitleFr: 'Modèle JPA / Hibernate',
        subtitleEn: 'JPA / Hibernate model',
      },
    ],
    features: [
      {
        id: 1,
        icon: 'box',
        titleFr: 'Gestion des actifs',
        titleEn: 'Asset management',
        descriptionFr: 'Actifs, catégories, projets, bâtiments et salles, avec import CSV validé.',
        descriptionEn: 'Assets, categories, projects, buildings and rooms, with validated CSV import.',
      },
      {
        id: 2,
        icon: 'swap',
        titleFr: 'Affectations et transferts',
        titleEn: 'Assignments and transfers',
        descriptionFr:
          'Historique des détenteurs et workflow de transfert : demande, validation, rejet, exécution.',
        descriptionEn: 'Holder history and a transfer workflow: request, approval, rejection, execution.',
      },
      {
        id: 3,
        icon: 'qr',
        titleFr: 'Inventaire par QR code',
        titleEn: 'QR code inventory',
        descriptionFr:
          'Campagnes d’inventaire avec génération et scan de QR codes pour la vérification physique.',
        descriptionEn: 'Inventory campaigns with QR code generation and scanning for physical checks.',
      },
      {
        id: 4,
        icon: 'shield',
        titleFr: 'Journal d’audit chaîné',
        titleEn: 'Chained audit log',
        descriptionFr:
          'Anciennes et nouvelles valeurs enregistrées, chaînées par hash SHA-256 : une modification devient détectable.',
        descriptionEn:
          'Old and new values are recorded and chained with SHA-256 hashes, so any tampering becomes detectable.',
      },
      {
        id: 5,
        icon: 'chart',
        titleFr: 'Score de risque explicable',
        titleEn: 'Explainable risk score',
        descriptionFr:
          'Détection d’anomalies d’inventaire par règles métier, avec les raisons affichées pour chaque score.',
        descriptionEn: 'Rule-based detection of inventory anomalies, with the reasons shown for every score.',
      },
      {
        id: 6,
        icon: 'user',
        titleFr: 'Accès par rôles',
        titleEn: 'Role-based access',
        descriptionFr:
          'JWT et RBAC : admin, gestionnaire, auditeur, utilisateur, limités par projet et bâtiment.',
        descriptionEn: 'JWT and RBAC: admin, manager, auditor, user, scoped by project and building.',
      },
    ],
    challenges: [
      {
        id: 1,
        titleFr: 'Rendre l’historique vérifiable',
        titleEn: 'Making the history verifiable',
        descriptionFr:
          'Chaque entrée du journal contient le hash de la précédente : modifier une ligne casse la chaîne. Cela rend les modifications détectables, sans garantir une immuabilité absolue.',
        descriptionEn:
          'Each log entry stores the hash of the previous one, so editing a line breaks the chain. Changes become detectable, without claiming absolute immutability.',
      },
      {
        id: 2,
        titleFr: 'Limiter l’accès par périmètre',
        titleEn: 'Scoping access',
        descriptionFr:
          'Un gestionnaire ne voit que les actifs de ses projets et bâtiments : le filtrage se fait côté API, pas seulement dans l’interface.',
        descriptionEn:
          'A manager only sees assets from their own projects and buildings: filtering happens in the API, not just in the interface.',
      },
      {
        id: 3,
        titleFr: 'Rendre le risque compréhensible',
        titleEn: 'Making risk understandable',
        descriptionFr:
          'Plutôt qu’une note opaque, le score affiche les règles qui l’expliquent, pour que l’auditeur sache quoi vérifier.',
        descriptionEn:
          'Instead of an opaque number, the score lists the rules behind it, so the auditor knows what to check.',
      },
    ],
    images: [],
  }),
  baseProject({
    id: 2,
    slug: 'pizzai',
    titleFr: 'PizzAI',
    badgeFr: 'Académique',
    badgeEn: 'Academic',
    categories: ['MOBILE'],
    featured: true,
    taglineFr: 'Une application Android qui recommande des pizzas et reconnaît les photos, même hors ligne.',
    taglineEn: 'An Android app that recommends pizzas and recognises photos, even offline.',
    shortDescriptionFr:
      'Application Android de recommandation avec GPT-4o-mini et classification d’images hors ligne.',
    shortDescriptionEn: 'Android recommendation app using GPT-4o-mini and offline image classification.',
    stack: ['Kotlin', 'Jetpack Compose', 'TensorFlow Lite', 'GPT-4o-mini', 'REST'],
    roleFr: 'Développement mobile',
    roleEn: 'Mobile development',
    contextLabelFr: 'Projet académique',
    contextLabelEn: 'Academic project',
  }),
  baseProject({
    id: 3,
    slug: 'cinetrack',
    titleFr: 'CineTrack',
    badgeFr: 'Académique',
    badgeEn: 'Academic',
    categories: ['WEB'],
    featured: true,
    taglineFr: 'Suivre ses films et séries, et voir ses habitudes de visionnage en graphiques.',
    taglineEn: 'Track your films and series, and see your viewing habits as charts.',
    shortDescriptionFr:
      'Suivi de films et séries avec l’API TMDB, authentification JWT et tableau de statistiques.',
    shortDescriptionEn:
      'Film and series tracker using the TMDB API, JWT authentication and a stats dashboard.',
    stack: ['React 18', 'TypeScript', 'TMDB API', 'TanStack Query', 'Recharts', 'JWT'],
    contextLabelFr: 'Projet académique',
    contextLabelEn: 'Academic project',
  }),
  baseProject({
    id: 4,
    slug: 'gestion-actifs-pnud',
    titleFr: 'Gestion d’actifs PNUD',
    titleEn: 'UNDP asset management',
    badgeFr: 'Stage PNUD',
    badgeEn: 'UNDP internship',
    categories: ['POWER_PLATFORM'],
    shortDescriptionFr:
      'Suivi des équipements, workflows d’approbation, tags et scan, fiches de détention générées automatiquement.',
    shortDescriptionEn:
      'Equipment tracking, approval workflows, tagging and scanning, and automatically generated custody forms.',
    stack: ['Power Apps', 'Power Automate', 'SharePoint', 'VBA'],
    periodFr: '2026',
    periodEn: '2026',
    contextLabelFr: 'Stage PNUD Madagascar',
    contextLabelEn: 'UNDP Madagascar internship',
  }),
  baseProject({
    id: 5,
    slug: 'tableau-de-bord-cms1',
    titleFr: 'Tableau de bord CMS1 2026',
    titleEn: 'CMS1 2026 dashboard',
    badgeFr: 'Stage PNUD',
    badgeEn: 'UNDP internship',
    categories: ['DATA', 'POWER_PLATFORM'],
    shortDescriptionFr:
      'Rapport Power BI de suivi, publié et intégré au site SharePoint de suivi-évaluation du PNUD.',
    shortDescriptionEn:
      'Power BI monitoring report, published and embedded in UNDP’s monitoring and evaluation SharePoint site.',
    stack: ['Power BI', 'SharePoint'],
    periodFr: '2026',
    periodEn: '2026',
    contextLabelFr: 'Stage PNUD Madagascar',
    contextLabelEn: 'UNDP Madagascar internship',
  }),
  baseProject({
    id: 6,
    slug: 'generateur-de-datasets',
    titleFr: 'Générateur de datasets',
    titleEn: 'Dataset generator',
    badgeFr: 'Académique',
    badgeEn: 'Academic',
    categories: ['WEB'],
    shortDescriptionFr: 'Génération de jeux de données en microservices, export JSON, CSV, XML et SQL.',
    shortDescriptionEn: 'Microservice-based dataset generation, with JSON, CSV, XML and SQL export.',
    stack: ['Java', 'Spring Boot', 'Spring Cloud', 'Resilience4J', 'Postman', 'Newman'],
  }),
  baseProject({
    id: 7,
    slug: 'vous-etes-le-heros',
    titleFr: 'VEH, Vous Êtes le Héros',
    titleEn: 'VEH, You Are the Hero',
    badgeFr: 'Projet d’équipe',
    badgeEn: 'Team project',
    categories: ['MOBILE'],
    shortDescriptionFr:
      'Plateforme de jeux narratifs interactifs : j’ai réalisé l’application mobile de l’équipe.',
    shortDescriptionEn: 'Interactive story game platform: I built the team’s mobile app.',
    stack: ['React Native', 'Expo', 'TypeScript'],
  }),
  baseProject({
    id: 8,
    slug: 'ma-distribution',
    titleFr: 'Ma Distribution',
    badgeFr: 'En cours',
    badgeEn: 'In progress',
    categories: ['WEB', 'DATA'],
    shortDescriptionFr:
      'Gestion de stock pour une distribution de produits pour bébés : ventes FIFO et analyses.',
    shortDescriptionEn: 'Stock management for a baby products distributor: FIFO sales and analytics.',
    stack: [],
    contextLabelFr: 'Projet personnel',
    contextLabelEn: 'Personal project',
  }),
  baseProject({
    id: 9,
    slug: 'gmao-semba',
    titleFr: 'GMAO SEMBA',
    titleEn: 'SEMBA CMMS',
    badgeFr: 'Stage SEMBA',
    badgeEn: 'SEMBA internship',
    categories: ['WEB'],
    shortDescriptionFr: 'Gestion des interventions et des demandes de maintenance, réalisée en stage.',
    shortDescriptionEn: 'Work orders and maintenance request management, built during an internship.',
    stack: ['PHP', 'CodeIgniter', 'MySQL'],
    periodFr: '2024',
    periodEn: '2024',
    contextLabelFr: 'Stage SEMBA Madagascar',
    contextLabelEn: 'SEMBA Madagascar internship',
  }),
];


/** Contenu V16.5 validé : neuf réalisations, avec quatre projets phares. */
const portfolioProjects: AdminProject[] = [
  { ...projects[0], statusFr:'Mémoire M2 · avancement à confirmer',statusEn:'Master’s thesis · progress to be confirmed',displayOrder:0 },
  baseProject({
    id: 10, slug: 'fivoarana', titleFr: 'Fivoarana', titleEn: 'Fivoarana',
    badgeFr: 'Professionnel · En production', badgeEn: 'Professional · In production',
    categories: ['WEB'], featured: true,
    taglineFr: 'Application web de gestion d’une organisation malgache, utilisée en production.',
    taglineEn: 'Live organization-management web application for a Malagasy organization.',
    shortDescriptionFr: 'Gestion des membres, projets, formations, bureaux de vote et calendrier ; application en production.',
    shortDescriptionEn: 'Management of members, projects, training sessions, polling stations and calendar; live application.',
    stack: ['FastAPI', 'SQLAlchemy', 'MySQL', 'React', 'TypeScript', 'Vite', 'GitHub Actions'],
    roleFr: 'Développement Full Stack depuis juin 2026 : reprise de l’existant, nouveaux modules, sécurité et CI/CD.',
    roleEn: 'Full stack development since June 2026: extending an existing application, new modules, security and CI/CD.',
    periodFr: 'Juin 2026 – aujourd’hui', periodEn: 'June 2026 – present',
    contextLabelFr: 'Projet réel en production', contextLabelEn: 'Live production project',
    statusFr: 'En production', statusEn: 'In production',
    contextTextFr: 'Reprise d’une application existante pour améliorer la gestion quotidienne d’une organisation malgache. Le projet comprend des fonctionnalités métiers, des contrôles d’accès et un déploiement automatisé.',
    contextTextEn: 'Extension of an existing app to help manage a Malagasy organization, with business features, access control and automated deployment.',
    features: [
      {id:1,icon:'chart',titleFr:'Journal d’activité',titleEn:'Audit log',descriptionFr:'Traçabilité des ajouts, modifications et suppressions avec valeurs avant/après.',descriptionEn:'Changes, additions and deletions tracked with before/after values.'},
      {id:2,icon:'shield',titleFr:'Fichiers protégés',titleEn:'Secured files',descriptionFr:'Accès authentifié aux documents et validations des types et tailles.',descriptionEn:'Authenticated file access and upload validation.'},
      {id:3,icon:'flow',titleFr:'Gestion métier',titleEn:'Business workflows',descriptionFr:'Bureaux de vote, formations à statuts automatiques, calendrier et projets multi-devises.',descriptionEn:'Polling stations, automated training statuses, calendar and multi-currency projects.'},
    ],
    challenges: [{id:1,titleFr:'Performance',titleEn:'Performance',descriptionFr:'Poids initial réduit d’environ 1,35 Mo à 300 Ko (−78 %).',descriptionEn:'Initial bundle reduced from ~1.35 MB to ~300 KB (−78%).'}],
  }),
  { ...projects[3], featured:true, displayOrder:2, badgeFr:'Utilisé au PNUD',badgeEn:'Used at UNDP',
    taglineFr:'Application Power Platform réellement utilisée pour gérer les équipements du PNUD Madagascar.',
    taglineEn:'Power Platform solution used for equipment management at UNDP Madagascar.',
    roleFr:'Conception et développement Power Platform ; automatisation, tags, scan et accompagnement des utilisateurs.',
    roleEn:'Power Platform development, process automation, tagging, scanning and user support.',
    statusFr:'Utilisée au PNUD Madagascar',statusEn:'In use at UNDP Madagascar',
    contextTextFr:'Projet opérationnel de digitalisation du suivi des équipements et des processus métier.',
    contextTextEn:'Operational digitalization project for equipment tracking and related business processes.' },
  baseProject({
    id:11,slug:'suivi-evaluation-pnud',titleFr:'Système digital de suivi-évaluation',titleEn:'Digital monitoring & evaluation system',
    badgeFr:'PNUD · Mission en cours',badgeEn:'UNDP · Ongoing assignment', categories:['DATA','POWER_PLATFORM'],featured:true,
    taglineFr:'Gestion, qualité et valorisation des données de suivi-évaluation au PNUD Madagascar.',
    taglineEn:'Management, quality control and reporting of monitoring and evaluation data at UNDP Madagascar.',
    shortDescriptionFr:'SurveyCTO, Power BI, reporting, CMS1, UN INFO, Quantum et cartographie des interventions.',
    shortDescriptionEn:'SurveyCTO, Power BI, reporting, CMS1, UN INFO, Quantum and intervention mapping.',
    stack:['SurveyCTO','Power BI','SharePoint','CMS1','UN INFO','Quantum'],
    roleFr:'Administration des plateformes, contrôle et validation de données, formation, reporting et suivi des portefeuilles.',
    roleEn:'Platform administration, data quality and validation, training, reporting and portfolio monitoring.',
    periodFr:'2026 – en cours',periodEn:'2026 – ongoing',
    contextLabelFr:'PNUD Madagascar · Poste actuel',contextLabelEn:'UNDP Madagascar · Current role',
    statusFr:'Mission en cours',statusEn:'Ongoing assignment',
    contextTextFr:'Opérationnalisation des systèmes digitaux de suivi-évaluation, coordination de la collecte SurveyCTO, analyse Power BI, suivi des rapports et complétude des plateformes institutionnelles.',
    contextTextEn:'Operating digital M&E systems, coordinating SurveyCTO data collection, Power BI analytics, periodic reporting and completeness across institutional platforms.',
    features:[
      {id:1,icon:'database',titleFr:'Collecte & qualité',titleEn:'Collection & quality',descriptionFr:'Coordination, contrôle et validation des données SurveyCTO.',descriptionEn:'Coordinating, checking and validating SurveyCTO data.'},
      {id:2,icon:'chart',titleFr:'Visualisation & reporting',titleEn:'Analytics & reporting',descriptionFr:'Analyse Power BI, publication de rapports sur SharePoint et suivi CMS1.',descriptionEn:'Power BI reporting, SharePoint publication and CMS1 monitoring.'},
      {id:3,icon:'flow',titleFr:'Suivi des portefeuilles',titleEn:'Portfolio monitoring',descriptionFr:'Complétude UN INFO et Quantum ; cartographie des interventions et rappels automatisés en cours.',descriptionEn:'UN INFO and Quantum completeness; intervention mapping and automated reminders in progress.'},
    ],
  }),
  { ...projects[6],displayOrder:4,featured:false,
    roleFr:'Responsable de l’application mobile Expo/React Native et du moteur de jeu côté joueur.',
    roleEn:'Responsible for the Expo/React Native player app and game engine.',
    contextTextFr:'Projet collectif de Master 2. Mon périmètre couvre navigation entre scènes, choix du joueur, progression et sauvegarde. Fonctionnalités livrées à confirmer.',
    contextTextEn:'Master’s team project. My scope covers scene navigation, player choices, progress and saving. Delivered features to be confirmed.',
    statusFr:'Projet académique',statusEn:'Academic project'},
  { ...projects[2],displayOrder:5,featured:false,
    roleFr:'Participation au frontend React de l’application collaborative ; contributions détaillées à confirmer.',
    roleEn:'React frontend contribution to a team application; specific contributions to be confirmed.',
    contextTextFr:'Application d’équipe pour suivre films et séries, notes, avis, bibliothèque et statistiques personnelles.',
    contextTextEn:'Collaborative application for tracking films and series, reviews, personal libraries and statistics.'},
  { ...projects[8],displayOrder:6,featured:false,badgeFr:'Utilisé chez SEMBA',badgeEn:'Used at SEMBA',
    roleFr:'Développement backend et interfaces, workflows de maintenance et authentification.',
    roleEn:'Backend and frontend development, maintenance workflows and authentication.',
    statusFr:'Utilisé chez SEMBA',statusEn:'Used at SEMBA',
    contextTextFr:'GMAO réalisée durant mon stage chez SEMBA pour gérer les demandes et interventions de maintenance.',
    contextTextEn:'Maintenance management system developed during my SEMBA internship to track requests and work orders.'},
  { ...projects[1],displayOrder:7,featured:false,
    roleFr:'Frontend UI, design, huit écrans Jetpack Compose et navigation. Logique IA développée en binôme.',
    roleEn:'Frontend design, eight Jetpack Compose screens and navigation. AI logic developed by teammate.',
    demoUrl:'https://youtu.be/XO3cVpuPUKs',
    contextTextFr:'Projet Android en binôme combinant API GPT-4o-mini et classification hors ligne TensorFlow Lite.',
    contextTextEn:'Paired Android project combining GPT-4o-mini APIs and offline TensorFlow Lite classification.'},
  { ...projects[5],displayOrder:8,featured:false,
    roleFr:'Contribution individuelle à confirmer.',roleEn:'Individual contribution to be confirmed.',
    contextTextFr:'Projet académique de génération de datasets structurés avec une architecture microservices.',
    contextTextEn:'Academic structured dataset generator using a microservices architecture.'},
].map((p,index)=>({...p,displayOrder:index}));

const messages: ContactMessage[] = [
  {
    id: 1,
    name: 'Exemple de message',
    email: 'recrutement@exemple.mg',
    message:
      'Bonjour Kanto, ceci est un message de démonstration. Les vrais messages du formulaire de contact apparaîtront ici.',
    read: false,
    createdAt: '2026-11-28T09:30:00.000Z',
  },
];

export function createSeed(): MockDb {
  // Copie profonde : la base de démo peut être modifiée sans toucher à la graine.
  return structuredClone({
    profile,
    experiences,
    projects: portfolioProjects,
    skills,
    education,
    messages,
    nextId: 1000,
  });
}
