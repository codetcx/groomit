import { cn } from "@/lib/utils"

interface FieldProps {
    label?: string;
    className?: string;
    description?: string;
    invalid?: boolean;
    children: React.ReactNode;
}

export default function Field({
    className, 
    label,
    description,
    invalid = false,
    children
}: FieldProps) {
    return (
        <div
            role="group"
            className={cn(
                "leading-none",
                className
            )}
            
        >
            {label && <p className="font-medium pb-2">{ label }</p>}
            { children }
            {description && <p
                className={cn('text-xs pt-1', !invalid ? 'text-muted-foreground' : 'text-invalid')}
            >
                { description }    
            </p>}
        </div>
    )
}
