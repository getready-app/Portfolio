import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Database,
  Download, Mail, MapPin, Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ProjectExplorer, type Project } from "@/components/project-explorer";
import projectsData from "@/data/projects.json";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { images: ["/images/og/home.png"] },
  twitter: { images: ["/images/og/home.png"] },
};

const projects = projectsData as Project[];

const skills = [
  {
    icon: Code2,
    title: "Développement web",
    items: ["JavaScript", "HTML", "CSS", "Python", "SQL", "API REST", "Firebase", "Firestore"],
  },
  {
    icon: Database,
    title: "Gestion & automatisation",
    items: ["Contrôle de gestion", "Comptabilité analytique", "Excel", "VBA Excel", "Suivi budgétaire"],
  },
  {
    icon: Sparkles,
    title: "Outils & méthodes",
    items: ["Git", "GitHub", "Postman", "VS Code", "Linux", "Assistants IA", "Travail en équipe"],
  },
];

const experience = [
  {
    date: "Depuis nov. 2026",
    title: "Développeur web en alternance · AB Transport",
    detail: "Participation au développement d’une plateforme métier de transport : interfaces, fonctionnalités de suivi et outils pour les équipes.",
    type: "Expérience",
  },
  {
    date: "2025 — 2026",
    title: "Développeur web freelance · Novyra",
    detail: "Création de sites vitrines, sites e-commerce et applications web, du recueil du besoin à la livraison et à la maintenance.",
    type: "Expérience · activité arrêtée",
  },
  {
    date: "2025",
    title: "Monteur vidéo · NH MEDIA",
    detail: "Montage de contenus pour les réseaux sociaux et adaptation aux formats de diffusion.",
    type: "Expérience",
  },
  {
    date: "2025",
    title: "Agent de piste · WFS",
    detail: "Communication opérationnelle en anglais au casque et coordination en environnement aéroportuaire.",
    type: "Expérience",
  },
  {
    date: "2021 — 2025",
    title: "Agent de trafic · Responsable avion · Europe Handling",
    detail: "Quatre années d’expérience dans les opérations aéroportuaires et la coordination des escales.",
    type: "Expérience",
  },
  {
    date: "2018 — 2021",
    title: "Responsable de magasin · Technicien réparateur · AllRepair",
    detail: "Responsabilités de gestion de magasin et activités de réparation de matériel.",
    type: "Expérience",
  },
  {
    date: "2017",
    title: "Stagiaire en développement web · Magnificia",
    detail: "Maintenance d’un site WordPress, ajustements HTML/CSS et mise à jour des contenus.",
    type: "Expérience",
  },
];

const education = [
  { title: "BTS SIO · option SLAM", detail: "Ynov Campus Val d’Europe · 2026–2028 · en cours" },
  { title: "BTS SIO · option SISR", detail: "Fénelon Sup · 2020–2021 · première année validée" },
  { title: "Bac professionnel · Systèmes numériques", detail: "Diplôme obtenu en 2020 · mention bien" },
];

