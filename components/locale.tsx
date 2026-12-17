'use client'

import SvgIcon from "@/components/svg-icon";
import { useClickOutside } from "@/hooks/click-outside";
import { LocaleData, Locales } from "@/locales/i18n";
import { Link, usePathname } from "@/locales/navigation";
import { useState } from "react";

export default function LocalSwitch() {
    const [popup, setPopup] = useState<boolean>(false);
    const locales = LocaleData.locales.map(x => ({
        label: Locales[x],
        value: x
    }));

    const ref = useClickOutside(() => setPopup(false));
    const pathname = usePathname();

    return (
        <div className="relative">
            <button type="button" className="text-current outline-none appearance-none cursor-pointer align-middle"
                onClick={() => {
                    setPopup(true);
                }}
            >
                <SvgIcon name="icon-locale" className="size-5" />
            </button>
            {popup && <div ref={ref} className="w-32 rounded-md shadow-popup bg-background absolute right-0 mt-2 p-1 animate-enter border border-border text-foreground">
                { locales.map(x => <Link
                    key={x.value}
                    href={pathname}
                    className="px-3 py-1.5 block cursor-pointer hover:bg-primary hover:text-primary-foreground rounded"
                    locale={x.value}
                >
                    { x.label }
                </Link>)}
            </div>}
        </div>
    );
}