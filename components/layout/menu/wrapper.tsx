'use client'

import clsx from "clsx";
import { useMenuContext } from "../provider";

export default function MenuWrapper({ children }: { children: React.ReactNode }) {
    const { visible, fixed, close } = useMenuContext();

    return (
        <>
            <nav className={clsx(
                'bg-background shadow-xs md:shadow-none md:bg-transparent flex-1 text-foreground md:text-inherit', 
                !visible 
                    ? 'hidden md:block' 
                    : 'absolute md:static z-20 w-full left-0 xl:w-auto',
                fixed ? 'top-14 md:top-16' : 'top-24 md:top-26'
            )}>
                {children}
            </nav>
            {visible && <div className={clsx(
                "fixed inset-0 bg-black/20 z-10", 
                fixed ? 'top-14' : 'top-24'
            )}
                onClick={close}
            />}
        </>
    );
}