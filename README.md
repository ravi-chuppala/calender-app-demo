# Calendar App (Month View)

A simple, lightweight calendar application built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools -- just open `index.html` in a browser.

## How to Run

```bash
# Option 1: Open directly
open index.html        # macOS
xdg-open index.html    # Linux

# Option 2: Use a local server (avoids ES module CORS issues)
python3 -m http.server 8000
# Then visit http://localhost:8000
```

## Features

- **Month View Grid** -- 7-column CSS Grid layout showing all days of the current month
- **Month Navigation** -- Previous/next buttons to browse months, with year rollover
- **Add Events** -- Click any day to open a modal and create an event
- **Edit Events** -- Click an existing event indicator to modify it
- **Delete Events** -- Remove events with confirmation dialog
- **Persistent Storage** -- Events stored in `localStorage` as JSON, survive page reloads
- **Validation** -- Required fields, date/time format checks, character limits
- **XSS Protection** -- All user input sanitized before storage and DOM rendering
- **Responsive Design** -- Desktop (full titles), tablet (compact), mobile (dot indicators)

## Architecture

### Directory Structure

```
calender_app_demo/
├── index.html                 # Entry point - loads all modules
├── css/
│   └── styles.css             # All styles: grid, modal, responsive
├── utils/
│   └── date-utils.js          # Pure date calculation functions
├── calendar/
│   └── calendar.js            # Month grid rendering and navigation
├── storage/
│   └── storage.js             # localStorage CRUD operations
├── validation/
│   └── validation.js          # Input validation and XSS sanitization
├── modal/
│   └── modal.js               # Add/edit event modal UI and handlers
├── events/
│   └── events.js              # App orchestrator - wires modules together
└── tasks/
    └── todo.md                # Development checklist
```

### Module Interaction

```
                    ┌──────────────┐
                    │  index.html  │
                    │  (entry)     │
                    └──────┬───────┘
                           │ loads
                    ┌──────▼───────┐
                    │  events.js   │
                    │ (orchestrator)│
                    └──┬───────┬───┘
              init     │       │    init
          ┌────────────┘       └─────────────┐
          ▼                                  ▼
   ┌──────────────┐                  ┌──────────────┐
   │ calendar.js  │                  │  modal.js    │
   │ (grid render)│                  │ (form UI)    │
   └──┬───────┬───┘                  └──┬───────┬───┘
      │       │                         │       │
      ▼       ▼                         ▼       ▼
┌──────────┐ ┌──────────┐    ┌──────────┐ ┌──────────────┐
│date-utils│ │storage.js│    │storage.js│ │validation.js │
│  (pure)  │ │ (read)   │    │ (write)  │ │ (sanitize)   │
└──────────┘ └──────────┘    └──────────┘ └──────────────┘
```

**Key design decision:** `events.js` acts as the orchestrator to avoid circular dependencies. Calendar and modal don't import each other -- they communicate through callbacks that `events.js` provides during initialization.

### Data Flow (Add Event)

```
1. User clicks day cell
2. calendar.js → onDayClick callback → events.js
3. events.js → openModal(dateStr) → modal.js
4. User fills form, clicks Save
5. modal.js → validateEvent(data) → validation.js
6. If valid: modal.js → saveEvent(data) → storage.js
7. storage.js → sanitizeInput() → validation.js (XSS protection)
8. storage.js → localStorage.setItem()
9. modal.js → onSave callback → events.js
10. events.js → renderCalendar() → calendar.js (re-reads storage)
```

### Design Patterns

- **Module Pattern** -- ES modules with explicit exports, each file has a single responsibility
- **Callback Coordination** -- Orchestrator passes callbacks to avoid tight coupling
- **Separation of Concerns** -- Storage, validation, rendering, and UI are independent modules
- **Progressive Enhancement** -- Static HTML structure works without JS; JS enhances with interactivity
- **Defensive Parsing** -- `try/catch` on localStorage reads to handle corrupted data gracefully

### Security Measures

1. **Input Sanitization** -- `sanitizeInput()` escapes HTML entities (`<`, `>`, `&`, `"`, `'`) before storage and DOM rendering
2. **No innerHTML with user data** -- Event titles use `textContent` for display on the grid
3. **Validation at boundary** -- All user input validated before processing (required fields, format checks, length limits)
4. **Graceful corruption handling** -- Malformed localStorage JSON returns empty object instead of crashing
5. **No sensitive data** -- Only event titles, descriptions, dates, and times are stored

### Responsive Breakpoints

| Breakpoint | Grid | Events Display | Modal |
|-----------|------|---------------|-------|
| Desktop (>768px) | Full-size cells | Truncated titles | Centered overlay |
| Tablet (481-768px) | Compact cells | Smaller text | Centered overlay |
| Mobile (<=480px) | Minimal cells | Colored dots | Full-screen bottom sheet |
