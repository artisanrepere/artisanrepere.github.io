#!/usr/bin/env node
// Générateur du site statique (aucune dépendance). Usage :
//   node _src/build.mjs            -> construit dans le dossier parent (site/)
//   node _src/build.mjs --publish  -> refuse de construire si la config n'est pas prête (nom, adresse du site, contact)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pages as pagesBase } from "./pages.mjs";
import { pagesA } from "./content_a.mjs";
import { pagesB } from "./content_b.mjs";
import { pagesC } from "./content_c.mjs";
import { pagesD } from "./content_d.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const outArg = process.argv.find((x) => x.startsWith("--out="));
const out = outArg ? path.resolve(outArg.slice(6)) : path.resolve(here, "..");
const cfg = JSON.parse(fs.readFileSync(path.resolve(here, "..", "site.config.json"), "utf8"));
const publish = process.argv.includes("--publish");
if (process.argv.includes("--service")) cfg.servicePage = true; // aperçu du service « Visible dans les IA »
fs.mkdirSync(out, { recursive: true });

// Fusion : les pages de content_c remplacent celles de même adresse (accueil, à propos, artisans-batiment).
const merged = new Map();
for (const p of [...pagesBase, ...pagesA, ...pagesB, ...pagesC, ...pagesD]) merged.set(p.slug, p);
const pages = [...merged.values()].filter((p) => !p.service || cfg.servicePage);

if (publish) {
  const problems = [];
  if (cfg.brandNameIsProvisional) problems.push("Le nom de marque est encore provisoire (brandNameIsProvisional = true) : faites la recherche INPI avant de publier.");
  if (!cfg.inpiChecked) problems.push("La vérification INPI n'est pas confirmée (inpiChecked = false) : faites la recherche INPI (voir nom-disponibilite.md), puis mettez inpiChecked à true.");
  if (cfg.servicePage && cfg.editor.mode !== "entreprise") problems.push("servicePage est actif (service payant) : l'éditeur doit être une entreprise (editor.mode = \"entreprise\", nom et SIRET renseignés).");
  if (!cfg.baseUrl) problems.push("baseUrl est vide (ex. https://mon-org.github.io/mon-depot).");
  if (!cfg.editor.email) problems.push("editor.email est vide (contact pour signaler une erreur).");
  if (cfg.editor.mode === "entreprise" && (!cfg.editor.name || !cfg.editor.siret)) problems.push("Mode entreprise : editor.name et editor.siret sont obligatoires.");
  if (cfg.affiliateSlotsEnabled) problems.push("affiliateSlotsEnabled est actif : n'activez les liens qu'avec un programme validé et une mention sur la page.");
  if (problems.length) { console.error("Publication refusée :\n- " + problems.join("\n- ")); process.exit(1); }
}

const fmtDate = (iso) => new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso + "T00:00:00Z"));
const dateFr = fmtDate(cfg.updated);
const legacyFr = fmtDate(cfg.legacyVerified || cfg.updated); // pages relues le 8 décembre 2026, sauf si la page a sa propre date
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const root = (slug) => (slug === "" ? "./" : "../");

function layout(p) {
  const r = root(p.slug);
  const body = p.body(cfg).replaceAll("{{ROOT}}", r).replaceAll("{{DATE_FR}}", p.date ? fmtDate(p.date) : legacyFr);
  const navItems = [...pages.filter((x) => x.nav)].sort((x, y) => (y.slug === "cas-de-chantier") - (x.slug === "cas-de-chantier")).map((x) => {
    const cur = x.slug === p.slug ? ' aria-current="page"' : "";
    return `<li><a href="${r}${x.slug}/"${cur}>${esc(x.nav)}</a></li>`;
  }).join("");
  const title = p.slug === "" ? `${p.title} | ${cfg.brand}` : `${p.title} | ${cfg.brandShort}`;
  const canonical = cfg.baseUrl ? `<link rel="canonical" href="${cfg.baseUrl.replace(/\/$/, "")}/${p.slug ? p.slug + "/" : ""}">` : "";
  const scripts = (p.scripts || []).map((s) => `<script src="${r}assets/${s}" defer></script>`).join("");
  return `<!doctype html>
<html lang="${cfg.language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.desc)}">
${canonical}
${p.jsonld ? '<script type="application/ld+json">' + p.jsonld(cfg).replaceAll("<", "\\u003c") + "</script>" : ""}
<meta name="robots" content="index, follow">
<link rel="stylesheet" href="${r}assets/style.css">
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="site"><div class="wrap">
<a class="logo" href="${r}">${esc(cfg.brand)}</a>
<nav aria-label="Navigation principale"><ul>${navItems}</ul></nav>
</div></header>
<main id="contenu"><div class="wrap">
${body}
</div></main>
<footer class="site"><div class="wrap">
<p>Site indépendant, sans publicité ni affiliation. Il n'est pas affilié à l'administration et ne remplace pas un conseil juridique, fiscal ou comptable.</p>
<p>Dernière mise à jour du site : ${dateFr}. <a href="${r}a-propos/">À propos et méthode</a> · <a href="${r}mentions-legales/">Mentions légales</a> · Aucun cookie, aucune donnée collectée.</p>
</div></footer>
${scripts}
</body>
</html>
`;
}

// Nettoyage des pages générées précédemment (uniquement celles que ce script produit)
for (const p of pages) {
  const dir = path.join(out, p.slug);
  if (p.slug) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), layout(p));
}

// 404 (liens absolus via basePath)
const bp = cfg.basePath.endsWith("/") ? cfg.basePath : cfg.basePath + "/";
fs.writeFileSync(path.join(out, "404.html"), `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Page introuvable | ${esc(cfg.brandShort)}</title><link rel="stylesheet" href="${bp}assets/style.css"></head><body><main><div class="wrap"><h1>Page introuvable</h1><p>Cette page n'existe pas ou a changé d'adresse.</p><p><a class="bouton" href="${bp}">Retour à l'accueil</a></p></div></main></body></html>\n`);

// Assets
fs.mkdirSync(path.join(out, "assets"), { recursive: true });
fs.copyFileSync(path.join(here, "style.css"), path.join(out, "assets", "style.css"));
fs.copyFileSync(path.join(here, "tool.js"), path.join(out, "assets", "tool.js"));
fs.writeFileSync(path.join(out, ".nojekyll"), "");

// robots + sitemap
const base = cfg.baseUrl.replace(/\/$/, "");
fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}/sitemap.xml\n` : ""}`);
if (base) {
  const urls = pages.map((p) => `<url><loc>${base}/${p.slug ? p.slug + "/" : ""}</loc><lastmod>${p.lastmod || p.date || cfg.legacyVerified || cfg.updated}</lastmod></url>`).join("");
  fs.writeFileSync(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`);
} else if (fs.existsSync(path.join(out, "sitemap.xml"))) fs.rmSync(path.join(out, "sitemap.xml"));

console.log(`OK : ${pages.length} pages générées dans ${out}${publish ? " (mode publication)" : " (mode brouillon, non vérifié pour publication)"}`);
