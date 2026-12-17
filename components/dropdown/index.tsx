'use client'

import clsx from "clsx";
import { useClickOutside } from "@/hooks/click-outside";
import { useState } from "react";

interface Props {
    children: React.ReactNode;
    render: React.ReactNode;
    align?: 'left' | 'right' | 'center';
    position?: 'top' | 'bottom';
    className?: string;
}

export default function Dropdown({ children, render, align = 'center', position = 'bottom', className }: Props) {
    const [visiable, setVisiable] = useState<boolean>(false);
    const ref = useClickOutside(() => setVisiable(false));

    return (
        <div
            ref={ref}
            className="relative shrink-0 select-none"
            onClick={() => setVisiable(prev => !prev)}
        >
            <div className={clsx("cursor-pointer", className)}>
                {render}
            </div>
            {visiable && (
                <div className={clsx('absolute z-30 p-1.5 bg-background animate-enter rounded-md shadow-popup border border-border', align === 'center' ? 'left-1/2 -translate-x-1/2' : (align === 'right' ? 'right-0' : 'left-0'), position == 'top' ? 'bottom-full mb-2' : 'top-full mt-1')}>
                    {children}
                </div>
            )}
        </div>
    );
}