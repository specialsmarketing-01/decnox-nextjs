import { siteConfig } from '@/lib/site-config'

export default function robots() {
  const baseUrl = siteConfig.siteUrl || 'https://decnox.com'
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
