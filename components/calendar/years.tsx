import clsx from "clsx";

export default function YearViews({ current, value, onSelect }: {
    current: Date;
    value?: Date;
    onSelect?: (year: number) => void;
}) {
    const currentYear = current.getFullYear();
    const years = Array.from({ length: 20 }, (_, index) => currentYear - (20 - index - 1));

    return (
        <div className="grid grid-cols-4 gap-x-2 gap-y-3 text-center">
            {years.map(year => <span
                key={year}
                className={clsx(
                    "h-8 leading-8 rounded-lg cursor-pointer",
                    value?.getFullYear() === year ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                )}
                onClick={() => onSelect?.(year)}
                aria-label={`${year}`}
            >
                {year}
            </span>)}
        </div>
    );
}