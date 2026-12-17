import { BookingBase, GroomerBase } from "@/lib/schema";
import Calendar from "./calendar";
import { BookingStatus } from "@/prisma/generated/enums";

export default function CalendarPage({ params }: {
    params: Promise<{ locale: string }>;
}) {

    const searchDate = new Date();

    const groomers: GroomerBase[] = [
        { id: 'groomer-id-1', name: 'David', image: null, phone: null, email: null },
        { id: 'groomer-id-2', name: 'Lucy', image: null, phone: null, email: null },
        { id: 'groomer-id-3', name: 'Mr Ben', image: null, phone: null, email: null },
        { id: 'groomer-id-4', name: 'Lily', image: null, phone: null, email: null },
        { id: 'groomer-id-5', name: 'Andrew', image: null, phone: null, email: null },
        { id: 'groomer-id-6', name: 'Phi Doc', image: null, phone: null, email: null },
        { id: 'groomer-id-7', name: 'Macro Wang', image: null, phone: null, email: null },
    ];

    const bookings: BookingBase[] = [
        { 
            id: 'booking-id-1', 
            groomerId: 'groomer-id-1', 
            userId: 'customer-id-1',
            userName: 'Lick liu', 
            serviceName: 'Cut Hair', 
            startAt: new Date('2026-12-17T02:00:00Z'),
            endAt: new Date('2026-12-17T02:30:00Z'),
            status: BookingStatus.PENDING
        },
        { 
            id: 'booking-id-2', 
            groomerId: 'groomer-id-1', 
            userId: 'customer-id-3',
            userName: 'Judy', 
            serviceName: 'Cut Hair', 
            startAt: new Date('2026-12-17T02:30:00Z'),
            endAt: new Date('2026-12-17T03:00:00Z'),
            status: BookingStatus.PENDING
        }
    ];

    return (
        <>
            <Calendar date={searchDate} bookings={bookings} groomers={groomers} />
        </>
    );
}