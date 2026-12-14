import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const vendor = resolve(root, "public/assets/vendor");
const fontsDir = resolve(vendor, "fonts");
const licensesDir = resolve(vendor, "licenses");
const leafletDir = resolve(vendor, "leaflet");

const fonts = [
  {
    name: "anton",
    packageName: "@fontsource/anton",
    stylesheets: ["latin.css", "latin-ext.css"],
  },
  {
    name: "fraunces",
    packageName: "@fontsource-variable/fraunces",
    stylesheets: ["wght-italic.css"],
  },
  {
    name: "marcellus",
    packageName: "@fontsource/marcellus",
    stylesheets: ["latin.css", "latin-ext.css"],
  },
  {
    name: "marcellus-sc",
    packageName: "@fontsource/marcellus-sc",
    stylesheets: ["latin.css", "latin-ext.css"],
  },
  {
    name: "mulish",
    packageName: "@fontsource-variable/mulish",
    stylesheets: ["wght.css"],
  },
];

await Promise.all(
  [fontsDir, licensesDir, leafletDir].map((path) =>
    rm(path, { recursive: true, force: true }),
  ),
);
await Promise.all(
  [fontsDir, licensesDir, leafletDir].map((path) =>
    mkdir(path, { recursive: true }),
  ),
);

const fontImports = [];

for (const font of fonts) {
  const packageDir = resolve(root, "node_modules", ...font.packageName.split("/"));
  const outputDir = resolve(fontsDir, font.name);
  await mkdir(outputDir, { recursive: true });

  for (const stylesheet of font.stylesheets) {
    const sourcePath = resolve(packageDir, stylesheet);
    const css = await readFile(sourcePath, "utf8");
    const assets = [
      ...css.matchAll(/url\(\s*(?:'([^']+)'|"([^"]+)"|([^'")]+))\s*\)/g),
    ].map((match) => (match[1] ?? match[2] ?? match[3]).trim());

    for (const asset of assets) {
      if (!asset.startsWith("./files/")) {
        throw new Error(`Unexpected font asset path in ${sourcePath}: ${asset}`);
      }

      const sourceAsset = resolve(packageDir, asset);
      const outputAsset = resolve(outputDir, asset);
      await mkdir(dirname(outputAsset), { recursive: true });
      await cp(sourceAsset, outputAsset);
    }

    await writeFile(resolve(outputDir, stylesheet), css);
    fontImports.push(`@import "./${font.name}/${stylesheet}";`);
  }

  await cp(
    resolve(packageDir, "LICENSE"),
    resolve(licensesDir, `${font.name}-OFL.txt`),
  );
}

await writeFile(resolve(fontsDir, "fonts.css"), `${fontImports.join("\n")}\n`);

const leafletPackage = resolve(root, "node_modules/leaflet");
await Promise.all([
  cp(
    resolve(leafletPackage, "dist/leaflet.css"),
    resolve(leafletDir, "leaflet.css"),
  ),
  cp(
    resolve(leafletPackage, "dist/leaflet.js"),
    resolve(leafletDir, "leaflet.js"),
  ),
  cp(
    resolve(leafletPackage, "dist/images"),
    resolve(leafletDir, "images"),
    { recursive: true },
  ),
  cp(
    resolve(leafletPackage, "LICENSE"),
    resolve(licensesDir, "leaflet-BSD-2-Clause.txt"),
  ),
]);

console.info("Prepared local font and Leaflet assets.");
