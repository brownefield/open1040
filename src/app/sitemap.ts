import type { MetadataRoute } from 'next';

const BASE = 'https://taxclarity.io';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/get-due-dates`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/prepare`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/open1040`, changeFrequency: 'yearly', priority: 0.5 },
  ];
}
