import { Link } from "@/locales/navigation";
import { cn } from "@/lib/utils";
import Logo from "@/components/logo";

export default function Brand({ alwayShowName = false, className, size }: { 
    alwayShowName?: boolean; 
    className?: string;
    size?: string;
}) {
    return (
        <Link
            href="/"
            className={cn('flex items-center gap-3 text-xl sm:text-2xl', className)}
            prefetch={false}
        >
            <Logo className={cn("size-10 sm:size-11", size)} />
            <span className={cn("uppercase font-momo leading-none", !alwayShowName && "hidden sm:block")}>
                Groomit    
            </span>
        </Link>
    );
}