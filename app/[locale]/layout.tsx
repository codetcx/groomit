import "@/app/globals.css";
import AppScript from "@/app/script";
import { LocaleData } from "@/locales/i18n";
import { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { Momo_Trust_Display, Inter } from "next/font/google";

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false
}

const momo = Momo_Trust_Display({
    subsets: ['latin'],
    variable: '--font-momo',
    weight: ['400'],
    display: 'swap',
    fallback: ['Helvetica']
})

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    weight: ['400', '500', '600', '700'],
    display: 'swap'
})

export async function generateMetadata(): Promise<Metadata> {
    const { SITE_URL, CREATOR, SITE_NAME } = process.env;

    return {
        metadataBase: new URL(SITE_URL || ''),
        title: {
            default: SITE_NAME || 'Pixsora',
            template: `%s | ${SITE_NAME}`
        },
        keywords: '',       // TODO: i18n keywords
        description: '',    // TODO: i18n description
        other: {
            'google': 'notranslate',
            'microsoft': 'notranslate'
        },
        robots: {
            follow: true,
            index: true,
        },
        openGraph: {
            title: 'Groomit',
            url: '/',
            images: [
                {
                    url: `${SITE_URL}/images/banner.png`,
                    width: 1200,
                    height: 630,
                }
            ],
            type: 'website'
        },
        creator: CREATOR,
        icons: {
            icon: [
                { url: '/icons/favicon.ico', sizes: 'any' },
                { url: '/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
                { url: '/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
                { url: '/icons/favicon.svg', type: 'image/svg+xml' },
            ],
            apple: [
                { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
            ],
            shortcut: "/icons/favicon.ico",
        },
        alternates: {
            canonical: '/',
            languages: {
                ...Object.fromEntries(
                    LocaleData.locales.map(lang => [
                        lang,
                        lang === LocaleData.defaultLocale ? '/' : `/${lang}`
                    ])
                ),
                'x-default': '/'
            }
        },
        appleWebApp: {
            capable: true,
            title: SITE_NAME,
            statusBarStyle: 'black-translucent'
        }
    };
}

export default async function RootLayout({ children, params }: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}>) {
    const { locale } = await params;

    return (
        <html
            lang={locale}
            className={`notranslate ${momo.variable} ${inter.variable}`}
            suppressHydrationWarning
        >
            <body className="antialiased text-sm" translate="no">
                <AppScript />
                <NextIntlClientProvider>
                    {children}
                </NextIntlClientProvider>
            </body>
        </html>
    )
}