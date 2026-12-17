import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ComponentPropsWithoutRef<'button'> {
    rounded?: boolean;
    variant?: 'default' | 'outline' | 'secondary' | 'ghost';
    size?: 'default' | 'xs' | 'sm' | 'lg';
}

const IconButton = React.forwardRef<HTMLButtonElement, ButtonProps>(({
    rounded = false,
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
            'outline-none appearance-none flex items-center justify-center transition-all cursor-pointer border border-transparent disabled:pointer-events-none disabled:opacity-50',
            rounded ? 'rounded-full' : 'rounded-lg',
            size === 'default' && 'size-9',
            size === 'xs' && 'size-6',
            size === 'sm' && 'size-7',
            size === 'lg' && 'size-10',
            variant === 'default' && 'bg-primary text-primary-foreground hover:bg-primary/90',
            variant === 'outline' && 'border-border bg-background hover:bg-muted hover:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50',
            variant === 'secondary' && 'bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]',
            variant === 'ghost' && 'hover:bg-secondary hover:text-secondary-foreground',
            className
        )}
    >
        { children }
    </button>
));

IconButton.displayName = 'IconButton';

export default IconButton;