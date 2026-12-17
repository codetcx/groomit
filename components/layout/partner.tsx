'use client'

import { cn } from "@/lib/utils";
import { useMenuContext } from "./provider";

export default function Partner() {
    const { fixed } = useMenuContext();

    return (
        <div className={cn("bg-highlight py-2 uppercase flex items-center h-10 justify-center text-white", fixed && 'hidden')}>
            <span>4.8/5 from 12000+ pet parents</span>
        </div>
    );
}