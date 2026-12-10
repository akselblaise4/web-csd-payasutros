import type { MetadataRoute } from 'next';

const SITE = (process.env.SITE_URL || 'https://csd-payasutros.vercel.app').replace(/\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE}/`, lastModified: new Date(), changeFrequency: 'daily', priority: 1 }];
}
