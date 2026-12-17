import clsx from "clsx";
import { MonthNames } from "./helper";

export default function MonthViews({ locale = 'en', value, onSelect }: {
    locale: string;
    value?: Date;
    onSelect?: (month: number) => void;
}) {
    const names = MonthNames[locale] || MonthNames['en'];

    return (
        <div className="grid grid-cols-3 gap-x-2 gap-y-4 text-center pt-4">
            {[...Array(12)].map((_, idx) => <span
                key={idx}
                className={clsx(
                    "h-8 leading-8 rounded-lg cursor-pointer",
                    value?.getMonth() === idx ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                )}
                onClick={() => onSelect?.(idx)}
                aria-label={names[idx]}
            >
                {names[idx]}
            </span>)}
        </div>
    );
}