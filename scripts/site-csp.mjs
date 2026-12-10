/* Builds the Content-Security-Policy of the club's pages (public/*.html) before every build.
   Inline scripts are allowed one by one by their SHA-256 hash (nothing else inline can run); external code only from
   the two CDNs the pages use. Run automatically by `npm run build` (prebuild). */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const pages = readdirSync('public').filter((f) => f.endsWith('.html'));
const hashes = new Set();
for (const f of pages) {
  const html = readFileSync(`public/${f}`, 'utf8');
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
    // the browser hashes the script as parsed: line endings are normalized to \n first (Windows checkouts have \r\n)
    const body = m[1].replace(/\r\n?/g, '\n');
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
  if (/\son[a-z]+\s*=\s*["']/i.test(html.replace(/<script[\s\S]*?<\/script>/gi, ''))) throw new Error(`${f}: inline event handler (not allowed by the CSP)`);
}
const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].join(' ')} https://cdnjs.cloudflare.com https://cdn.jsdelivr.net`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://i.ytimg.com https://liga-b.nyc3.digitaloceanspaces.com https://ligapotrero.netlify.app",
  "connect-src 'self' https://api.open-meteo.com",
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');
writeFileSync('lib/site-csp.json', JSON.stringify({ csp, pages }, null, 1) + '\n');
console.log(`CSP de las páginas: ${pages.length} páginas, ${hashes.size} scripts en línea permitidos`);
