import { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../../context/ThemeContext';
import { useLang } from '../../../hooks/useLang';
import { useProjects, useProject, useSkills } from '../../../hooks/usePublic';
import type { ProjectSummary } from '../../../types';
import './V16.css';
const priority = ['asset-management', 'fivoarana', 'gestion-actifs-pnud', 'suivi-evaluation-pnud',
    'vous-etes-le-heros', 'cinetrack', 'gmao-semba', 'pizzai', 'generateur-de-datasets'];
const tones = ['rose', 'lavender', 'peach', 'sage', 'cream'];
const prioritySort = (a: ProjectSummary, b: ProjectSummary) => priority.indexOf(a.slug) - priority.indexOf(b.slug);
const words = {
    fr: { about: 'À propos', projects: 'Projets', skills: 'Atelier', experience: 'Parcours', contact: 'Contact',
        hello: 'PORTFOLIO PERSONNEL · MADAGASCAR', role: 'Développeuse Full Stack · Digitalisation & Data',
        intro: 'Je conçois des applications, automatise des processus et transforme les données en solutions utiles. J’aime allier technologie, créativité et impact humain.',
        discover: 'Explorer mes projets', write: 'Me contacter', behind: '01 / DERRIÈRE L’ÉCRAN',
        aboutTitle: 'Un esprit curieux, un cœur créatif.', aboutText: 'Développeuse Full Stack et assistante technique de digitalisation et de suivi-évaluation au PNUD Madagascar, je relie développement logiciel, automatisation et données pour créer des outils qui répondent à des besoins concrets.',
        beyond: 'UN PEU DE MOI, AU-DELÀ DU CODE', universe: 'Mon petit univers.', code: 'Le code', creativity: 'La créativité', cats: 'Les chats',
        selected: '02 / SELECTED WORK', projectTitle: 'Des idées qui prennent vie.', all: 'Voir les 9 projets', next: 'Suivant', previous: 'Précédent',
        tools: '03 / MON ATELIER', toolsTitle: 'Mes outils.', career: '04 / MON PARCOURS', careerTitle: 'Quelques étapes.',
        current: 'Aujourd’hui', currentRole: 'Assistante technique digitalisation & suivi-évaluation',
        graduate: 'Master 2 MBDS', workplace: 'PNUD Madagascar', contactTitle: 'Créons quelque chose de beau.',
        contactText: 'Une idée, un projet ou simplement envie de discuter ? Ma boîte mail est ouverte.', email: 'Écrivez-moi',
        more: 'Découvrir le projet', back: 'Tous les projets', context: 'Le contexte', roleLabel: 'Mon rôle', features: 'Fonctionnalités', challenges: 'Défis techniques', tech: 'Technologies', results: 'Architecture et réalisations',
        concept: 'VISUEL CONCEPTUEL · CAPTURES À VENIR', allTitle: 'Toutes mes créations.', filterAll: 'Tous', filterPro: 'Professionnels', filterAcademic: 'Académiques',
        empty: 'Aucun projet dans cette catégorie.', rights: 'Les captures des projets professionnels seront ajoutées uniquement avec les autorisations nécessaires.',
        signature: 'A little code, a little creativity, a lot of heart.', hide: 'Masquer Mochi', show: 'Afficher Mochi',
    },
    en: { about: 'About', projects: 'Projects', skills: 'Toolkit', experience: 'Journey', contact: 'Contact',
        hello: 'PERSONAL PORTFOLIO · MADAGASCAR', role: 'Full Stack Developer · Digital Transformation & Data',
        intro: 'I build applications, automate processes and turn data into useful solutions. I love combining technology, creativity and human impact.',
        discover: 'Explore my projects', write: 'Get in touch', behind: '01 / BEHIND THE SCREEN',
        aboutTitle: 'Curious mind, creative heart.', aboutText: 'I am a full stack developer and technical assistant for digital transformation and monitoring & evaluation at UNDP Madagascar. I bring software engineering, automation and data together to build useful tools.',
        beyond: 'A BIT ABOUT ME, BEYOND CODE', universe: 'My little universe.', code: 'Coding', creativity: 'Creativity', cats: 'Cats',
        selected: '02 / SELECTED WORK', projectTitle: 'Ideas brought to life.', all: 'View all 9 projects', next: 'Next', previous: 'Previous',
        tools: '03 / MY TOOLKIT', toolsTitle: 'My tools.', career: '04 / MY JOURNEY', careerTitle: 'A few milestones.',
        current: 'Now', currentRole: 'Digital transformation & M&E technical assistant', graduate: 'MBDS master’s degree', workplace: 'UNDP Madagascar', contactTitle: 'Let’s make something beautiful.',
        contactText: 'Have an idea, a project, or simply want to say hi? My inbox is open.', email: 'Email me',
        more: 'Explore project', back: 'All projects', context: 'Background', roleLabel: 'My role', features: 'Features', challenges: 'Technical challenges', tech: 'Technologies', results: 'Architecture and results',
        concept: 'CONCEPTUAL VISUAL · SCREENSHOTS COMING SOON', allTitle: 'All my creations.', filterAll: 'All', filterPro: 'Professional', filterAcademic: 'Academic',
        empty: 'No projects in this category.', rights: 'Professional project screenshots will be included only with the required permissions.',
        signature: 'A little code, a little creativity, a lot of heart.', hide: 'Hide Mochi', show: 'Show Mochi',
    }
};
function useCopy() { const lang = useLang(); return words[lang]; }
function PawShape({ size = 30 }: {
    size?: number;
}) {
    return <svg width={size} height={size} viewBox="0 0 40 40" fill="currentColor" aria-hidden="true"><ellipse cx="8" cy="15" rx="4.5" ry="6" transform="rotate(-28 8 15)"/><ellipse cx="16" cy="8" rx="4.5" ry="6"/><ellipse cx="25" cy="8" rx="4.5" ry="6"/><ellipse cx="33" cy="15" rx="4.5" ry="6" transform="rotate(28 33 15)"/><path d="M20 17 C14 17 13 23 8 27 C1 35 11 39 20 34 C29 39 39 35 32 27 C27 23 26 17 20 17Z"/></svg>;
}
function PawCursor() {
    const cursor = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = cursor.current;
        if (!el)
            return;
        const fine = window.matchMedia('(pointer:fine)');
        const reduced = window.matchMedia('(prefers-reduced-motion:reduce)');
        const move = (e: PointerEvent) => { if (!fine.matches || reduced.matches || e.pointerType !== 'mouse') {
            el.classList.remove('active');
            return;
        } el.classList.add('active'); el.style.left = e.clientX + 'px'; el.style.top = e.clientY + 'px'; el.classList.toggle('hover', !!(e.target instanceof Element && e.target.closest('button,a,[role="button"]'))); };
        const down = (e: PointerEvent) => { if (!fine.matches || reduced.matches || e.pointerType !== 'mouse' || e.button !== 0)
            return; el.classList.add('pressed'); const paw = document.createElement('span'); paw.className = 'v16-print'; paw.textContent = '🐾'; paw.style.left = e.clientX + 'px'; paw.style.top = e.clientY + 'px'; document.body.append(paw); window.setTimeout(() => paw.remove(), 750); };
        const up = () => el.classList.remove('pressed');
        const leave = () => el.classList.remove('active');
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerdown', down);
        window.addEventListener('pointerup', up);
        window.addEventListener('blur', leave);
        return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up); window.removeEventListener('blur', leave); };
    }, []);
    return <div ref={cursor} className="v16-paw-cursor" aria-hidden="true"><PawShape size={32}/></div>;
}
function Mochi({ small = false }: {
    small?: boolean;
}) {
    return <svg className={`v16-mochi-svg${small ? ' mini' : ''}`} viewBox="0 0 260 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mochi, chat noir dessiné avec de grands yeux jaunes et un collier rouge">
  <ellipse cx="130" cy="311" rx="62" ry="8" fill="#8b6176" opacity=".12"/>
  <path className="mochi-tail" d="M104 242 C60 286 15 249 33 218 C42 203 51 209 46 227 C42 248 69 252 100 224" fill="#203036"/>
  <g className="mochi-feet"><path d="M105 238 Q85 275 93 304 Q98 309 112 303 L130 249" fill="#203036"/><path d="M150 239 Q173 275 163 304 Q157 309 144 302 L128 248" fill="#203036"/></g>
  <path d="M112 148 Q83 172 87 217 Q89 257 129 261 Q171 256 174 217 Q177 173 148 148Z" fill="#203036"/><ellipse cx="130" cy="217" rx="27" ry="34" fill="#35464b"/>
  <g className="mochi-arms" fill="#203036" stroke="#17262c" strokeWidth="2"><path d="M105 169 Q70 190 93 215 Q104 219 115 203 L127 191 Q125 178 111 182 L101 195"/><path d="M153 169 Q187 190 165 215 Q153 219 145 203 L134 191 Q136 178 150 182 L159 195"/></g>
  <g className="mochi-head"><path d="M72 96 Q55 65 69 20 Q76 5 87 22 L112 66 Q130 61 148 66 L174 22 Q185 5 192 20 Q206 65 188 96 Q205 128 177 148 Q130 172 83 148 Q55 128 72 96Z" fill="#203036"/><path d="M75 34 Q80 20 88 36 L105 70 L77 84 Q69 57 75 34 M185 34 Q180 20 172 36 L155 70 L183 84 Q191 57 185 34" fill="#a76067"/><g className="mochi-eyes"><ellipse cx="101" cy="111" rx="19" ry="22" fill="#f6d76b"/><ellipse cx="159" cy="111" rx="19" ry="22" fill="#f6d76b"/><ellipse cx="102" cy="111" rx="13" ry="18" fill="#172429"/><ellipse cx="158" cy="111" rx="13" ry="18" fill="#172429"/></g><path d="M126 133 Q130 130 134 133 L130 136Z" fill="#536168"/><g stroke="#203036" strokeLinecap="round" strokeWidth="1.5"><path d="M77 113 L53 105 M77 123 L49 124 M81 133 L58 144 M183 113 L207 105 M183 123 L211 124 M179 133 L202 144"/></g></g>
  <path d="M109 154 Q130 165 151 154 L151 164 Q130 175 109 164Z" fill="#a73528"/><circle cx="130" cy="177" r="13" fill="#e9b82d"/><path d="M122 179 Q130 184 138 179" stroke="#ad801e" strokeWidth="2" fill="none"/><circle cx="130" cy="183" r="2" fill="#ad801e"/>
 </svg>;
}
function Companion() {
    const t = useCopy();
    const [shown, setShown] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [saying, setSaying] = useState(false);
    useEffect(() => { const check = () => setShown(window.scrollY > Math.max(460, window.innerHeight * .6)); check(); window.addEventListener('scroll', check, { passive: true }); return () => window.removeEventListener('scroll', check); }, []);
    return <>{shown && <div className="v16-companion-wrap"><button type="button" className="v16-companion-toggle" onClick={() => setHidden(v => !v)}>{hidden ? t.show : t.hide}</button>{!hidden && <button className="v16-companion" type="button" aria-label="Jouer avec Mochi" onClick={() => { setSaying(true); window.setTimeout(() => setSaying(false), 1800); }}><Mochi small/>{saying && <span className="v16-bubble">Miaou ! ♡</span>}</button>}</div>}</>;
}
function Header() {
    const { i18n } = useTranslation();
    const t = useCopy();
    const { theme, toggleTheme } = useTheme();
    const [open, setOpen] = useState(false);
    return <header className="v16-header"><nav className="v16-nav" aria-label="Navigation principale"><Link className="v16-brand" to="/">kanto<span>♡</span></Link><button className="v16-menu" aria-label="Ouvrir le menu" aria-expanded={open} onClick={() => setOpen(v => !v)}>☰</button><div className={`v16-navlinks${open ? ' expanded' : ''}`}><Link onClick={() => setOpen(false)} to="/#apropos">{t.about}</Link><Link onClick={() => setOpen(false)} to="/#projets">{t.projects}</Link><Link onClick={() => setOpen(false)} to="/#competences">{t.skills}</Link><Link onClick={() => setOpen(false)} to="/#parcours">{t.experience}</Link><Link onClick={() => setOpen(false)} to="/#contact">{t.contact}</Link></div><div className="v16-navtools"><button aria-label="Changer de langue" onClick={() => void i18n.changeLanguage(i18n.language.startsWith('fr') ? 'en' : 'fr')}>{i18n.language.startsWith('fr') ? 'EN' : 'FR'}</button><button aria-label="Changer de thème" onClick={() => toggleTheme()}>{theme === 'dark' ? '☀' : '☾'}</button></div></nav></header>;
}
function Footer() { const t = useCopy(); return <footer className="v16-footer" id="contact"><div className="v16-container"><p className="v16-eyebrow">05 / SAY HELLO ♡</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p><a className="v16-main-button" href="mailto:kantoandrianaivosoa28@gmail.com">{t.email} ↗</a><div className="v16-footer-bottom"><span>© {new Date().getFullYear()} Kanto Andrianaivosoa</span><span>{t.signature} ♡</span><a href="https://github.com/kanto28" target="_blank" rel="noreferrer">GitHub ↗</a></div></div></footer>; }
export function V16Layout() {
    const location = useLocation();
    useEffect(() => { if (location.hash) {
        const id = window.setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 80);
        return () => clearTimeout(id);
    } window.scrollTo({ top: 0, behavior: 'instant' }); }, [location.pathname, location.hash]);
    return <div className="v16-shell"><PawCursor /><Header /><main id="contenu"><Outlet /></main><Footer /><Companion /></div>;
}
function ProjectVisual({ project, index = 0 }: {
    project: ProjectSummary;
    index?: number;
}) { return <div className={`v16-project-visual tone-${tones[index % tones.length]}`} aria-label="Illustration conceptuelle du projet"><div className="v16-preview-window"><div className="v16-preview-top"><span /><span /><span /><small>{project.title}</small></div><div className="v16-preview-body"><div className="v16-preview-sidebar"><i /><i /><i /><i /></div><div className="v16-preview-content"><strong>{project.title}</strong><div className="v16-preview-metrics"><i /><i /><i /></div><div className="v16-preview-graph">{[33, 55, 42, 73, 52, 88, 68].map((v, i) => <i key={i} style={{ height: v + '%' }}/>)}</div></div></div></div><span className="v16-concept-label">CONCEPT · {project.categories[0]}</span></div>; }
function ProjectTile({ project, index = 0, large = false }: {
    project: ProjectSummary;
    index?: number;
    large?: boolean;
}) { const t = useCopy(); return <article className={`v16-project-tile${large ? ' large' : ''}`}><Link to={`/projets/${project.slug}`} className="v16-project-visual-link" aria-label={`${t.more} : ${project.title}`}><ProjectVisual project={project} index={index}/></Link><div className="v16-project-info"><div className="v16-project-eyebrow"><span>{String(index + 1).padStart(2, '0')} / {project.badge || 'PROJET'}</span></div><h3><Link to={`/projets/${project.slug}`}>{project.title}</Link></h3><p>{project.shortDescription || project.tagline}</p><div className="v16-tag-row">{project.stack.slice(0, 4).map(s => <span key={s}>{s}</span>)}</div><Link className="v16-text-link" to={`/projets/${project.slug}`}>{t.more} ↗</Link></div></article>; }
function Hero() { const t = useCopy(); return <section className="v16-hero v16-container" id="accueil"><div className="v16-hero-copy"><p className="v16-eyebrow">✧ {t.hello}</p><h1><span>Kanto</span><em>Andrianaivosoa.</em></h1><p className="v16-hero-role">{t.role}</p><p className="v16-hero-intro">{t.intro}</p><div className="v16-actions"><Link to="/#projets" className="v16-main-button">{t.discover} <span>↗</span></Link><Link to="/#contact" className="v16-outline-button">{t.write}</Link></div><div className="v16-hero-signature">A little code, a little creativity, a lot of heart. ♡</div></div><div className="v16-hero-art"><span className="v16-hero-halo"/><span className="v16-hero-spark one">✧</span><span className="v16-hero-spark two">✳</span><Mochi /><span className="v16-cat-note">mon petit compagnon de code ♡</span></div><span className="v16-scroll-note">SCROLL TO EXPLORE ↓</span></section>; }
function About() { const t = useCopy(); return <><section id="apropos" className="v16-container v16-about v16-section"><div><p className="v16-eyebrow">{t.behind}</p><h2>{t.aboutTitle}</h2></div><div className="v16-about-copy"><p>{t.aboutText}</p><span className="v16-scribble">making meaningful things ♡</span></div></section><section className="v16-container v16-universe"><div><p className="v16-eyebrow">{t.beyond}</p><h2>{t.universe}</h2></div><div className="v16-universe-chips"><span>⌘ &nbsp;{t.code}</span><span>✧ &nbsp;{t.creativity}</span><span>♡ &nbsp;{t.cats}</span></div></section></>; }
function Featured() {
    const t = useCopy();
    const { data: projects } = useProjects();
    const items = (projects ?? []).filter(p => priority.slice(0, 4).includes(p.slug)).sort(prioritySort);
    const listRef = useRef<HTMLDivElement>(null);
    const [slide, setSlide] = useState(0);
    const go = (dir: number) => { const el = listRef.current; if (!el)
        return; const card = el.querySelector<HTMLElement>('.v16-project-tile'); if (!card)
        return; el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 26), behavior: 'smooth' }); };
    return <section id="projets" className="v16-section v16-project-section"><div className="v16-container"><div className="v16-project-heading"><div><p className="v16-eyebrow">{t.selected}</p><h2>{t.projectTitle}</h2></div><div className="v16-gallery-controls"><span>{String(slide + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span><button aria-label={t.previous} disabled={slide === 0} onClick={() => go(-1)}>←</button><button aria-label={t.next} disabled={slide >= items.length - 1} onClick={() => go(1)}>→</button></div></div></div><div className="v16-project-scroll" ref={listRef} onScroll={() => { const el = listRef.current; const card = el?.querySelector<HTMLElement>('.v16-project-tile'); if (el && card)
        setSlide(Math.min(items.length - 1, Math.round(el.scrollLeft / (card.clientWidth + 26)))); }}>{items.map((p, i) => <ProjectTile key={p.id} project={p} index={i} large/>)}</div><div className="v16-container v16-project-bottom"><Link to="/projets" className="v16-outline-button">{t.all} ↗</Link></div></section>;
}
const categoryNames: Record<string, string> = { FRONTEND: 'Frontend', BACKEND: 'Backend', MOBILE: 'Mobile', DATA_BI: 'Data & BI', POWER_PLATFORM: 'Digitalisation', TOOLS_DESIGN: 'Outils & design' };
function Skills() { const t = useCopy(); const { data: skills } = useSkills(); return <section id="competences" className="v16-container v16-skills v16-section"><div><p className="v16-eyebrow">{t.tools}</p><h2>{t.toolsTitle}</h2></div><div className="v16-tool-grid">{(skills ?? []).map(s => <div className="v16-tool" key={s.category}><h3>{categoryNames[s.category]}</h3><div>{s.skills.slice(0, 6).map(v => <span key={v.id}>{v.name}</span>)}</div></div>)}</div></section>; }
function Timeline() {
    const t = useCopy();
    const lang = useLang();
    const events = lang === 'fr' ? [
        ['Aujourd’hui', 'Assistante technique de digitalisation et suivi-évaluation', 'PNUD Madagascar'], ['Depuis juin 2026', 'Développeuse Full Stack', 'Fivoarana'], ['2025–2026', 'Master 2 MBDS', 'IT University × Université Côte d’Azur'], ['Février 2026', 'Développeuse Power Platform (stage)', 'PNUD Madagascar'], ['2024', 'Développeuse Full Stack (stage)', 'SEMBA Madagascar']
    ] : [['Now', 'Digital transformation & M&E technical assistant', 'UNDP Madagascar'], ['Since June 2026', 'Full Stack Developer', 'Fivoarana'], ['2025–2026', 'MBDS Master’s degree', 'IT University × Université Côte d’Azur'], ['February 2026', 'Power Platform Developer (internship)', 'UNDP Madagascar'], ['2024', 'Full Stack Developer (internship)', 'SEMBA Madagascar']];
    return <section className="v16-career v16-section" id="parcours"><div className="v16-container"><p className="v16-eyebrow">{t.career}</p><h2>{t.careerTitle}</h2><ol className="v16-timeline">{events.map((e, i) => <li key={i}><div className="v16-line-dot"/><small>{e[0]}</small><strong>{e[1]}</strong><span>{e[2]}</span></li>)}</ol></div></section>;
}
export function V16Home() { const { i18n } = useTranslation(); useEffect(() => { document.title = `Kanto Andrianaivosoa · ${i18n.language.startsWith('fr') ? 'Portfolio' : 'Portfolio'}`; }, [i18n.language]); return <><Hero /><About /><Featured /><Skills /><Timeline /></>; }
export function V16Projects() {
    const t = useCopy();
    useEffect(() => { document.title = 'Projets · Kanto Andrianaivosoa'; }, []);
    const [filter, setFilter] = useState('all');
    const { data: projects, isPending, isError } = useProjects();
    const items = [...(projects ?? [])].sort(prioritySort).filter(p => filter === 'all' || (filter === 'pro' ? ['fivoarana', 'gestion-actifs-pnud', 'suivi-evaluation-pnud', 'gmao-semba'].includes(p.slug) : !['fivoarana', 'gestion-actifs-pnud', 'suivi-evaluation-pnud', 'gmao-semba'].includes(p.slug)));
    return <section className="v16-container v16-page"><Link to="/" className="v16-back">← Accueil</Link><p className="v16-eyebrow">THE PROJECT ARCHIVE / {projects?.length ?? 9} PROJECTS</p><h1>{t.allTitle}</h1><div role="group" className="v16-filter-bar" aria-label="Filtrer les projets"><button className={filter === 'all' ? 'selected' : ''} onClick={() => setFilter('all')}>{t.filterAll}</button><button className={filter === 'pro' ? 'selected' : ''} onClick={() => setFilter('pro')}>{t.filterPro}</button><button className={filter === 'academic' ? 'selected' : ''} onClick={() => setFilter('academic')}>{t.filterAcademic}</button></div>{isPending && <p>Chargement…</p>}{isError && <p>Les projets ne sont pas disponibles pour le moment.</p>}{!isPending && !items.length && <p>{t.empty}</p>}<div className="v16-catalog">{items.map((p, i) => <ProjectTile project={p} key={p.id} index={i}/>)}</div><p className="v16-caption">{t.rights}</p></section>;
}
export function V16Detail() { const { slug = '' } = useParams(); useEffect(() => { document.title = 'Étude de cas · Kanto Andrianaivosoa'; }, []); const t = useCopy(); const { data: project, isPending, isError } = useProject(slug); return <section className="v16-container v16-page v16-detail"><Link to="/projets" className="v16-back">← {t.back}</Link>{isPending && <p>Chargement…</p>}{isError && <p>Ce projet est introuvable.</p>}{project && <><p className="v16-eyebrow">CASE STUDY / {project.badge || 'PROJECT'}</p><h1>{project.title}</h1><p className="v16-detail-intro">{project.tagline || project.shortDescription}</p><div className="v16-detail-meta"><span>{project.period}</span><span>{project.status}</span><span>{project.contextLabel}</span></div><ProjectVisual project={project}/><p className="v16-caption">{t.concept}</p><div className="v16-detail-grid"><article><h2>{t.context}</h2><p>{project.contextText || project.shortDescription}</p></article><article><h2>{t.roleLabel}</h2><p>{project.role || 'À confirmer.'}</p></article></div>{project.features.length > 0 && <div className="v16-detail-section"><h2>{t.features}</h2><div className="v16-detail-list">{project.features.map(f => <article key={f.id}><strong>{f.title}</strong><p>{f.description}</p></article>)}</div></div>}{project.architectureSteps.length > 0 && <div className="v16-detail-section"><h2>{t.results}</h2><div className="v16-detail-list">{project.architectureSteps.map((step, i) => <article key={i}><strong>{step.title}</strong><p>{step.subtitle}</p></article>)}</div></div>}{project.challenges.length > 0 && <div className="v16-detail-section"><h2>{t.challenges}</h2><div className="v16-detail-list">{project.challenges.map((c, i) => <article key={i}><strong>{c.title}</strong><p>{c.description}</p></article>)}</div></div>}<div className="v16-detail-section"><h2>{t.tech}</h2><div className="v16-tag-row">{project.stack.map(s => <span key={s}>{s}</span>)}</div></div><div className="v16-detail-links">{project.demoUrl && <a href={project.demoUrl} rel="noopener noreferrer" target="_blank" className="v16-main-button">Voir la démonstration ↗</a>}{project.codeUrl && <a href={project.codeUrl} rel="noopener noreferrer" target="_blank" className="v16-outline-button">GitHub ↗</a>}</div><p className="v16-caption">{t.rights}</p></>}</section>; }
