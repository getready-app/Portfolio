import { cp, mkdir, rm } from "node:fs/promises";

const outputDirectory = "dist";
const siteEntries = ["index.html", "app.js", "src", "public"];

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

await Promise.all(
  siteEntries.map((entry) =>
    cp(entry, `${outputDirectory}/${entry}`, { recursive: true }),
  ),
);

console.log("Static portfolio built in dist/.");
