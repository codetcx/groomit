import { cn } from "@/lib/utils";
import React from "react";

interface TextareaProps extends React.ComponentPropsWithoutRef<'textarea'> {
    invalid?: boolean;
}

const TextArea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({
    invalid,
    className,
    disabled,
    rows = 3,
    ...rest
}, ref) => {

    return (
        <div className={cn(
            'p-2.5 border border-input placeholder:text-muted-foreground dark:bg-input/30 rounded-lg',
            disabled && 'pointer-events-none cursor-not-allowed bg-input/50 opacity-50',
            invalid ? 'border-invalid ring-3 ring-invalid/40' : 'focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50',
            className
        )}>
            <textarea
                {...rest}
                disabled={disabled}
                ref={ref}
                rows={rows}
                className="outline-none appearance-none bg-transparent resize-none w-full"
            />
        </div>
    );
});

TextArea.displayName = 'TextArea';

export default TextArea;