import { initCalendar, renderCalendar } from '../calendar/calendar.js';
import { initModal, openModal } from '../modal/modal.js';

/**
 * App entry point - wires all modules together.
 */
function init() {
    initCalendar({
        onDayClick: (dateStr) => openModal(dateStr),
        onEventClick: (dateStr, event) => openModal(dateStr, event)
    });

    initModal({
        onSave: () => renderCalendar()
    });
}

document.addEventListener('DOMContentLoaded', init);
