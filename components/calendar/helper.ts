const zeroPad = (num: number) => {
    return num < 10 ? `0${num}` : num;
}

const formatDate = (date: Date) => {
    const y = date.getFullYear();
    const m = date.getMonth() + 1;
    const d = date.getDate();
    return `${y}-${zeroPad(m)}-${zeroPad(d)}`;
}

const addDays = (date: number, amount: number): number => {
    const newDate = new Date(date)
    return newDate.setDate(newDate.getDate() + amount)
}

const dayDiff = (day: number, from: number): number => {
    return (day - from + 7) % 7
}

const dayOfTheWeekOf = (baseDate: number, dayOfWeek: number, weekStart: number = 0): number => {
    const baseDay = new Date(baseDate).getDay()
    return addDays(baseDate, dayDiff(dayOfWeek, weekStart) - dayDiff(baseDay, weekStart))
}

const getFormattedDate = (language: string, date: Date | number, options?: Intl.DateTimeFormatOptions | null | undefined): string => {
    let defaultOptions: Intl.DateTimeFormatOptions = {
        day: "numeric",
        month: "long",
        year: "numeric",
    }
    
    if (options) defaultOptions = options

    return new Intl.DateTimeFormat(language, defaultOptions).format(date)
}

const isSameDay = (date1: Date, date2: Date): boolean => {
    return date1.getFullYear() === date2.getFullYear()
        && date1.getMonth() === date2.getMonth()
        && date1.getDate() === date2.getDate();
}

const WeekNames: { [key: string]: string[] } = {
    zh: ['日', '一', '二', '三', '四', '五', '六'],
    en: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'St']
}

const MonthNames: { [key: string]: string[] } = {
    zh: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'],
    en: ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.']
}

export {
    zeroPad,
    formatDate,
    addDays,
    dayDiff,
    dayOfTheWeekOf,
    getFormattedDate,
    isSameDay,
    WeekNames,
    MonthNames
}