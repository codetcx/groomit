import { Prisma } from "@/prisma/generated/client";
import type { 
    Shop,
    Groomer
} from "@/prisma/generated/browser";

export enum UserStatus {
    DELETED = -1,
    BLOCKED = 0,
    NORMAL = 1
}

export const userSelect = {
    id: true,
    name: true,
    email: true,
    emailVerified: true,
    image: true,
    phone: true,
    createdAt: true
} as const;

export type UserDTO = Prisma.UserGetPayload<{ select: typeof userSelect }>;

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

export type GroomerDTO = Omit<Groomer, 'shopId'>;

export const groomerSelect = {
    id: true,
    name: true,
    image: true,
    phone: true,
    email: true
} as const;

export type GroomerBase = Prisma.GroomerGetPayload<{ select: typeof groomerSelect }>;