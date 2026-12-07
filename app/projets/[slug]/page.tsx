import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Code2, ExternalLink } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import projectsData from "@/data/projects.json";
import type { Project } from "@/components/project-explorer";

const projects = projectsData as Project[];
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} · Mohamed Aiteur`,
      description: project.summary,
      images: [`/images/og/${project.slug}.png`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · Mohamed Aiteur`,
      description: project.summary,
      images: [`/images/og/${project.slug}.png`],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <SiteHeader />
      <main className="page-shell detail-wrap">
        <Link className="breadcrumb" href="/#projets"><ArrowLeft size={15} aria-hidden="true" /> Tous les projets</Link>
        <article>
          <div className="detail-hero">
            <div>
              <span className="eyebrow">{project.category} · {project.label}</span>
              <h1>{project.title}</h1>
              <p>{project.summary}</p>
              <div className="tag-row">{project.stack.map((item) => <span className="stack-tag" key={item}>{item}</span>)}</div>
              <div className="detail-actions">
                {project.demo && <a className="button-primary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden="true" />Ouvrir la démo</a>}
                {project.code && <a className="button-secondary" href={project.code} target="_blank" rel="noreferrer"><Code2 size={16} aria-hidden="true" />Voir le code</a>}
                {!project.demo && !project.code && <span className="project-status">Présentation sans accès public</span>}
              </div>
            </div>
            <div className="detail-image"><Image src={project.image} alt={project.imageAlt} width={1000} height={666} priority /></div>
          </div>
          <div className="detail-body"><span className="eyebrow">Présentation</span><p>{project.details}</p><p><strong>État :</strong> {project.status}</p></div>
        </article>
      </main>
      <footer className="page-shell site-footer"><span>© {new Date().getFullYear()} Mohamed Aiteur</span><Link href="/#contact">Contact</Link></footer>
    </>
  );
}
