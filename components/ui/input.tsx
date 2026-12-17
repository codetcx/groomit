import { cn } from "@/lib/utils";
import React from "react";

interface InputProps extends React.ComponentPropsWithoutRef<'input'> {
    rounded?: boolean;
    invalid?: boolean;
    xsize?: 'default' | 'xs' | 'sm' | 'lg';
    pre?: React.ReactNode;
    sub?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({
    rounded = false,
    invalid = false,
    xsize = 'default',
    pre,
    sub,
    disabled,
    className, 
    ...rest 
}, ref) => {

    return (
        <div className={cn(
            'flex items-center gap-2 px-2.5 border border-input placeholder:text-muted-foreground dark:bg-input/30',
            rounded ? 'rounded-full px-4' : 'rounded-lg',
            xsize === 'default' && 'h-9',
            xsize === 'xs' && 'h-6 text-xs',
            xsize === 'sm' && 'h-7',
            xsize === 'lg' && 'h-10',
            disabled && 'pointer-events-none cursor-not-allowed bg-input/50 opacity-50',
            invalid ? 'border-invalid ring-3 ring-invalid/40' : 'focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50',
            className
        )}>
            { pre }
            <input
                {...rest}
                disabled={disabled}
                ref={ref}
                className="flex-1 outline-none appearance-none bg-transparent"
            />
            { sub }
        </div>
    );
})

Input.displayName = 'Input';

export default Input;