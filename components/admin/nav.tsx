'use client'

import { cn } from "@/lib/utils";
import { Link, usePathname } from "@/locales/navigation";
import SvgIcon from "@/components/svg-icon";

export default function AdminNav({ items, onClick }: {
    items: { href: string; label: string; icon: string }[];
    onClick?: () => void;
}) {
    const pathname = usePathname();

    return (
        <nav className="flex flex-1 flex-col gap-1 px-3 overflow-y-auto no-scrollbar">
            {items.map(item => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        prefetch={false}
                        onClick={onClick}
                        className={cn(
                            'group flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium transition-all',
                            active
                                ? 'bg-primary text-primary-foreground'
                                : 'text-background/65 hover:bg-white/8 hover:text-background',
                        )}
                    >
                        <SvgIcon 
                            name={item.icon} 
                            className={cn('size-4.5', active ? 'opacity-100' : 'opacity-70 group-hover:opacity-100')} 
                        />
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    );
}