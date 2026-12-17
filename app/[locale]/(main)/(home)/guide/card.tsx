'use client'

import SvgIcon from "@/components/svg-icon";
import { cn } from "@/lib/utils";
import { useState } from "react"

export default function StepCard() {
    const [current, setCurrent] = useState<number>(0);

    return (
        <div className="page flex flex-col lg:flex-row lg:items-stretch pt-16 gap-6">
            {new Array(4).fill(0).map((_, idx) => <div
                key={idx}
                className={cn(
                    "bg-background rounded-2xl lg:h-96 p-6 transition-all duration-500 relative",
                    current === idx ? 'lg:w-2/5' : 'lg:w-1/5'
                )}
                onMouseEnter={() => setCurrent(idx)}
            >
                A
                {idx < 3 && <SvgIcon
                    name="icon-blink"
                    className="absolute size-12 rotate-90 lg:rotate-0 -bottom-9 lg:bottom-auto left-10 lg:left-auto lg:-right-9 lg:top-10 fill-background"
                />}
            </div>)}
        </div>
    );
}