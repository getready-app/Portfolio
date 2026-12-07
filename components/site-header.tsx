import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="page-shell header-inner">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">MA</span>
          <span>Mohamed Aiteur</span>
        </Link>
        <nav className="site-nav" aria-label="Navigation principale">
          <Link href="/#projets">Projets</Link>
          <Link href="/#competences">Compétences</Link>
          <Link href="/#parcours">Parcours</Link>
          <Link href="/#contact">Contact</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
