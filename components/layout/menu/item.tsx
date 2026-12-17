'use client'

import { Link, usePathname } from "@/locales/navigation";
import { useMenuContext } from "../provider";
import clsx from "clsx";

export default function MenuItem({ name, href }: {
    name: string;
    href: string;
}) {
    const pathname = usePathname();
    const { close } = useMenuContext();

    return (
        <Link
            className={clsx("break-keep whitespace-nowrap block py-2 px-6 md:px-2 hover:text-primary", pathname === href && 'text-primary')}
            href={href}
            prefetch={false}
            onClick={close}
        >
            { name }
        </Link>
    );
}