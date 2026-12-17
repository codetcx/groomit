import React from "react";
import Spinner from "@/components/spinner";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ComponentPropsWithoutRef<'button'> {
    loading?: boolean;
    rounded?: boolean;
    invalid?: boolean;
    full?: boolean;
    variant?: 'default' | 'outline' | 'secondary' | 'ghost';
    size?: 'default' | 'xs' | 'sm' | 'lg';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({
    loading,
    rounded = false,
    full = false,
    variant = 'default',
    size = 'default',
    className,
    children,
    ...rest
}, ref) => (
    <button
        {...rest}
        ref={ref}
        className={cn(
            'outline-none appearance-none flex items-center break-keep whitespace-nowrap justify-center gap-2 transition-all cursor-pointer border border-transparent font-medium disabled:pointer-events-none disabled:opacity-50',
            rounded ? 'rounded-full' : 'rounded-lg',
            full && 'w-full',
            size === 'default' && 'h-9 px-3',
            size === 'xs' && 'h-6 text-xs px-2',
            size === 'sm' && 'h-7 px-2',
            size === 'lg' && 'h-10 px-3',
            variant === 'default' && 'bg-primary text-primary-foreground hover:bg-primary/90',
            variant === 'outline' && 'border-border bg-background hover:bg-muted hover:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50',
            variant === 'secondary' && 'bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]',
            variant === 'ghost' && 'hover:bg-muted hover:text-muted-foreground',
            className
        )}
    >
        {loading && <Spinner />}
        { children }
    </button>
));

Button.displayName = 'Button';

export default Button;