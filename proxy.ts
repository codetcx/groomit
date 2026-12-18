import createMiddleware from "next-intl/middleware";
import { routing } from "@/locales/routing";
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth";
import { LocaleData } from "@/locales/i18n";

const AUTH_ROUTE = '/login';
const PROTECTED_ROUTES = [
    '/dashboard', '/bookings', '/calendar', 
    '/groomers', '/services', '/settings', 
    '/stats', '/user', '/user/profile', '/boarding'
];

const intlMiddleware = createMiddleware(routing);

function isLocaleSegment(value: string | undefined): value is string {
    return !!value && (routing.locales as readonly string[]).includes(value);
}

export default auth((request) => {
    const { pathname } = request.nextUrl;

    const segments = pathname.split('/').filter(Boolean);
    const locale = isLocaleSegment(segments[0]) ? segments[0] : LocaleData.defaultLocale;

    if (request.auth && pathname.includes(AUTH_ROUTE)) {
        return NextResponse.redirect(new URL(
            `/${locale}${PROTECTED_ROUTES[0]}`,
            request.url
        ));
    }

    const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
        pathname.endsWith(route)
    );

    if (!request.auth && isProtectedRoute) {
        return NextResponse.redirect(new URL(`/${locale}${AUTH_ROUTE}`, request.url));
    }

    return intlMiddleware(request);
});

export const config = {
    matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
}