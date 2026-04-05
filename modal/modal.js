import { validateEvent } from '../validation/validation.js';
import { saveEvent, deleteEvent, moveEvent } from '../storage/storage.js';

let currentEditEvent = null;
let currentEditDate = null;
let onSaveCallback = null;

const modal = document.getElementById('event-modal');
const form = document.getElementById('event-form');
const titleInput = document.getElementById('event-title');
const dateInput = document.getElementById('event-date');
const timeInput = document.getElementById('event-time');
const descInput = document.getElementById('event-description');
const errorsDiv = document.getElementById('form-errors');
const deleteBtn = document.getElementById('delete-event-btn');
const modalTitle = document.getElementById('modal-title');

/**
 * Initializes modal event listeners.
 */
export function initModal(callbacks) {
    onSaveCallback = callbacks.onSave;

    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('cancel-btn').addEventListener('click', closeModal);

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

    // Save handler
    form.addEventListener('submit', handleSave);

    // Delete handler
    deleteBtn.addEventListener('click', handleDelete);
}

/**
 * Opens the modal for adding or editing an event.
 */
export function openModal(dateStr, existingEvent = null) {
    currentEditEvent = existingEvent;
    currentEditDate = existingEvent ? existingEvent.date : dateStr;

    // Reset form
    form.reset();
    hideErrors();

    if (existingEvent) {
        modalTitle.textContent = 'Edit Event';
        titleInput.value = existingEvent.title;
        dateInput.value = existingEvent.date;
        timeInput.value = existingEvent.time || '';
        descInput.value = existingEvent.description || '';
        deleteBtn.hidden = false;
    } else {
        modalTitle.textContent = 'Add Event';
        dateInput.value = dateStr;
        deleteBtn.hidden = true;
    }

    modal.hidden = false;
    titleInput.focus();
}

/**
 * Closes the modal and resets state.
 */
export function closeModal() {
    modal.hidden = true;
    currentEditEvent = null;
    currentEditDate = null;
    form.reset();
    hideErrors();
}

/**
 * Handles form submission (save).
 */
function handleSave(e) {
    e.preventDefault();

    const data = {
        title: titleInput.value,
        date: dateInput.value,
        time: timeInput.value,
        description: descInput.value
    };

    const result = validateEvent(data);
    if (!result.valid) {
        showErrors(result.errors);
        return;
    }

    if (currentEditEvent) {
        // Editing: check if date changed
        if (currentEditDate !== data.date) {
            moveEvent(currentEditDate, currentEditEvent.id, data);
        } else {
            saveEvent({ ...data, id: currentEditEvent.id });
        }
    } else {
        saveEvent(data);
    }

    closeModal();
    if (onSaveCallback) onSaveCallback();
}

/**
 * Handles event deletion.
 */
function handleDelete() {
    if (!currentEditEvent) return;
    if (!confirm('Delete this event?')) return;

    deleteEvent(currentEditDate, currentEditEvent.id);
    closeModal();
    if (onSaveCallback) onSaveCallback();
}

function showErrors(errors) {
    errorsDiv.hidden = false;
    errorsDiv.innerHTML = '<ul>' + errors.map(e => `<li>${e}</li>`).join('') + '</ul>';
}

function hideErrors() {
    errorsDiv.hidden = true;
    errorsDiv.innerHTML = '';
}
