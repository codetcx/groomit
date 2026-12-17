import React from "react";

interface RadioProps extends React.ComponentPropsWithoutRef<'input'> {
    label?: string;
}

const Radio = React.forwardRef<HTMLInputElement, RadioProps>(({ label, type, ...rest }, ref) => (
    <label className="flex items-center gap-2 w-fit">
        <div className="relative cursor-pointer">
            <input
                ref={ref}
                {...rest}
                type="radio"
                className="peer size-4 cursor-pointer appearance-none rounded-full border border-border checked:border-primary checked:bg-primary block disabled:bg-muted dark:bg-input/30"
            />
            <span className="absolute bg-background size-2 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            </span>
        </div>
        <span className="font-medium">{ label }</span>
    </label>
));

Radio.displayName = 'Radio';

export default Radio;