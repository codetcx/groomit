import { stringToInt, zeroPad } from "@/lib/utils";

const ThemeColors: {foreground: string, background: string, border: string}[] = [
    {foreground: '#0d6da0', background: '#caefff', border: '#3499d1'},
    {foreground: '#7f2972', background: '#f9dffa', border: '#bf75c4'},
    {foreground: '#573e78', background: '#d1cbe7', border: '#4200a8'},
    {foreground: '#8e643c', background: '#efe6dd', border: '#9f836e'},
    {foreground: '#168a1d', background: '#ddfbc5', border: '#41b73d'},
    {foreground: '#a67818', background: '#fff6c5', border: '#e5cb5a'},
];

export function getColors(id: string) {
    const idx = stringToInt(id, ThemeColors.length - 1);
    return ThemeColors[idx];
}

export function calculateDateTop(date: Date) {
    const minute = date.getHours() * 60 + date.getMinutes();
    return minute / 30 * 128;
}

export const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });
}

export function getBookingInfo(startAt: Date, endAt: Date) {
    const startTop = calculateDateTop(startAt);
    const endTop = calculateDateTop(endAt);
    const height = endTop - startTop;

    return {
        startTime: formatTime(startAt),
        endTime: formatTime(endAt),
        top: startTop,
        height
    };
}

export function isSameDay(date1: Date, date2: Date) {
    return date1.getFullYear() === date2.getFullYear() 
        && date1.getMonth() === date2.getMonth() 
        && date1.getDate() === date2.getDate();
}