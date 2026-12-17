import { cn } from "@/lib/utils";
import React from "react";

interface Props extends React.ComponentPropsWithoutRef<'input'> {
    label?: string;
    invalid?: boolean;
}

const CheckBox = React.forwardRef<HTMLInputElement, Props>(({ label, invalid, className, type, ...props }, ref) => {
    return (
        <label className="flex items-center gap-2 w-fit">
            <div className="relative size-4 shrink-0 leading-none">
                <input
                    ref={ref}
                    {...props}
                    type="checkbox"
                    className={cn(
                        "peer size-4 cursor-pointer appearance-none rounded border border-input checked:bg-primary checked:border-primary disabled:opacity-50 disabled:bg-muted disabled:cursor-not-allowed dark:bg-input/30",
                        invalid && "border-invalid ring-3 ring-invalid/40"
                    )}
                />
                <i className="block w-1.5 h-2.5 rotate-45 border-r-2 border-b-2 absolute border-primary-foreground left-0 right-0 mx-auto top-0.5 pointer-events-none opacity-0 peer-checked:opacity-100" />
            </div>
            {label && <span className={cn(
                'font-medium', 
                invalid && 'text-invalid', 
                className
            )}>
                { label }
            </span>}
        </label>
    );
});

CheckBox.displayName = 'Checkbox';

export default CheckBox;