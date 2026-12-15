/**
 * Next.js 16.5 bug on Windows only: `next build` with output "export" writes the router's prefetch files
 * as folders (`multiverse/__next.multiverse/__PAGE__.txt`) because it joins paths with "\" but only
 * turns "/" into ".". The router asks for `multiverse/__next.multiverse.__PAGE__.txt`, so hover-prefetch
 * 404s in a local build. Linux builds (Vercel) are already correct, so this script finds nothing there.
 */
import { readdirSync, statSync, renameSync, rmSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";

const OUT = "out";
let moved = 0;

function filesUnder(dir: string, rel: string[] = []): string[][] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p, [...rel, name]) : [[...rel, name]];
  });
}

function walk(dir: string) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      // Flatten: <dir>/__next.a/b/__PAGE__.txt  →  <dir>/__next.a.b.__PAGE__.txt
      for (const parts of filesUnder(p)) {
        const dest = join(dir, [name, ...parts].join("."));
        mkdirSync(dirname(dest), { recursive: true });
        renameSync(join(p, ...parts), dest);
        moved++;
      }
      rmSync(p, { recursive: true, force: true });
    } else {
      walk(p);
    }
  }
}

walk(OUT);
console.log(moved ? `✓ Fixed ${moved} prefetch files (Windows build)` : "✓ Prefetch files already correct");
