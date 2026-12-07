# Portfolio de Mohamed Aiteur

Portfolio en français réalisé avec **Next.js**, **Tailwind CSS** et TypeScript. Il présente des projets web, une PWA installable sur Android, des outils Python et une contribution à un TMS décrite de manière générale et sans données internes.

**Site en ligne : [portfolio-mohamed-aiteur.vercel.app](https://portfolio-mohamed-aiteur.vercel.app)**

## Aperçu

![Illustration de présentation du projet GetReady, non issue d’une capture réelle](public/images/getready-journey.jpg)

Les visuels de projets sont des illustrations éditoriales et des mockups de présentation. Ils ne représentent pas des captures réelles des applications.

- CV : [Télécharger le CV](public/CV-Mohamed-Aiteur.pdf)
- Projets : [GetReady](https://getready-app.github.io/getready/), AI Trading Analyst local, TMS de livraison anonymisé, PyGuard Vault, scanner réseau et outil de tri de fichiers.
- Catégories filtrables : Web, Mobile Android, Data / Excel VBA, TMS / Transport et Outils Python.
- Thème clair/sombre, pages projet, métadonnées SEO, sitemap et images Open Graph générées pour chaque page projet.

## Stack

- Next.js 16 · App Router · React · TypeScript
- Tailwind CSS 4
- Vercel Analytics et Speed Insights
- Contenu de la grille stocké dans [`data/projects.json`](data/projects.json)

## Installation locale

Prérequis : Node.js 20.9 ou plus récent.

```bash
npm install
npm run dev
```

Ouvre ensuite http://127.0.0.1:3000.

## Ajouter ou modifier un projet

Ajoute un objet dans `data/projects.json` en renseignant son nom, sa catégorie, son résumé, ses technologies, son illustration, son état et ses liens. Si la catégorie Data / Excel VBA n’a pas encore de réalisation renseignée, le filtre présente un état vide plutôt qu’un exemple inventé.

Les illustrations se trouvent dans `public/images/`. Privilégie des images optimisées en WebP ou SVG et renseigne un texte alternatif descriptif.

## Build et déploiement

```bash
npm run build
```

Next.js génère un site statique dans `out/`, prêt à être déployé. Le projet est relié à Vercel : les branches reçoivent une prévisualisation et `main` publie le site.

Le contenu est statique : aucune variable d’environnement n’est nécessaire. Les composants Analytics et Speed Insights n’envoient leurs mesures qu’après déploiement sur Vercel.

## Confidentialité du projet TMS

La carte TMS reste volontairement générale. Elle ne contient pas de code, de données de livraison, de capture d’écran ni d’information client ou opérationnelle interne.

## Auteur

Mohamed Aiteur · [GitHub](https://github.com/getready-app) · [LinkedIn](https://www.linkedin.com/in/mohamedaiteur/)
