'use client'

import SvgIcon from "@/components/svg-icon";
import { useMemo, useState } from "react";
import { useClickOutside } from "@/hooks/click-outside";
import { cn } from "@/lib/utils";

type Value = string | number | boolean;

type Option = { value: Value; name: string; };

interface Props {
    options: Option[];
    disabled?: boolean;
    rounded?: boolean;
    invalid?: boolean;
    currentValue?: Value;
    className?: string;
    placeholder?: string;
    size?: 'default' | 'xs' | 'sm' | 'lg';
    onChange?: (value: Option) => void;
}

export default function Select({
    options,
    disabled = false,
    rounded = false,
    invalid = false,
    currentValue,
    size = 'default',
    placeholder,
    onChange,
    className
}: Props) {
    const [dropdown, setDropdown] = useState<boolean>(false);

    const currentName = useMemo(() => {
        const item = options.find(x => x.value === currentValue);
        return item?.name || '';
    }, [currentValue, options]);

    const ref = useClickOutside(() => setDropdown(false));

    return (
        <div className="relative select-none shrink-0 w-fit">
            <div
                onClick={() => {
                    if (!disabled && options.length > 0) {
                        setDropdown(!dropdown);
                    }
                }}
                className={cn(
                    'flex items-center gap-2 px-2.5 border border-input placeholder:text-muted-foreground dark:bg-input/30',
                    rounded ? 'rounded-full px-4' : 'rounded-lg',
                    size === 'default' && 'h-9',
                    size === 'xs' && 'h-6 text-xs',
                    size === 'sm' && 'h-7',
                    size === 'lg' && 'h-10',
                    disabled && 'pointer-events-none cursor-not-allowed bg-input/50 opacity-50',
                    invalid ? 'border-invalid ring-3 ring-invalid/40' : (
                        dropdown ? 'border-ring ring-3 ring-ring/50' : ''
                    ),
                    className
                )}
            >
                <span className={cn('line-clamp-1 flex-1', !currentName && 'text-muted-foreground')}>
                    {currentName || placeholder || '请选择'}
                </span>
                <SvgIcon
                    name="icon-down"
                    className={cn("size-4 text-muted-foreground transition-all", dropdown && 'rotate-180')}
                />
            </div>
            {dropdown && <ul ref={ref} className="w-full rounded-md shadow-popup bg-background absolute z-30 left-0 mt-2 p-1 border border-border">
                {options.map((option, idx) => <li
                    key={idx}
                    className={cn(
                        "px-3 leading-8 block cursor-pointer rounded line-clamp-1",
                        option.value === currentValue ? 'bg-muted font-medium' : 'hover:bg-muted'
                    )}
                    onClick={() => {
                        setDropdown(false);
                        onChange?.(option);
                    }}
                >
                    {option.name}
                </li>)}
            </ul>}
        </div>
    );
}