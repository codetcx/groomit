import 'server-only';

import { z } from 'zod';
import { prisma } from './prisma';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { UserStatus } from '@/lib/schema';
import { redirect } from 'next/navigation';
import NextAuth from 'next-auth';
import Google from "next-auth/providers/google";
import Credentials from 'next-auth/providers/credentials';
import bcrypt from "bcryptjs";

const credentialsSchema = z.object({
    email: z.email(),
    password: z.string().min(8)
});

const isProd = process.env.NODE_ENV === "production";

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: PrismaAdapter(prisma),
    session: { 
        strategy: 'jwt',
        maxAge: 90 * 24 * 60 * 60,
        updateAge: 24 * 60 * 60
    },
    jwt: {
        maxAge: 90 * 24 * 60 * 60
    },
    cookies: {
        sessionToken: {
            name: `${isProd ? '__Secure-' : ''}groomit.session-token`,
            options: {
                httpOnly: true,
                sameSite: 'lax',
                path: '/',
                secure: isProd
            }
        },
        callbackUrl: {
            name: `${isProd ? '__Secure-' : ''}groomit.callback-url`,
            options: {
                sameSite: 'lax',
                path: '/',
                secure: isProd
            }
        },
        csrfToken: {
            name: `${isProd ? '__Host-' : ''}groomit.csrf-token`,
            options: {
                httpOnly: true,
                sameSite: 'lax',
                path: '/',
                secure: isProd
            }
        }
    },
    pages: {
        signIn: '/login'
    },
    providers: [
        Google({
            clientId: process.env.AUTH_GOOGLE_ID || '',
            clientSecret: process.env.AUTH_GOOGLE_SECRET || ''
        }),
        Credentials({
            name: 'credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: "Password", type: "password" },
            },
            async authorize(raw) {
                const parsed = credentialsSchema.safeParse(raw);
                if (!parsed.success) return null;

                const { email, password } = parsed.data;

                const user = await prisma.user.findUnique({ 
                    where: { email, status: UserStatus.NORMAL } 
                });

                if (!user || !user.passwordHash) return null;

                const ok = await bcrypt.compare(password, user.passwordHash);
                if (!ok) return null;

                return { 
                    id: user.id, 
                    name: user.name, 
                    email: user.email, 
                    image: user.image
                }
            }
        })
    ],
    callbacks: {
        async signIn({ user}) {
            if (user.status !== undefined && user.status !== UserStatus.NORMAL) {
                return false;
            }

            return true;
        },
        jwt({ token, user }) {
            if (user) token.id = user.id;
            return token;
        },
        session({ session, token }) {
            if (session.user && token) {
                session.user.id = token.id as string;
            }

            return session;
        }
    }
});

export async function requireUser(locale: string, next?: string) {
    const session = await auth();
    if (!session?.user) {
        redirect(`/${locale}/login?next=${encodeURIComponent(`/${locale}${next ?? '/dashboard'}`)}`);
    }

    return session.user;
}