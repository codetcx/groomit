import { cn } from "@/lib/utils";

interface Props {
    className?: string;
    variant?: 'default' | 'secondary' | 'invalid' | 'outline';
    children: React.ReactNode;
}

export default function Badge({ className, variant = 'default', children }: Props) {

    return (
        <span className={cn(
            'inline-block shrink-0 px-2 py-0.5 leading-none font-medium whitespace-nowrap text-xs rounded-xl border border-transparent',
            variant === 'default' && 'bg-primary text-primary-foreground',
            variant === 'secondary' && 'bg-secondary text-secondary-foreground',
            variant === 'invalid' && 'bg-invalid/10 text-invalid',
            variant === 'outline' && 'border-border',
            className
        )}>
            { children }
        </span>
    );
}