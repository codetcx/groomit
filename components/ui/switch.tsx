import { cn } from '@/lib/utils';
import React from 'react';

interface Props extends React.ComponentPropsWithoutRef<'input'> {
    invalid?: boolean;
    xsize?: 'default' | 'xs' | 'sm' | 'lg';
}

const Switch = React.forwardRef<HTMLInputElement, Props>(({ xsize = 'default', invalid = false, className, ...rest}, ref) => {
    return (
        <label className={cn(
            'relative w-fit cursor-pointer', 
            className
        )}>
            <input
                {...rest}
                ref={ref}
                type='checkbox'
                className='sr-only peer'
            />
            <span className={cn(
                "block bg-input rounded-full peer after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-background after:rounded-full after:transition-all peer-checked:bg-primary border border-transparent",
                xsize === 'default' && 'w-9 h-5 peer-checked:after:translate-x-4 after:size-4',
                xsize === 'lg' && 'w-12 h-6 peer-checked:after:translate-x-6 after:size-5',
                xsize === 'sm' && 'w-8 h-4 peer-checked:after:translate-x-4 after:size-3',
                xsize === 'xs' && 'w-6 h-3 peer-checked:after:translate-x-3 after:size-2',
                invalid && "border-invalid ring-3 ring-invalid/40",
                className
            )}></span>
        </label>
    );
});

Switch.displayName = 'Switch';

export default Switch;