import { addDays, dayOfTheWeekOf, WeekNames, isSameDay, getFormattedDate } from "./helper";
import { cn } from "@/lib/utils";

export default function DaysView({ locale, value, current, onSelect, disabledDate }: {
    locale: string;
    value?: Date;
    current: Date;
    onSelect?: (date: Date) => void;
    disabledDate?: (date: Date) => boolean;
}) {
    const firstDate = new Date(current.getFullYear(), current.getMonth(), 1);
    const start = dayOfTheWeekOf(firstDate.setHours(0), 0);
    const today = new Date();

    return (
        <div className="grid grid-cols-7 gap-1 text-center">
            {(WeekNames[locale] || WeekNames['en']).map(x => <span
                key={x}
                className="size-7 text-muted-foreground text-xs"
            >
                {x}
            </span>)}
            {[...Array(42)].map((_date, index) => {
                const d = new Date(addDays(start, index));
                const disabled = disabledDate?.(d);
                return (
                    <span
                        key={index}
                        className={cn(
                            "size-7 rounded-lg leading-7", 
                            d.getMonth() !== firstDate.getMonth()
                                ? 'text-muted-foreground'
                                : 'font-medium',
                            value && isSameDay(value, d) 
                                ? 'text-primary-foreground bg-primary ring-3 ring-primary/30' 
                                : (isSameDay(d, today) 
                                    ? 'bg-muted' 
                                    : !disabled && 'hover:bg-muted'
                                ),
                            disabled ? 'line-through' : 'cursor-pointer'
                        )}
                        aria-label={getFormattedDate(locale, d)}
                        onClick={() => onSelect?.(d)}
                    >
                        {d.getDate()}
                    </span>
                )
            })}
        </div>
    )
}