'use server'

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { trimmed } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { signIn, signOut } from "@/lib/auth";

export interface AuthState {
    error?: string;
    message?: string;
}

const registerSchema = z.object({
    email: z.email('invalid_email'),
    password: z.string().min(8, 'weak_password'),
    name: z.string().min(1, 'name_required').max(32),
});

export async function register(_state: AuthState, formData: FormData): Promise<AuthState> {
    const parsed = registerSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) {
        return { error: parsed.error.issues[0].message }
    }

    const { name, email, password } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email }});
    if (existing) {
        return { error: 'user_already_exists' };
    }

    const hashed = await bcrypt.hash(password, 12);
    await prisma.user.create({
        data: { name, email, passwordHash: hashed }
    });

    return login(_state, formData);
    // return { message: 'check_email' };
}

export async function login(_state: AuthState, formData: FormData): Promise<AuthState> {
    const next = trimmed(formData.get('next'));
    const email = String(formData.get('email') ?? '');
    const password = String(formData.get('password') ?? '');

    try {
        await signIn('credentials', { email, password, redirectTo: next});
    } catch (error) {
        if (error instanceof AuthError) {
            return { error: "invalid_credentials" };
        }

        throw error;
    }

    return { message: 'success' }
}

export async function loginWithGoogle(formData: FormData): Promise<void> {
    const next = trimmed(formData.get('next'));
    await signIn('google', { redirectTo: next });
}

export async function logout(): Promise<void> {
    await signOut({ redirectTo: '/' });
}