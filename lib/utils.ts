import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function zeroPad(value: number) {
    return value < 10 ? `0${value}` : value;
}

export function hexToRgba(hexColor: string, alpha: number = 1) {
    let color = hexColor.slice(1);
    let rgba = [
        parseInt(color.slice(0, 2), 16),
        parseInt(color.slice(2, 4), 16),
        parseInt(color.slice(4, 6), 16),
        alpha
    ];
    return `rgba(${rgba.join()})`
};

export function stringToInt(str: string, max: number) {
    let hash = 0;

    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
    }

    return Math.abs(hash) % (max + 1);
}

export function safeNextPath(value: string | null | undefined, fallback: string): string {
    if (!value) return fallback;
    if (!value.startsWith('/') || value.startsWith('//')) return fallback;
    return value;
}

export function trimmed(value: FormDataEntryValue | null | undefined): string {
    return typeof value === 'string' ? value.trim() : '';
}

export const cdnUrl = (key: string): string => {
    if (key.startsWith('http') || key.startsWith('blob')) {
        return key;
    }

    const url = new URL(key, process.env.NEXT_PUBLIC_CDN_URL);
    return url.toString();
}