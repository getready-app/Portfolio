"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";

export type Project = {
  slug: string;
  title: string;
  category: string;
  label: string;
  summary: string;
  stack: string[];
  status: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  demo: string | null;
  code: string | null;
  details: string;
};

const categories = ["Tous", "Web", "Mobile Android", "Data/Excel VBA", "TMS / Transport", "Outils Python"];

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("Tous");
  const counts = useMemo(() => {
    const result = new Map<string, number>();
    projects.forEach((project) => result.set(project.category, (result.get(project.category) ?? 0) + 1));
    return result;
  }, [projects]);
  const visible = active === "Tous" ? projects : projects.filter((project) => project.category === active);

  return (
    <>
      <div className="filter-row" role="group" aria-label="Filtrer les projets par catégorie">
        {categories.map((category) => {
          const count = category === "Tous" ? projects.length : counts.get(category) ?? 0;
          return (
            <button key={category} className="filter-button" type="button" aria-pressed={active === category} onClick={() => setActive(category)}>
              {category}<span className="filter-count" aria-label={`${count} projet${count > 1 ? "s" : ""}`}>{count}</span>
            </button>
          );
        })}
      </div>
      <div className="project-grid" aria-live="polite">
        {visible.length ? visible.map((project) => (
          <article className="project-card" key={project.slug}>
            <Link className="project-visual" href={`/projets/${project.slug}/`}>
              <Image src={project.image} alt={project.imageAlt} width={1000} height={666} sizes="(max-width: 520px) 100vw, (max-width: 760px) 50vw, 540px" />
              <span className="visual-label">{project.label}</span>
            </Link>
            <div className="project-content">
              <div className="project-heading">
                <h3><Link href={`/projets/${project.slug}/`} className="project-detail-link">{project.title}</Link></h3>
                <span className="project-status"><i className="status-dot" aria-hidden="true" />{project.status}</span>
              </div>
              <p className="project-summary">{project.summary}</p>
              <div className="tag-row" aria-label="Technologies">
                {project.stack.map((item) => <span className="stack-tag" key={item}>{item}</span>)}
              </div>
              <div className="project-footer">
                <div className="project-links">
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={15} aria-hidden="true" />Démo</a>}
                  {project.code && <a href={project.code} target="_blank" rel="noreferrer"><Code2 size={15} aria-hidden="true" />Code</a>}
                  {!project.demo && !project.code && <span className="project-detail-link">Présentation générale</span>}
                </div>
                <Link className="project-detail-link" href={`/projets/${project.slug}/`}>Détails <ArrowDownRight size={14} aria-hidden="true" /></Link>
              </div>
            </div>
          </article>
        )) : (
          <div className="empty-state">
            <h3>De nouveaux projets bientôt</h3>
            <p>Cette catégorie est prête. Une réalisation Excel ou VBA détaillée viendra compléter cette sélection.</p>
            <Link className="text-link" href="#contact">Proposer un échange <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        )}
      </div>
    </>
  );
}
