/* Search engines and link previews for the club's home page (public/index.html), run before every build.
   Idempotent: it fills in the <head> once (marked <!-- seo -->), so copying a new index.html from the design files
   and building again is enough. tabla.html and numeros.html are pieces shown inside the home page: kept out of results. */
import { readFileSync, writeFileSync } from 'node:fs';

const SITE = (process.env.SITE_URL || 'https://csd-payasutros.vercel.app').replace(/\/$/, '');
const TITLE = 'CSD Payasutros · Club de fútbol amateur de Santiago';
const DESC = 'CSD Payasutros, club social y deportivo de fútbol amateur en Santiago de Chile. Tabla, partidos, plantel, goleadores y videos de Liga B+ y Liga Potrero F8. Entramos riendo, salimos ganando.';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const ld = {
  '@context': 'https://schema.org',
  '@type': 'SportsTeam',
  name: 'CSD Payasutros',
  alternateName: ['Payasutros', 'Club Social y Deportivo Payasutros', 'CSD Payasutros FC'],
  sport: 'Fútbol',
  slogan: 'Entramos riendo. Salimos ganando.',
  url: SITE + '/',
  logo: SITE + '/icon-512.png',
  image: SITE + '/og.jpg',
  location: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: 'Santiago', addressRegion: 'Región Metropolitana', addressCountry: 'CL' } },
  memberOf: [{ '@type': 'SportsOrganization', name: 'Liga B+' }, { '@type': 'SportsOrganization', name: 'Liga Potrero F8' }],
};
const HEAD = `<!doctype html><html lang="es-CL"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<!-- seo -->
<title>${esc(TITLE)}</title>
<meta name="description" content="${esc(DESC)}">
<link rel="canonical" href="${SITE}/">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta name="google-site-verification" content="fgylyh9vFZMZiA6NGBFmtOEbG5Xj8uQ2GdMgvCzkO8w">
<meta name="theme-color" content="#0A0A0B">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website"><meta property="og:locale" content="es_CL"><meta property="og:site_name" content="CSD Payasutros">
<meta property="og:title" content="${esc(TITLE)}"><meta property="og:description" content="${esc(DESC)}"><meta property="og:url" content="${SITE}/">
<meta property="og:image" content="${SITE}/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Escudo de CSD Payasutros">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(TITLE)}"><meta name="twitter:description" content="${esc(DESC)}"><meta name="twitter:image" content="${SITE}/og.jpg">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<!-- /seo -->
</head><body>`;

let html = readFileSync('public/index.html', 'utf8');
if (html.includes('<!-- seo -->')) html = html.replace(/^[\s\S]*?<!-- \/seo -->\s*<\/head><body>/, HEAD);
else {
  const start = html.match(/^<!doctype html>[\s\S]*?<body><title>[^<]*<\/title>\s*(<meta name="claude:viewport-fit-sides"[^>]*>\s*)?/i);
  if (!start) throw new Error('index.html: no se reconoce el inicio de la página');
  html = HEAD + '\n' + html.slice(start[0].length);
}
/* one main heading for the page: the club's name in the top bar (same look) */
html = html.replace('<div class="name">CSD Payasutros</div>', '<h1 class="name" style="margin:0">CSD Payasutros</h1>');
writeFileSync('public/index.html', html);

for (const f of ['tabla.html', 'numeros.html']) {
  let h = readFileSync(`public/${f}`, 'utf8');
  if (!h.includes('name="robots"')) h = h.replace(/<head>/i, '<head><meta name="robots" content="noindex">');
  writeFileSync(`public/${f}`, h);
}
console.log('SEO listo para ' + SITE);
