import { ImageResponse } from "next/og";

export const alt = "Mohamed Aiteur — Développeur web et contrôleur de gestion";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f6f7f5", color: "#16211e", fontFamily: "Arial" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, color: "#147c65", fontSize: 24, fontWeight: 700 }}><div style={{ display: "flex", width: 58, height: 58, alignItems: "center", justifyContent: "center", borderRadius: 18, background: "#16211e", color: "#f6f7f5" }}>MA</div>PORTFOLIO · ÎLE-DE-FRANCE</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}><div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -5 }}>Mohamed Aiteur</div><div style={{ color: "#147c65", fontSize: 38, fontWeight: 650 }}>Développeur web & contrôleur de gestion</div></div>
      <div style={{ display: "flex", color: "#52615b", fontSize: 24 }}>Développement · Gestion · Transport</div>
    </div>,
    size,
  );
}
