import { spawn } from "node:child_process";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";

const root = process.cwd();
const app = join(root, "src", "app");
const basePath = "/blockchain-club-ohio-state";
const siteUrl = `https://osucryptoclub.github.io${basePath}`;
const temp = await mkdtemp(join(tmpdir(), "blockchain-club-pages-"));
const changedFiles = [];

async function findFiles(directory, names, matches = []) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await findFiles(path, names, matches);
    else if (names.has(entry.name)) matches.push(path);
  }
  return matches;
}

async function patchFile(path, transform) {
  const original = await readFile(path, "utf8");
  const updated = transform(original);
  if (updated === original) throw new Error(`Could not apply GitHub Pages build transform to ${path}`);

  const backup = join(temp, `${changedFiles.length}.bak`);
  await writeFile(backup, original);
  changedFiles.push({ path, backup });
  await writeFile(path, updated);
}

async function runBuild() {
  const next = join(root, "node_modules", "next", "dist", "bin", "next");
  const code = await new Promise((resolveCode, reject) => {
    const child = spawn(process.execPath, [next, "build"], {
      cwd: root,
      env: process.env,
      stdio: "inherit",
    });
    child.on("error", reject);
    child.on("exit", (exitCode) => resolveCode(exitCode ?? 1));
  });
  if (code !== 0) throw new Error(`Next.js static build exited with code ${code}`);
}

try {
  process.env.GITHUB_PAGES = "true";
  process.env.NEXT_PUBLIC_BASE_PATH = basePath;
  process.env.NEXT_PUBLIC_SITE_URL = siteUrl;

  const imageRoutes = await findFiles(app, new Set(["opengraph-image.tsx"]));
  const staticRoutes = [
    ...imageRoutes,
    join(app, "robots.ts"),
    join(app, "sitemap.ts"),
  ];
  for (const path of staticRoutes) {
    await patchFile(path, (source) => `export const dynamic = "force-static";\n${source}`);
  }
  await patchFile(join(root, "src", "lib", "events.ts"), (source) =>
    source
      .replace('import { cacheLife } from "next/cache";\n', "")
      .replace(/^[ \t]*"use cache";\r?\n[ \t]*cacheLife\("hours"\);\r?\n/m, ""),
  );

  await runBuild();
} finally {
  for (const { path, backup } of changedFiles.reverse()) {
    await writeFile(path, await readFile(backup));
  }
  await rm(temp, { recursive: true, force: true });
}
