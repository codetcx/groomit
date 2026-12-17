'use client';

import { useFormStatus } from 'react-dom';
import { useTranslations } from 'next-intl';

import Button from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function SubmitButton({
    children,
    pendingText,
    className,
    variant = 'default',
    size = 'default',
    rounded = false,
    full = false,
    ...rest
}: React.ComponentPropsWithoutRef<typeof Button> & {
    pendingText?: string;
}) {
    const { pending } = useFormStatus();

    return (
        <Button
            {...rest}
            type="submit"
            loading={pending}
            disabled={pending || rest.disabled}
            variant={variant}
            size={size}
            rounded={rounded}
            full={full}
            className={className}
        >
            {pending ? (pendingText || children) : children}
        </Button>
    );
}

export function FormMessage({
    error,
    message,
    className,
}: {
    error?: string | null;
    message?: string | null;
    className?: string;
}) {
    if (!error && !message) return null;

    return (
        <p
            role={error ? 'alert' : 'status'}
            className={cn(
                'rounded-lg px-3 py-2 text-sm leading-snug',
                error ? 'bg-invalid/10 text-invalid' : 'bg-highlight/10 text-highlight',
                className,
            )}
        >
            {error || message}
        </p>
    );
}

export function useErrorText() {
    const t = useTranslations('Errors');

    return (code?: string | null): string | null => {
        if (!code) return null;
        return t(code as never);
    };
}
