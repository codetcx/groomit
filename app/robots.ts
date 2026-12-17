import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {

    const { SITE_URL } = process.env;

    return {
        rules: {
            userAgent: '*',
            allow: '/',
        },
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    }
}