/**
 * Escapes HTML entities to prevent XSS.
 */
export function sanitizeInput(str) {
    if (typeof str !== 'string') return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/**
 * Validates event data. Returns { valid: boolean, errors: string[] }.
 */
export function validateEvent(data) {
    const errors = [];

    // Title: required, max 100 chars
    if (!data.title || data.title.trim().length === 0) {
        errors.push('Title is required.');
    } else if (data.title.trim().length > 100) {
        errors.push('Title must be 100 characters or less.');
    }

    // Date: required, valid YYYY-MM-DD
    if (!data.date) {
        errors.push('Date is required.');
    } else if (!isValidDate(data.date)) {
        errors.push('Date must be a valid date (YYYY-MM-DD).');
    }

    // Time: optional, but if provided must be HH:MM
    if (data.time && data.time.trim().length > 0) {
        if (!/^\d{2}:\d{2}$/.test(data.time.trim())) {
            errors.push('Time must be in HH:MM format.');
        } else {
            const [h, m] = data.time.trim().split(':').map(Number);
            if (h < 0 || h > 23 || m < 0 || m > 59) {
                errors.push('Time must be a valid time (00:00 - 23:59).');
            }
        }
    }

    // Description: optional, max 500 chars
    if (data.description && data.description.length > 500) {
        errors.push('Description must be 500 characters or less.');
    }

    return { valid: errors.length === 0, errors };
}

/**
 * Checks if a YYYY-MM-DD string represents a real calendar date.
 */
function isValidDate(dateStr) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return (
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day
    );
}
