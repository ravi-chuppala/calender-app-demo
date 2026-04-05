import { sanitizeInput } from '../validation/validation.js';

const STORAGE_KEY = 'calendarEvents';

/**
 * Reads all events from localStorage.
 * Returns an object keyed by date string (YYYY-MM-DD), each value is an array of events.
 */
export function getEvents() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {};
        return parsed;
    } catch {
        return {};
    }
}

/**
 * Returns all events for a specific date.
 */
export function getAllEventsForDate(date) {
    const events = getEvents();
    return events[date] || [];
}

/**
 * Saves (adds or updates) an event.
 * event shape: { id?, date, title, description, time }
 */
export function saveEvent(event) {
    const events = getEvents();
    const sanitized = {
        id: event.id || Date.now().toString(36),
        date: event.date,
        title: sanitizeInput(event.title.trim()),
        description: sanitizeInput((event.description || '').trim()),
        time: (event.time || '').trim()
    };

    if (!events[sanitized.date]) {
        events[sanitized.date] = [];
    }

    // Update existing or add new
    const idx = events[sanitized.date].findIndex(e => e.id === sanitized.id);
    if (idx >= 0) {
        // If date changed, remove from old date first
        events[sanitized.date][idx] = sanitized;
    } else {
        events[sanitized.date].push(sanitized);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    return sanitized;
}

/**
 * Moves an event if the date changed during edit.
 */
export function moveEvent(oldDate, eventId, newEventData) {
    const events = getEvents();
    // Remove from old date
    if (events[oldDate]) {
        events[oldDate] = events[oldDate].filter(e => e.id !== eventId);
        if (events[oldDate].length === 0) delete events[oldDate];
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    // Save to new date
    return saveEvent({ ...newEventData, id: eventId });
}

/**
 * Deletes an event by date and ID.
 */
export function deleteEvent(date, eventId) {
    const events = getEvents();
    if (!events[date]) return;
    events[date] = events[date].filter(e => e.id !== eventId);
    if (events[date].length === 0) delete events[date];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}
