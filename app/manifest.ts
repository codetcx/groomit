import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    const { SITE_NAME } = process.env;

    return {
        name: SITE_NAME || 'Groomit',
        short_name: SITE_NAME || 'Groomit',
        start_url: '/',
        display: 'standalone',
        background_color: '#FFFFFF',
        theme_color: '#0A0A0A',
        icons: [
            {
                src: '/icons/android-chrome-192x192.png',
                sizes: '192x192',
                type: 'image/png',
                purpose: 'any'
            },
            {
                src: '/icons/android-chrome-512x512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'maskable'
            }
        ]
    };
}