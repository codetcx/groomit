'use client'

import { useScrollLocked } from "@/hooks/scroll-locked";
import { ShopDTO } from "@/lib/schema";
import { useState } from "react";
import { logout } from "@/lib/actions/user";
import { useTranslations } from "next-intl";
import LocalSwitch from "@/components/locale";
import SvgIcon from "@/components/svg-icon";
import Avatar from "@/components/avatar";
import Brand from "@/components/brand";
import AdminNav from "./nav";

export default function AdminLayout({ children, user, shop }: {
    children: React.ReactNode;
    user: { name: string; email: string; image?: string | null };
    shop: ShopDTO | null;
}) {
    const t = useTranslations('admin');
    const [open, setOpen] = useState<boolean>(false);

    useScrollLocked(open);

    const items: { href: string; label: string; icon: string }[] = [
        { href: '/dashboard', label: t('nav.dashboard'), icon: 'icon-grid' },
        { href: '/calendar', label: t('nav.calendar'), icon: 'icon-calendar' },
        { href: '/stats', label: t('nav.stats'), icon: 'icon-chart' },
        { href: '/bookings', label: t('nav.bookings'), icon: 'icon-record' },
        { href: '/groomers', label: t('nav.groomers'), icon: 'icon-users' },
        { href: '/services', label: t('nav.services'), icon: 'icon-scissors' },
        { href: '/settings', label: t('nav.settings'), icon: 'icon-settings' },
    ];

    const sidebarContent = (
        <>
            <Brand alwayShowName className="px-4 py-3 sm:text-xl mb-4" size="!size-9" />

            {shop && <div className="mx-3 mb-6 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-center gap-3">
                    <Avatar name={shop.name} src={shop.logo} className="size-9 text-xs" rounded="rounded-lg" />
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{shop.name}</p>
                        <p className="truncate text-xs text-background/45">
                            {t('shop.forBusiness')}
                        </p>
                    </div>
                </div>
                <a
                    href={'/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-white/8 py-1.5 text-xs font-medium text-background/75 transition-colors hover:bg-white/15 hover:text-background"
                >
                    View public page!
                    <SvgIcon name="icon-up-right" className="size-3.5" />
                </a>
            </div>}

            <AdminNav items={items} onClick={() => setOpen(false)} />

            <div className="border-t border-white/10 p-4">
                <div className="flex items-center gap-3">
                    <Avatar name={user.name} src={user.image} className="size-9" />
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{user.name}</p>
                        <p className="truncate text-xs text-background/45">{user.email}</p>
                    </div>
                    <form action={logout}>
                        <button
                            type="submit"
                            aria-label="Logout"
                            title="logout"
                            className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-background/60 transition-colors hover:bg-white/10 hover:text-background"
                        >
                            <SvgIcon name="icon-logout" />
                        </button>
                    </form>
                </div>
            </div>
        </>
    );

    return (
        <div className="min-h-dvh bg-shadow lg:flex">
            <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col bg-foreground text-background lg:flex">
                {sidebarContent}
            </aside>
            <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex items-center gap-6 border-b border-border bg-background/90 px-4 py-3 backdrop-blur lg:px-8">
                    <div className="flex-1">
                        {shop 
                            ? <div className="flex items-center gap-3 lg:hidden">
                                <Avatar name={shop.name} src={shop.logo} className="size-8 text-xs" rounded="rounded-lg" />
                                <span className="truncate font-momo text-lg uppercase">
                                    {shop.name}
                                </span>
                            </div>
                            : <Brand alwayShowName className="sm:text-lg lg:hidden" size="!size-9" />
                        }
                    </div>
                    <LocalSwitch />

                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        className="appearance-none outline-none relative cursor-pointer lg:hidden"
                        aria-label={'open menu'}
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                </header>
                <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
                    {children}
                </main>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={() => setOpen(false)}
                    />
                    <aside className="relative flex h-full w-4/5 max-w-xs flex-col overflow-y-auto bg-foreground text-background shadow-2xl">
                        {sidebarContent}
                    </aside>
                </div>
            )}
        </div>
    );
}