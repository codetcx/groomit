'use client'

import { cn } from "@/lib/utils";
import { useCallback, useEffect, useState } from "react";
import { getFormattedDate } from "./helper";
import SvgIcon from "@/components/svg-icon";
import DaysView from "./days";
import MonthViews from "./months";
import YearViews from "./years";

interface Props {
    locale?: string;
    value?: Date;
    disabledPick?: boolean;
    className?: string;
    onSelected?: (date: Date) => void; 
    disabledDate?: (date: Date) => boolean;
}

export default function Calendar({ 
    value, 
    disabledPick = false,
    locale = 'en', 
    className,
    onSelected,
    disabledDate
}: Props) {
    const [current, setCurrent] = useState<Date>(new Date(value ?? Date.now()));
    const [views, setViews] = useState<'months' | 'days' | 'years'>('days');

    const handleMonth = useCallback((month: number) => {
        setCurrent(prev => new Date(prev.setMonth(month)));
    }, []);

    const handleYear = useCallback((year: number) => {
        if (year < 2000 || year > 3000)
            return;
        setCurrent(prev => new Date(prev.setFullYear(year)));
    }, []);

    useEffect(() => {
        if (value) {
            setCurrent(new Date(value));
        }
    }, [value]);

    return (
        <div className={cn(
            "w-60 h-72 bg-background p-2.5 rounded-md border border-border select-none",
            className
        )}>
            <div className="flex items-center gap-1 pb-4 pt-1">
                <div className="flex-1 break-keep whitespace-nowrap">
                    <span
                        className={cn(
                            "inline-block font-medium leading-7 px-2 rounded-md",
                            !disabledPick && views !== 'years' && 'cursor-pointer hover:bg-muted'
                        )}
                        onClick={() => {
                            if (disabledPick || views === 'years') {
                                return;
                            }

                            setViews(prev => prev === 'days' ? 'months' : 'years');
                        }}
                    >
                        { views === 'days'
                            ? getFormattedDate(locale, current, { month: "long", year: "numeric" })
                            : (views === 'months'
                                ? current.getFullYear()
                                : `${current.getFullYear() - 19} - ${current.getFullYear()}`
                            )
                        }
                    </span>
                </div>
                <ArrowBtn
                    prev 
                    disabled={views === 'months'}
                    onClick={() => {
                        if (views === 'years') {
                            handleYear(current.getFullYear() - 20);
                        } else if (views === 'days') {
                            handleMonth(current.getMonth() - 1);
                        }
                    }}
                />
                <ArrowBtn
                    disabled={views === 'months'}
                    onClick={() => {
                        if (views === 'years') {
                            handleYear(current.getFullYear() + 20);
                        } else if (views === 'days') {
                            handleMonth(current.getMonth() + 1);
                        }
                    }}
                />
            </div>
            {views === 'days' && <DaysView
                locale={locale}
                current={current}
                value={value} 
                disabledDate={disabledDate}
                onSelect={(date) => {
                    onSelected?.(date);
                }}
            />}
            {views === 'months' && <MonthViews
                locale={locale}
                value={value}
                onSelect={(month) => {
                    handleMonth(month);
                    setViews('days');
                }}
            />}
            {views === 'years' && <YearViews
                current={current}
                value={value}
                onSelect={(year) => {
                    handleYear(year);
                    setViews('months');
                }}
            />}
        </div>
    );
}

const ArrowBtn = ({ prev, disabled = false, onClick }: { 
    prev?: boolean; 
    disabled?: boolean; 
    onClick?:() => void; 
}) => {
    return (
        <div
            className={cn(
                "size-7 rounded-md flex items-center justify-center",
                disabled ? 'text-muted-foreground opacity-40' : 'cursor-pointer hover:bg-muted'
            )}
            aria-label={prev ? 'Go to the Previous Month' : 'Go to the next month'}
            onClick={onClick}
        >
            <SvgIcon name="icon-down" className={cn('size-4.5', prev ? 'rotate-90' : '-rotate-90')} />
        </div>
    );
}