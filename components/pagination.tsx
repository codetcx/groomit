import { cn } from "@/lib/utils";
import { Link } from "@/locales/navigation";
import SvgIcon from "./svg-icon";

interface Props {
    page?: number;
    pageSize?: number;
    total?: number;
    className?: string;
    prevText?: string;
    nextText?: string;
    showPages?: number;
}

export default function Pagination({
    className,
    page = 1,
    pageSize = 10,
    total = 0,
    prevText = 'Previous',
    nextText = 'Next',
    showPages = 5,
}: Props) {
    const totalPage = Math.ceil(total / pageSize);
    if (totalPage <= 1) return null;

    const pages: number[] = [];
    const frontCount = Math.min(showPages, totalPage);
    const half = Math.floor(showPages / 2);

    for (let i = 0; i < frontCount; i++) {
        if (page > half && page <= totalPage - half) {
            pages.push(page + i - half);
        } else if (page <= half) {
            pages.push(i + 1);
        } else {
            pages.push(totalPage - frontCount + i + 1)
        }
    }

    return (
        <nav aria-label="pagination" className={className}>
            <ul className="flex justify-center items-center gap-1 font-medium">
                {page > 1 && <li>
                    <PageArrow
                        href={`?page=${page - 1}`} 
                        prev 
                        text={prevText}
                    />
                </li>}
                {pages.map(p => <li key={p}>
                    <PageNumber
                        href={`?page=${p}`}
                        page={p} 
                        current={p === page}
                    />
                </li>)}
                {pages[pages.length - 1] < totalPage && <li>
                    <PageEllipsis />
                </li>}
                {page < totalPage && <li>
                    <PageArrow 
                        href={`?page=${page + 1}`} 
                        text={nextText} 
                    />
                </li>}
            </ul>
        </nav>
    )
}

function PageNumber({ href, page, current = false }: {
    href: string;
    page: number;
    current?: boolean;
}) {
    return (
        <Link
            href={href}
            aria-current="page"
            className={cn(
                "inline-block leading-7 rounded-lg min-w-7 text-center px-2 border border-transparent",
                current ? 'border-input dark:bg-input/30' : 'hover:bg-muted'
            )}
        >
            {page}
        </Link>
    );
}

function PageArrow({ href, prev = false, text }: {
    href: string;
    prev?: boolean;
    text: string;
}) {
    return (
        <Link
            href={href}
            className={cn("flex items-center gap-1 h-8 px-2 rounded-lg font-medium hover:bg-muted", !prev && 'flex-row-reverse')}
            aria-label={prev ? 'Go to the previous page' : 'Go to the next page'}
        >
            <SvgIcon
                name="icon-down"
                className={cn("size-4", prev ? 'rotate-90' : '-rotate-90')}
            />
            <span>{text}</span>
        </Link>
    );
}

function PageEllipsis() {
    return (
        <span aria-hidden className="px-1">
            <SvgIcon name="icon-dot" />
            <span className="sr-only">More pages</span>
        </span>
    )
}