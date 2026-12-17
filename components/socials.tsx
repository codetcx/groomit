import SvgIcon from "@/components/svg-icon";
import { cn } from "@/lib/utils";
import Link from "next/link";

const Links: { icon: string; href: string; }[] = [
    { icon: 'icon-x', href: 'https://www.x.com' },
    { icon: 'icon-linkedin', href: 'https://www.linkin.com' },
    { icon: 'icon-inst', href: 'https://www.instagram.com' },
    { icon: 'icon-facebook', href: 'https://www.facebook.com' }
];

export default function Socials({ className }: { className?: string; }) {

    return (
        <ul className="flex items-center gap-3">
            {Links.map((x, idx) => <li key={idx}>
                <Link
                    href={x.href}
                    target="_blank"
                    rel="nofollow noopener noreferrer sponsored"
                    prefetch={false}
                    className={cn("flex items-center justify-center", className)}
                >
                    <SvgIcon name={x.icon} className="size-6" />
                </Link>
            </li>)}
        </ul>
    );
}
