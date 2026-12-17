'use client'

import SvgIcon from "./svg-icon";
import Calendar from "./calendar";
import { useClickOutside } from "@/hooks/click-outside";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { formatDateValue } from "@/lib/format";

interface Props {
    current: Date;
    invalid?: boolean;
    className?: string;
    placeholder?: string;
    rounded?: boolean;
    size?: 'default' | 'xs' | 'sm' | 'lg';
    locale?: string;
    onSelected?: (date: Date) => void;
}

export default function DatePicker({
    current,
    invalid = false,
    rounded = false,
    className,
    placeholder,
    size = 'default',
    locale = 'en',
    onSelected
}: Props) {
    const [popup, setPopup] = useState<boolean>(false);

    const ref = useClickOutside(() => setPopup(false));

    return (
        <div className="relative select-none shrink-0 w-fit">
            <div
                onClick={() => setPopup(true)}
                className={cn(
                    'flex items-center gap-2 px-2.5 border border-input placeholder:text-muted-foreground dark:bg-input/30 w-60',
                    rounded ? 'rounded-full px-4' : 'rounded-md',
                    size === 'default' && 'h-9',
                    size === 'xs' && 'h-6 text-xs',
                    size === 'sm' && 'h-7',
                    size === 'lg' && 'h-10 text-base',
                    invalid ? 'border-invalid ring-3 ring-invalid/40' : (
                        popup ? 'border-ring ring-3 ring-ring/50' : ''
                    ),
                    className
                )}
            >
                <SvgIcon
                    name="icon-calendar"
                    className={cn(
                        "text-muted-foreground transition-all", 
                        size === 'xs' ? 'size-3' : 'size-4'
                    )}
                />
                <span className={cn('line-clamp-1 flex-1', !current && 'text-muted-foreground')}>
                    {!!current
                        ? formatDateValue(locale, current)
                        : (placeholder || 'Select Date')
                    }
                </span>
            </div>
            {popup && <div
                ref={ref}
                className="w-full rounded-md shadow-popup absolute z-30 left-0 mt-2 animate-enter"
            >
                <Calendar
                    value={current}
                    onSelected={(date) => {
                        onSelected?.(date);
                        setPopup(false);
                    }}
                    locale={locale}
                />
            </div>}
        </div>
    );
}