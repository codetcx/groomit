import { BookingBase, GroomerBase } from "@/lib/schema";
import { BookingStatus } from "@/prisma/generated/enums";
import { Link } from "@/locales/navigation";
import { formatDateValue } from "@/lib/format";
import SvgIcon from "@/components/svg-icon";
import PageHeader from "@/components/page-header";
import Calendar from "./calendar";

export default async function CalendarPage({ params }: {
    params: Promise<{ locale: string }>;
}) {

    const { locale } = await params;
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
            <PageHeader
                eyebrow="Groomit"
                title="预约日历"
                actions={
                    <Link
                        href="/bookings"
                        prefetch={false}
                        className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        <SvgIcon name="icon-clock" className="size-4" />
                        预约管理
                    </Link>
                }
            />
            <section className="border border-border bg-background rounded-xl overflow-hidden">
                <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                    <div className="flex items-center gap-2">
                        <Link href={`?date=`}
                            className="flex size-8 items-center justify-center rounded-lg border border-border transition-colors hover:bg-secondary"
                        >
                            <SvgIcon name="icon-down" className="size-4.5 rotate-90" />
                        </Link>
                        <Link href={`?date=`}
                            className="flex size-8 items-center justify-center rounded-lg border border-border transition-colors hover:bg-secondary"
                        >
                            <SvgIcon name="icon-down" className="size-4.5 -rotate-90" />
                        </Link>
                        <div className="ml-1">
                            <p className="text-sm font-semibold">
                                {formatDateValue(locale, searchDate)}
                            </p>
                            <p className="text-[0.7rem] text-muted-foreground">
                                {`共 ${bookings.length} 笔预约`}
                            </p>
                        </div>
                    </div>
                    <div className="flex">

                    </div>
                </div>
                <Calendar date={searchDate} bookings={bookings} groomers={groomers} />
            </section>
        </>
    );
}