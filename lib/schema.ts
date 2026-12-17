import { Prisma } from "@/prisma/generated/client";
import type {
    Shop
} from "@/prisma/generated/browser";

export enum UserStatus {
    DELETED = -1,
    BLOCKED = 0,
    NORMAL = 1
}

export type ShopDTO = Omit<Shop, 'userId'>;

export const bookingSelect = {
    id: true,
    groomerId: true,
    userId: true,
    userName: true,
    serviceName: true,
    startAt: true,
    endAt: true,
    status: true
} as const;

export type BookingBase = Prisma.BookingGetPayload<{ select: typeof bookingSelect }>;

export const groomerSelect = {
    id: true,
    name: true,
    image: true,
    phone: true,
    email: true
} as const;

export type GroomerBase = Prisma.GroomerGetPayload<{ select: typeof groomerSelect }>;