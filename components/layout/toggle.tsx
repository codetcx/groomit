'use client'

import clsx from "clsx";
import { useMenuContext } from "./provider";

export default function MenuToggle({ className = 'md:hidden' }: { className?: string; }) {
    const { toggle, visible } = useMenuContext();
    
    return (
        <button className={clsx("appearance-none outline-none relative cursor-pointer", visible && "navbar-expanded", className)}
            onClick={toggle}
        >
            <span className="navbar-toggler-icon" />
        </button>
    );
}
