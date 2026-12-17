'use client'

import { BookingBase } from "@/lib/schema";
import { getColors, getBookingInfo } from "./helper";
import { cn } from "@/lib/utils";

export default function Bookings({ items, className, onClick }: { 
    items: BookingBase[]; 
    className?: string;
    onClick?: (item: BookingBase) => void;
}) {

    return (
        <div className={cn("shrink-0 relative border-r border-border last:border-0 text-xs text-black", className)}>
            {items.map((item) => {
                const colors = getColors(item.id);

                const { top, height, startTime } = getBookingInfo(item.startAt, item.endAt);

                return (
                    <div onClick={() => onClick?.(item)}
                        className="w-[calc(100%-5px)] rounded-sm absolute left-0 p-2 overflow-hidden cursor-pointer border-l-4 hover:opacity-70"
                        key={item.id}
                        style={{
                            height: `${height}px`,
                            top: `${top}px`,
                            background: colors.background,
                            color: colors.foreground,
                            borderColor: colors.border,
                        }}
                    >
                        <span className="text-[0.68rem]">{ startTime}</span>
                        <p className="font-medium">{item.userName}</p>
                        <p>{item.serviceName}</p>
                    </div>
                );
            })}
        </div>
    );
}