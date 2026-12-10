/** @type {import('next').NextConfig} */
const { csp } = require('./lib/site-csp.json');

/* headers for the club's pages and files in /public (the middleware only covers routes without a file extension) */
const pageHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // Prevents X-Powered-By header leakage
  images: {
    unoptimized: true, // Suitable for local images and Liga B API image URLs
  },
  /* the home page is the club's site (public/index.html) */
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/index.html' }] };
  },
  async headers() {
    return [
      { source: '/:page(index|tabla|numeros).html', headers: pageHeaders },
      { source: '/:file(partido|plantel).js', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }] },
      { source: '/img/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
    ];
  },
};

module.exports = nextConfig;
