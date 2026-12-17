export default function SvgIcon({ name, className = 'size-4' }: {
    name: string;
    className?: string;
}) {
    return (
        <svg
            className={className}
            fill="currentColor"
            aria-hidden={true}
            focusable={false}
        >
            <use href={`#${name}`} />
        </svg>
    );
}