function SectionHeading({ label, title, copy }: { label: string; title: string; copy?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{label}</span>
      <h2 className="display-title">{title}</h2>
      {copy && <p className="body-copy">{copy}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <SiteHeader />
      <main id="contenu">
        <section className="hero page-shell" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="hero-kicker"><span aria-hidden="true" /> Portfolio · Île-de-France</p>
            <h1 id="hero-title">Mohamed<br /><span>Aiteur.</span></h1>
            <p className="hero-role">Développeur web & contrôleur de gestion</p>
            <p className="hero-copy">Je crée des outils numériques utiles en reliant développement web, organisation opérationnelle et culture de gestion.</p>
            <div className="hero-actions">
              <a className="button-primary" href="#projets">Découvrir mes projets <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="button-secondary" href="/CV-Mohamed-Aiteur.pdf" download><Download size={17} aria-hidden="true" />Télécharger mon CV</a>
              <a className="button-secondary" href="#contact">Me contacter <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="hero-meta" aria-label="Informations">
              <span className="meta-chip"><MapPin size={14} aria-hidden="true" />Serris · Île-de-France</span>
              <span className="meta-chip"><BriefcaseBusiness size={14} aria-hidden="true" />Alternance chez AB Transport</span>
            </div>
          </div>
          <div className="hero-bottom"><span>Développement · Gestion · Transport</span><span>Portfolio personnel · 2026</span></div>
        </section>

        <section className="section page-shell" id="apropos" aria-labelledby="about-title">
          <div className="about-panel">
            <div>
              <span className="eyebrow">À propos</span>
              <h2 id="about-title">Du code qui aide le quotidien à mieux tourner.</h2>
            </div>
            <div>
              <p>Je suis Mohamed, développeur web en alternance et étudiant en BTS SIO, option SLAM. Chez AB Transport, je contribue à une plateforme de gestion du transport et de la livraison.</p>
              <p>Mon parcours comprend aussi le contrôle de gestion, la comptabilité analytique et l’automatisation avec Excel VBA. J’aime transformer un besoin concret en outil clair, fiable et simple à prendre en main.</p>
              <div className="about-facts">
                <div className="fact"><strong>Web & mobile</strong><span>Applications et interfaces</span></div>
                <div className="fact"><strong>Transport</strong><span>Outils métiers et opérations</span></div>
                <div className="fact"><strong>Gestion</strong><span>Analyse et automatisation</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section page-shell" id="projets" aria-labelledby="projects-title">
          <SectionHeading label="Sélection · 01" title="Mes projets" copy="Des projets web, des outils métiers et des expérimentations. Les visuels illustratifs ne sont pas des captures réelles des applications." />
          <h2 id="projects-title" className="sr-only">Mes projets</h2>
          <ProjectExplorer projects={projects} />
        </section>

        <section className="section page-shell" id="competences" aria-labelledby="skills-title">
          <SectionHeading label="Compétences · 02" title="Développement et gestion." copy="Des compétences croisées pour comprendre à la fois les outils et les activités qu’ils soutiennent." />
          <h2 id="skills-title" className="sr-only">Compétences</h2>
          <div className="skills-grid">
            {skills.map(({ icon: Icon, title, items }) => (
              <article className="skill-card" key={title}>
                <span className="skill-icon"><Icon size={20} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <div className="skill-list">{items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
          <p className="learning-note">En cours d’apprentissage : programmation orientée objet, Java, Spring Boot et Docker.</p>
        </section>

        <section className="section page-shell" id="parcours" aria-labelledby="journey-title">
          <SectionHeading label="Parcours · 03" title="Expériences et formation." />
          <h2 id="journey-title" className="sr-only">Parcours</h2>
          <div className="journey">
            {experience.map((item) => (
              <article className="journey-item" key={`${item.date}-${item.title}`}>
                <span className="journey-date">{item.date}</span>
                <div><h3>{item.title}</h3><p>{item.detail}</p><span className="journey-type">{item.type}</span></div>
              </article>
            ))}
          </div>
          <div className="section-heading" style={{ margin: "50px 0 18px" }}><span className="eyebrow">Formation</span></div>
          <div className="education-grid">
            {education.map((item) => <article className="education-card" key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></article>)}
          </div>
        </section>

        <section className="section page-shell" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <div>
              <span className="eyebrow">Contact</span>
              <h2 id="contact-title">Parlons d’un projet.</h2>
              <p>Pour échanger autour du développement web, du transport ou de la gestion, écris-moi ou retrouve mon parcours en ligne.</p>
            </div>
            <div className="contact-actions">
              <a className="button-primary" href="mailto:aiteurmohamedpro@gmail.com"><Mail size={17} aria-hidden="true" />E-mail</a>
              <a className="button-secondary" href="https://www.linkedin.com/in/mohamedaiteur/" target="_blank" rel="noreferrer"><ArrowUpRight size={17} aria-hidden="true" />LinkedIn</a>
              <a className="button-secondary" href="https://github.com/getready-app" target="_blank" rel="noreferrer"><Code2 size={17} aria-hidden="true" />GitHub</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="page-shell site-footer"><span>© {new Date().getFullYear()} Mohamed Aiteur</span><Link href="#contenu">Retour en haut <ArrowRight size={14} aria-hidden="true" /></Link></footer>
    </>
  );
}
