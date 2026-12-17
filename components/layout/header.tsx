import MenuToggle from "./toggle";
import MainMenu from "./menu";
import Partner from "./partner";
import StartFree from "./start";
import Avatar from "@/components/avatar";
import Brand from "@/components/brand";
import { MenuProvider } from "./provider";
import { auth } from "@/lib/auth";
import { Link } from "@/locales/navigation";

export default async function MainHeader() {
    const session = await auth();
    const menuItems: { name: string; href: string; }[] = [
        { name: 'Home', href: '/' },
        { name: 'Cases', href: '/student-cases' },
        { name: 'Insights', href: '/insights' },
        { name: 'About', href: '/about-us' },
    ];

    return (
        <MenuProvider>
            <Partner />
            <div className="h-16 lg:h-18 flex items-center justify-between gap-4 page">
                <Brand alwayShowName />
                <MainMenu items={menuItems} />
                <MenuToggle className="md:hidden" />
                {session?.user
                    ? <Link
                        href="/dashboard"
                        prefetch={false}
                        className="hidden md:flex items-center gap-2 rounded-full border border-border py-1 pl-1 pr-3 text-sm font-medium transition-colors hover:bg-shadow"
                    >
                        <Avatar name={session.user.name || session.user.email || 'G'} 
                            src={session.user.image} 
                            className="size-7" 
                        />
                        <span className="max-w-24 truncate">
                            {session.user.name}
                        </span>
                    </Link>
                    : <StartFree href="/login">Start Free</StartFree>
                }
            </div>
        </MenuProvider>
    );
}