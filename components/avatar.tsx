import { cn } from '@/lib/utils';
import { initials } from '@/lib/format';

const palettes = [
    'bg-[#FBE7DA] text-[#8A3A1B]',
    'bg-[#E8E3F6] text-[#4A357A]',
    'bg-[#DDEFE3] text-[#245A38]',
    'bg-[#F7E7C7] text-[#74531A]',
    'bg-[#DDEBF7] text-[#1F4F73]',
    'bg-[#F6DEE6] text-[#7C2D4A]',
];

function palette(name: string): string {
    let hash = 0;
    for (let index = 0; index < name.length; index++) {
        hash = name.charCodeAt(index) + ((hash << 5) - hash);
    }
    return palettes[Math.abs(hash) % palettes.length];
}

export default function Avatar({
    name,
    src,
    className,
    rounded = 'rounded-full',
}: {
    name: string;
    src?: string | null;
    className?: string;
    rounded?: string;
}) {
    if (src) {
        return (
            <span className={cn('relative block size-10 overflow-hidden bg-shadow', rounded, className)}>
                <img src={src} alt={name} className="size-full object-cover" loading="lazy" />
            </span>
        );
    }

    return (
        <span
            className={cn(
                'flex size-10 select-none items-center justify-center text-sm font-semibold',
                rounded,
                palette(name || '?'),
                className,
            )}
            aria-hidden="true"
        >
            {initials(name || '?')}
        </span>
    );
}
