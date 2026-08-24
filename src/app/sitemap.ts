import type { MetadataRoute } from 'next';
import { products, productCategories } from '@/lib/data/products';
import { siteConfig } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/shop`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/faq`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/cart`, lastModified, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/checkout`, lastModified, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/auth/login`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/auth/register`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/policies/shipping`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/policies/returns`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/policies/refund`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/policies/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/policies/terms`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/policies/warranty`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/policies/cookies`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/policies/prop-65`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/policies/accessibility`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
  ];

  const categoryPages: MetadataRoute.Sitemap = productCategories.map((cat) => ({
    url: `${baseUrl}/shop/${cat.slug}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${baseUrl}/product/${p.slug}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}
