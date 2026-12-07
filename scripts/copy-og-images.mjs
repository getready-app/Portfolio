import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import projects from "../data/projects.json" with { type: "json" };

const root = path.resolve("out");
const target = path.join(root, "images", "og");
await mkdir(target, { recursive: true });
await copyFile(path.join(root, "opengraph-image"), path.join(target, "home.png"));

for (const { slug } of projects) {
  await copyFile(
    path.join(root, "projets", slug, "opengraph-image"),
    path.join(target, `${slug}.png`),
  );
}
