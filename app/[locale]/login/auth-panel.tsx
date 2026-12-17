'use client'

import SvgIcon from "@/components/svg-icon";
import Button from "@/components/ui/button";
import Field from "@/components/ui/field";
import Input from "@/components/ui/input";
import { cn } from '@/lib/utils';
import { useTranslations } from "next-intl";
import { FormMessage, SubmitButton } from "@/components/form";
import { AuthState, register, login, loginWithGoogle } from "@/lib/actions/user";
import { useActionState, useEffect, useMemo, useState } from "react";

type Mode = 'signin' | 'signup';

const initialState: AuthState = {};

export default function AuthPanel({ next, initialError }: {
    next: string;
    initialError?: string;
}) {
    const t = useTranslations('auth');
    const [mode, setMode] = useState<Mode>('signin');
    const [emailSent, setEmailSent] = useState(false);

    const messageFor = useMemo(() => {
        const map: Record<string, string> = {
            invalid_email: t('errors.invalid_email'),
            password_required: t('errors.password_required'),
            invalid_credentials: t('errors.invalid_credentials'),
            email_not_confirmed: t('errors.email_not_confirmed'),
            user_already_exists: t('errors.user_already_exists'),
            weak_password: t('errors.weak_password'),
            name_required: t('errors.name_required'),
            rate_limit: t('errors.rate_limit'),
            oauth: t('errors.oauth'),
            confirm: t('errors.confirm'),
            unknown: t('errors.unknown'),
        };
        return (code?: string) => (code ? map[code] || map.unknown : null);
    }, [t]);

    return (
        <div className="w-full max-w-md">
            {emailSent ? (
                <div className="rounded-2xl border border-border bg-background p-7 text-center shadow-popup sm:p-9">
                    <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-highlight/10 text-highlight">
                        <SvgIcon name="icon-email" className="size-7" />
                    </span>
                    <h1 className="mt-5 font-momo text-3xl uppercase leading-none">
                        {t('checkEmail')}
                    </h1>
                    <p className="mt-3 text-sm text-muted-foreground">
                        {t('CETips')}
                    </p>
                    <Button
                        type="button"
                        variant="outline"
                        full
                        size="lg"
                        className="mt-6"
                        onClick={() => {
                            setEmailSent(false);
                            setMode('signin');
                        }}
                    >
                        {t('switchSignIn')}
                    </Button>
                </div>
            ) : (
                <>
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                            {t('welcome')}
                        </p>
                        <h1 className="mt-3 font-momo text-4xl font-medium uppercase leading-none">
                            {mode === 'signin' ? t('signInTitle') : t('signUpTitle')}
                        </h1>
                        <p className="mt-3 text-sm text-muted-foreground">
                            {mode === 'signin' ? t('signInSubTitle') : t('signUpSubTitle')}
                        </p>
                    </div>

                    <div className="mt-7 grid grid-cols-2 rounded-full border border-input bg-background p-1 text-sm font-medium">
                        {(['signin', 'signup'] as Mode[]).map((item) => (
                            <button
                                key={item}
                                type="button"
                                onClick={() => setMode(item)}
                                className={cn(
                                    'h-9 rounded-full transition-all cursor-pointer outline-none appearance-none',
                                    mode === item
                                        ? 'bg-foreground text-background shadow-sm'
                                        : 'text-muted-foreground hover:text-foreground',
                                )}
                            >
                                {item === 'signin' ? t('signInButton') : t('signUpButton')}
                            </button>
                        ))}
                    </div>

                    {initialError && (
                        <FormMessage error={messageFor(initialError)} className="mt-5" />
                    )}
                    
                    <form action={loginWithGoogle}>
                        <input type="hidden" name="next" value={next} />
                        <button
                            className="mt-5 flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-input bg-background text-sm font-medium hover:bg-shadow outline-none appearance-none cursor-pointer"
                        >
                            <GoogleMark />
                            {t('google')}
                        </button>
                    </form>

                    <div className="my-10 flex items-center gap-3 text-xs font-medium uppercase text-muted-foreground">
                        <span className="h-px flex-1 bg-border" />
                        {t('or')}
                        <span className="h-px flex-1 bg-border" />
                    </div>

                    {mode === 'signin'
                        ? <SignInForm next={next} messageFor={messageFor} />
                        : <SignUpForm
                            next={next}
                            messageFor={messageFor}
                            onEmailSent={() => setEmailSent(true)}
                        />}

                    <p className="mt-8 text-center text-xs text-muted-foreground">
                        {t('terms')}
                    </p>
                </>
            )}
        </div>
    );
}

function SignInForm({ next, messageFor }: {
    next: string;
    messageFor: (code?: string) => string | null;
}) {
    const t = useTranslations('auth');
    const [state, action] = useActionState(login, initialState);

    return (
        <form action={action} className="flex flex-col gap-4">
            <input type="hidden" name="next" value={next} />
            <Field label={t('email')}>
                <Input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={t('emailPlaceholder')}
                    xsize="lg"
                    className="w-full"
                />
            </Field>
            <Field label={t('password')}>
                <Input
                    name="password"
                    type="password"
                    required
                    autoComplete="current-password"
                    placeholder={t('passwordPlaceholder')}
                    xsize="lg"
                    className="w-full"
                />
            </Field>
            <FormMessage error={messageFor(state.error)} />
            <SubmitButton full size="lg" pendingText={t('signingIn')}>
                {t('signInButton')}
            </SubmitButton>
        </form>
    );
}

function SignUpForm({ next, messageFor, onEmailSent }: {
    next: string;
    messageFor: (code?: string) => string | null;
    onEmailSent: () => void;
}) {
    const t = useTranslations('auth');
    const [state, action] = useActionState(register, initialState);

    useEffect(() => {
        if (state.message === 'check_email') {
            onEmailSent();
        }
    }, [state.message, onEmailSent]);

    return (
        <form action={action} className="flex flex-col gap-4">
            <input type="hidden" name="next" value={next} />
            <Field label={t('username')}>
                <Input
                    name="name"
                    required
                    autoComplete="name"
                    placeholder={t('usernamePlaceholder')}
                    xsize="lg"
                    className="w-full"
                />
            </Field>
            <Field label={t('email')}>
                <Input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={t('emailPlaceholder')}
                    xsize="lg"
                    className="w-full"
                />
            </Field>
            <Field label={t('password')}>
                <Input
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    placeholder={t('passwordPlaceholder')}
                    xsize="lg"
                    className="w-full"
                />
            </Field>
            <FormMessage error={messageFor(state.error)} />
            <SubmitButton full size="lg" pendingText={t('signingUp')}>
                {t('signUpButton')}
            </SubmitButton>
        </form>
    );
}

function GoogleMark() {
    return (
        <svg viewBox="0 0 24 24" className="size-4.5" aria-hidden="true">
            <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.7v3.1h3.9c2.3-2.1 3.5-5.2 3.5-9z" />
            <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3.1c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5H1.2v3.2A12 12 0 0 0 12 24z" />
            <path fill="#FBBC05" d="M5.2 14.2a7.2 7.2 0 0 1 0-4.5V6.5H1.2a12 12 0 0 0 0 11l4-3.3z" />
            <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.2 6.5l4 3.2c1-2.9 3.7-4.9 6.8-4.9z" />
        </svg>
    );
}