import { cn } from '@/lib/utils';

export default function PageHeader({
    eyebrow,
    title,
    description,
    actions,
    className,
}: {
    eyebrow?: string;
    title: string;
    description?: string;
    actions?: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
            <div className="min-w-0">
                {eyebrow && (
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                        {eyebrow}
                    </p>
                )}
                <h1 className="font-momo text-3xl uppercase leading-none tracking-tight sm:text-4xl">
                    {title}
                </h1>
                {description && (
                    <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
                        {description}
                    </p>
                )}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </div>
    );
}
