'use client'

import { cn } from "@/lib/utils";
import { useMenuContext } from "./provider";
import { Link } from "@/locales/navigation";

export default function StartFree({ href = '/login', children = 'Start free' }: {
    href?: string;
    children?: React.ReactNode;
}) {
    const { fixed } = useMenuContext();

    return (
        <Link 
            href={href}
            prefetch={false}
            className={cn(
                'hidden md:flex items-center justify-center uppercase font-momo text-white bg-linear-button outline-none',
                fixed 
                    ? 'h-9 rounded-full text-sm px-4' 
                    : 'h-16 lg:h-18 w-40 rounded-b-lg text-lg'
            )}
        >
            {children}
        </Link>
    );
}