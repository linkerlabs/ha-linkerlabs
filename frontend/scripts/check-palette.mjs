#!/usr/bin/env node
/**
 * Fails the build when components use raw Tailwind palette colours or hex values
 * instead of the Home Assistant–bridged tokens (ha-*, ok, warn, fault, info).
 * See AGENTS.md §2.5. Colours are defined in exactly one place: src/index.css.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = new URL("../src", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

// The live terminal is a deliberately console-styled surface; the dev workbench isn't shipped.
const ALLOW = [`features${sep}terminal${sep}`, "dev.tsx", `ui${sep}icons.tsx`];

const RULES = [
  {
    name: "raw Tailwind palette colour",
    re: /\b(?:bg|text|border|from|via|to|ring|shadow|fill|stroke|outline|divide|placeholder)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/g,
  },
  { name: "hard-coded white/black text", re: /\btext-(?:white|black)\b/g },
  { name: "hex colour in class", re: /-\[#[0-9a-fA-F]{3,8}\]/g },
  { name: "sub-12px text", re: /\btext-\[(?:[0-9]|1[01])px\]/g },
];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|css)$/.test(p) ? [p] : [];
  });
}

const problems = [];
for (const file of walk(ROOT)) {
  const rel = relative(ROOT, file);
  if (ALLOW.some((a) => rel.includes(a)) || rel === "index.css") continue;
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const rule of RULES) {
      for (const m of line.matchAll(rule.re)) {
        problems.push(`${rel}:${i + 1}  ${rule.name}: ${m[0]}`);
      }
    }
  });
}

if (problems.length) {
  console.error(`Palette check failed (${problems.length}). Use ha-*/ok/warn/fault/info tokens:\n`);
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("Palette check passed.");
