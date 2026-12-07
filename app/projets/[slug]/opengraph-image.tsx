import { ImageResponse } from "next/og";
import projectsData from "@/data/projects.json";
import type { Project } from "@/components/project-explorer";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectsData.map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({ params }: Props) {
  const { slug } = await params;
  const project = (projectsData as Project[]).find((item) => item.slug === slug);
  const title = project?.title ?? "Projet";
  const category = project?.category ?? "Portfolio";
  const summary = project?.summary ?? "Découvrez mes projets";

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 70, background: "#101615", color: "#f0f5f2", fontFamily: "Arial" }}>
      <div style={{ display: "flex", color: "#72d6b5", fontSize: 23, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase" }}>{category} · MOHAMED AITEUR</div>
      <div style={{ display: "flex", fontSize: 70, fontWeight: 800, letterSpacing: -4 }}>{title}</div>
      <div style={{ display: "flex", maxWidth: 970, color: "#afbeb6", fontSize: 28, lineHeight: 1.4 }}>{summary}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 13, fontSize: 21 }}>
        <div style={{ display: "flex", width: 44, height: 44, alignItems: "center", justifyContent: "center", borderRadius: 13, background: "#72d6b5", color: "#10211b", fontWeight: 800 }}>MA</div>
        <div style={{ display: "flex" }}>Développement web & contrôle de gestion</div>
      </div>
    </div>,
    size,
  );
}
