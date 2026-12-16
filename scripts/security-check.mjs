// scripts/security-check.mjs
// Zero-dependency static supply-chain & integrity check.
// Runs before install/test/build in CI and pre-commit to catch space-padded payloads,
// Trojan-Source Unicode, tampered config files, and suspicious package scripts.

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  ".turbo",
  "coverage",
  "dist",
  "out",
  "graphify-out",
]);

const TEXT_EXTENSIONS = new Set([
  ".js",
  ".mjs",
  ".cjs",
  ".ts",
  ".tsx",
  ".jsx",
  ".json",
  ".yml",
  ".yaml",
  ".md",
  ".mdx",
  ".css",
  ".html",
]);

const CONFIG_FILES = new Set([
  "postcss.config.mjs",
  "postcss.config.js",
  "postcss.config.cjs",
  "next.config.ts",
  "next.config.mjs",
  "next.config.js",
  "eslint.config.mjs",
  "eslint.config.js",
  "vitest.config.ts",
  "vitest.config.mts",
]);

const FORBIDDEN_ROOT_FILES = new Set(["init", "config.bat", ".npm-ws.json", ".npm-ws-runner.js"]);

// Bidirectional & zero-width stealth characters
const STEALTH_UNICODE_RE = /[\u200B-\u200D\u202A-\u202E\u2066-\u2069\uFEFF]/;
// Long runs of horizontal whitespace followed by non-whitespace code (off-screen hiding)
const SPACE_PADDED_CODE_RE = /(?: {40,}|\t{10,})\S/;
// Dangerous APIs that have no business inside build/lint/CSS config files
const CONFIG_DANGER_RE =
  /\b(?:createRequire|child_process|spawnSync|execSync)\b|\bnew\s+Function\s*\(|(?<![-\w])eval\s*\(|require\s*\(\s*['"](?:child_process|fs|http|https|net)['"]\s*\)/;

const findings = [];

function walk(dir, relPrefix = "") {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const rel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(full, rel);
      continue;
    }

    if (!entry.isFile()) continue;

    if (!relPrefix && FORBIDDEN_ROOT_FILES.has(entry.name)) {
      findings.push(`Forbidden root artifact present: ${rel}`);
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (!TEXT_EXTENSIONS.has(ext) && entry.name !== ".gitignore" && !rel.startsWith(".husky/")) {
      continue;
    }

    // Skip self-check on regex definitions inside this file
    if (rel === "scripts/security-check.mjs") continue;

    const content = fs.readFileSync(full, "utf8");
    const lines = content.split(/\r?\n/);

    if (STEALTH_UNICODE_RE.test(content)) {
      findings.push(`Hidden/bidirectional Unicode character detected in ${rel}`);
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (SPACE_PADDED_CODE_RE.test(line)) {
        findings.push(`Space/tab-padded off-screen payload detected at ${rel}:${i + 1}`);
        break;
      }
      if (
        (ext === ".js" || ext === ".mjs" || ext === ".cjs" || CONFIG_FILES.has(rel)) &&
        line.length > 1500
      ) {
        findings.push(`Suspiciously long single line (${line.length} chars) at ${rel}:${i + 1}`);
        break;
      }
    }

    if (CONFIG_FILES.has(rel) && CONFIG_DANGER_RE.test(content)) {
      findings.push(`Forbidden dynamic/process execution primitive in config file ${rel}`);
    }
  }
}

function checkPackageJson() {
  const pkgPath = path.join(ROOT, "package.json");
  if (!fs.existsSync(pkgPath)) return;
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const scripts = pkg.scripts ?? {};

  const badHooks = ["preinstall", "install", "postinstall", "preuninstall", "postuninstall"];
  for (const hook of badHooks) {
    if (Object.prototype.hasOwnProperty.call(scripts, hook)) {
      findings.push(`Unexpected lifecycle script "${hook}" in package.json: ${scripts[hook]}`);
    }
  }

  const dangerousScriptRe =
    /\b(?:node\s+init|curl|wget|powershell|cmd\s+\/c|eval)\b|\|\s*(?:sh|bash)\b/i;
  for (const [name, cmd] of Object.entries(scripts)) {
    if (typeof cmd === "string" && dangerousScriptRe.test(cmd)) {
      findings.push(`Suspicious command in package.json scripts.${name}: ${cmd}`);
    }
  }
}

function checkGitignore() {
  const giPath = path.join(ROOT, ".gitignore");
  if (!fs.existsSync(giPath)) return;
  const content = fs.readFileSync(giPath, "utf8");
  if (/(?:^|\n)\s*(?:config\.bat|\.npm-ws[^\s]*)\s*(?:\r?\n|$)/i.test(content)) {
    findings.push("Suspicious malware artifact pattern found in .gitignore");
  }
}

walk(ROOT);
checkPackageJson();
checkGitignore();

if (findings.length > 0) {
  console.error("Security integrity check failed:");
  for (const item of findings) {
    console.error(`  - ${item}`);
  }
  process.exit(1);
}

console.log("Security integrity check passed (0 issues).");
