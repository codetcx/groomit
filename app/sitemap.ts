import type { MetadataRoute } from 'next';
import { LocaleData } from '@/locales/i18n';

const updatedTime = new Date('2026/08/10');

const generatePath: {
    path: string;
    changeFrequency?:
    | 'always'
    | 'hourly'
    | 'daily'
    | 'weekly'
    | 'monthly'
    | 'yearly'
    | 'never';
    priority?: number;
    updatedTime?: Date;
}[] = [
        { path: '', changeFrequency: 'daily', priority: 1, updatedTime },
        { path: '/compress', changeFrequency: 'daily', priority: .7, updatedTime },
    ];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const { SITE_URL } = process.env;

    const urls: MetadataRoute.Sitemap = generatePath.map(x => {
        const url = `${SITE_URL}${x.path === '/' ? '' : x.path}`;

        const alternates: Record<string, string> = {};
        for (const locale of LocaleData.locales) {
            if (locale !== LocaleData.defaultLocale) {
                alternates[locale] = `${SITE_URL}/${locale}${x.path}`;
            }
        }
        
        const lastModified = x.updatedTime;

        return {
            url,
            lastModified,
            alternates: {
                languages: alternates
            },
            changeFrequency: x.changeFrequency,
            priority: x.priority
        }
    });

    return urls;
}