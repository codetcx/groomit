'use client'

import { useCallback, useEffect, useState } from "react";
import { calculateDateTop, isSameDay, formatTime } from "./helper";
import { useDragScroll } from "@/hooks/drag-scroll";
import { GroomerBase, BookingBase } from "@/lib/schema";
import clsx from "clsx";
import Avatar from "@/components/avatar";
import Bookings from "./booking";
import { useInterval } from "@/hooks/interval";

export default function Calendar({ date, groomers, bookings }: {
    date: Date;
    groomers: GroomerBase[];
    bookings: BookingBase[];
}) {
    const {ref, isDragging} = useDragScroll<HTMLDivElement>();
    const [sameDay, setSameDay] = useState<boolean>(false);
    const [currentPos, setCurrentPos] = useState<number>(0);
    const [currentTime, setCurrentTime] = useState<string>('');

    const resetPosition = useCallback(() => {
        const now = new Date();
        setSameDay(isSameDay(now, date));

        const currentTop = calculateDateTop(now);
        ref.current?.scrollTo({ top: currentTop - 100 });

        setCurrentPos(calculateDateTop(now));
        setCurrentTime(formatTime(now));
    }, [date]);

    useInterval(() => resetPosition(), 60000);

    useEffect(() => {
        resetPosition();
    }, []);

    return (
        <div ref={ref} className={clsx("bg-background border border-border h-200 select-none no-scrollbar overflow-auto [--time-axis-width:80px] overscroll-contain", isDragging ? 'cursor-grabbing' : 'cursor-grab')}>
            <div className="relative min-w-max">
                <div className="sticky top-0 z-30 flex items-stretch bg-background shadow-sm">
                    <div className="sticky left-0 z-40 bg-background w-(--time-axis-width) shrink-0 border-r border-border" />
                    <div className="flex flex-1 text-center">
                        {groomers.map(groomer => <div
                            key={groomer.id}
                            className="shrink-0 flex flex-col items-center gap-1 p-3 w-40"
                        >
                            <Avatar name={groomer.name} src={groomer.image} className="size-10 rounded-2xl" />
                            <p className="truncate break-keep w-full font-medium">
                                { groomer.name }
                            </p>
                        </div>)}
                    </div>
                </div>
                <div className="flex items-stretch">
                    <div className="w-(--time-axis-width) shrink-0 border-r border-border bg-background sticky left-0 z-20">
                        <ul className="text-[0.68rem] text-muted-foreground font-medium leading-none time-line bg-position-[72px_0]">
                            {[...Array(24)].map((_, idx) => <li
                                key={idx}
                                className="h-64 relative"
                            >
                                {idx < 23 && <span className="absolute -bottom-1 right-3">
                                    {`${idx % 12 + 1} ${idx > 10 ? 'PM' : 'AM'}`}
                                </span>}
                            </li>)}
                        </ul>
                        <div 
                            className="absolute right-0 text-[0.6rem] h-4 leading-4 -mt-2 bg-primary text-background px-1 rounded-l-sm [clip-path:polygon(0%_0%,calc(100%-8px)_0%,100%_50%,calc(100%-8px)_100%,0%_100%)] pr-3"
                            style={{ top: `${currentPos}px` }}
                        >
                            {currentTime}
                        </div>
                    </div>
                    <div className="relative flex-1 time-line flex">
                        {groomers.map(groomer => {
                            const items = bookings.filter(x => x.groomerId === groomer.id);
                            return <Bookings
                                key={groomer.id}
                                items={items}
                                className="w-40"
                            />
                        })}
                        {sameDay && <div 
                            className="absolute w-full h-0.5 bg-primary -mt-px" style={{ top: `${currentPos}px` }} 
                        />}
                    </div>
                </div>
            </div>
        </div>
    );
}
