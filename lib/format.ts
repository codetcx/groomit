export function formatDate(
    value: string | number | Date,
    locale: string,
    timeZone: string,
    options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }
): string {
    const date = value instanceof Date ? value : new Date(value);
    return new Intl.DateTimeFormat(locale, { ...options, timeZone }).format(date);
}

export function formatTime(
    value: string | number | Date,
    locale: string,
    timeZone: string,
    options: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit' }
): string {
    const date = value instanceof Date ? value : new Date(value);
    return new Intl.DateTimeFormat(locale, { ...options, timeZone }).format(date);
}

export function formatDateTime(
    value: string | number | Date,
    locale: string,
    timeZone: string,
    options: Intl.DateTimeFormatOptions = { dateStyle: 'medium', timeStyle: 'short' }
): string {
    return formatDate(value, locale, timeZone, options);
}

export function formatDateOnly(date: string, locale: string): string {
    return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`));
}

export function formatShortDate(date: string, locale: string): string {
    return new Intl.DateTimeFormat(locale, {
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`));
}

export function formatWeekday(date: string, locale: string, style: 'long' | 'short' = 'short'): string {
    return new Intl.DateTimeFormat(locale, {
        weekday: style,
        timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`));
}

export function formatCurrency(
    amount: number,
    currency: string,
    locale: string
): string {
    try {
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: currency || 'USD',
            maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
        }).format(amount);
    } catch {
        return `${currency} ${amount.toFixed(2)}`;
    }
}

export function formatDateValue(language: string, date: Date | number, options?: Intl.DateTimeFormatOptions | null | undefined) {
    let defaultOptions: Intl.DateTimeFormatOptions = {
        day: "numeric",
        month: "long",
        year: "numeric",
    }

    if (options) defaultOptions = options

    return new Intl.DateTimeFormat(language, defaultOptions).format(date)
}

export function initials(name: string): string {
    const trimmed = name.trim();
    if (!trimmed) return '?';
    const words = trimmed.split(/\s+/);
    if (words.length === 1) {
        return words[0].slice(0, 2).toUpperCase();
    }
    return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}
