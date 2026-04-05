const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

/**
 * Returns metadata for a given month.
 */
export function getMonthData(year, month) {
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    return {
        firstDay,
        totalDays,
        monthName: MONTH_NAMES[month],
        year
    };
}

/**
 * Formats a date as YYYY-MM-DD.
 */
export function formatDate(year, month, day) {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
}

/**
 * Parses a YYYY-MM-DD string into { year, month (0-indexed), day }.
 */
export function parseDate(dateString) {
    const [year, month, day] = dateString.split('-').map(Number);
    return { year, month: month - 1, day };
}

/**
 * Returns today's date components.
 */
export function getToday() {
    const now = new Date();
    return {
        year: now.getFullYear(),
        month: now.getMonth(),
        day: now.getDate()
    };
}
