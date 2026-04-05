import { getMonthData, formatDate, getToday } from '../utils/date-utils.js';
import { getAllEventsForDate } from '../storage/storage.js';
import { sanitizeInput } from '../validation/validation.js';

const MAX_VISIBLE_EVENTS = 2;

let currentYear;
let currentMonth;
let onDayClick = null;
let onEventClick = null;

/**
 * Initializes the calendar with callbacks.
 */
export function initCalendar(callbacks) {
    onDayClick = callbacks.onDayClick;
    onEventClick = callbacks.onEventClick;

    const today = getToday();
    currentYear = today.year;
    currentMonth = today.month;

    document.getElementById('prev-month').addEventListener('click', () => navigateMonth(-1));
    document.getElementById('next-month').addEventListener('click', () => navigateMonth(1));

    renderCalendar();
}

/**
 * Navigate by offset months and re-render.
 */
export function navigateMonth(offset) {
    currentMonth += offset;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    } else if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
}

/**
 * Renders the full month grid.
 */
export function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    const titleEl = document.getElementById('month-title');
    const monthData = getMonthData(currentYear, currentMonth);
    const today = getToday();

    titleEl.textContent = `${monthData.monthName} ${monthData.year}`;
    grid.innerHTML = '';

    // Previous month padding
    const prevMonthData = getMonthData(
        currentMonth === 0 ? currentYear - 1 : currentYear,
        currentMonth === 0 ? 11 : currentMonth - 1
    );
    for (let i = 0; i < monthData.firstDay; i++) {
        const dayNum = prevMonthData.totalDays - monthData.firstDay + 1 + i;
        const cell = createDayCell(dayNum, true);
        grid.appendChild(cell);
    }

    // Current month days
    for (let day = 1; day <= monthData.totalDays; day++) {
        const isToday = currentYear === today.year && currentMonth === today.month && day === today.day;
        const dateStr = formatDate(currentYear, currentMonth, day);
        const cell = createDayCell(day, false, isToday, dateStr);
        grid.appendChild(cell);
    }

    // Next month padding to fill the remaining row
    const totalCells = monthData.firstDay + monthData.totalDays;
    const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    for (let i = 1; i <= remaining; i++) {
        const cell = createDayCell(i, true);
        grid.appendChild(cell);
    }
}

/**
 * Creates a single day cell element.
 */
function createDayCell(dayNum, isEmpty, isToday = false, dateStr = null) {
    const cell = document.createElement('div');
    cell.className = 'day-cell';
    if (isEmpty) cell.classList.add('empty');
    if (isToday) cell.classList.add('today');

    const numEl = document.createElement('div');
    numEl.className = 'day-number';
    numEl.textContent = dayNum;
    cell.appendChild(numEl);

    // Add event indicators for non-empty cells
    if (!isEmpty && dateStr) {
        const events = getAllEventsForDate(dateStr);
        const visible = events.slice(0, MAX_VISIBLE_EVENTS);
        visible.forEach(event => {
            const indicator = document.createElement('div');
            indicator.className = 'event-indicator';
            indicator.textContent = event.time ? `${event.time} ${event.title}` : event.title;
            indicator.addEventListener('click', (e) => {
                e.stopPropagation();
                if (onEventClick) onEventClick(dateStr, event);
            });
            cell.appendChild(indicator);
        });

        if (events.length > MAX_VISIBLE_EVENTS) {
            const more = document.createElement('div');
            more.className = 'event-more';
            more.textContent = `+${events.length - MAX_VISIBLE_EVENTS} more`;
            cell.appendChild(more);
        }

        // Click on empty area of cell to add new event
        cell.addEventListener('click', () => {
            if (onDayClick) onDayClick(dateStr);
        });
    }

    return cell;
}
