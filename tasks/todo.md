# Calendar App - Task Checklist

## Step 0: Project Setup
- [x] Create `tasks/todo.md` with full checklist and acceptance criteria
- [x] Initialize git repository
- [x] Initial commit

**Acceptance Criteria:**
- `todo.md` exists with all tasks listed as unchecked items
- Git repo initialized with initial commit

---

## Step 1: HTML Skeleton + CSS Foundation
- [x] Create `index.html` with semantic HTML (header, calendar grid container, hidden modal)
- [x] Create `css/styles.css` with CSS reset, 7-column grid layout, color scheme
- [x] Add responsive breakpoints (desktop, tablet, mobile)
- [ ] Commit

**Acceptance Criteria:**
- Opening `index.html` shows a styled page with header, empty grid area, hidden modal
- Page is responsive - grid columns adapt on smaller screens

---

## Step 2: Date Utilities
- [x] Create `utils/date-utils.js`
- [x] Implement `getMonthData(year, month)` - returns first day, total days, month name, year
- [x] Implement `formatDate(year, month, day)` - returns `YYYY-MM-DD`
- [x] Implement `parseDate(dateString)` - parses `YYYY-MM-DD` to components
- [x] Implement `getToday()` - returns today's date components
- [ ] Commit

**Acceptance Criteria:**
- Functions return correct values from browser console
- Leap years handled (Feb 29)
- Month boundaries correct (Jan->Dec, Dec->Jan)

---

## Step 3: Calendar Month Grid Rendering
- [x] Create `calendar/calendar.js`
- [x] Render 7-column grid with day-of-week headers (Sun-Sat)
- [x] Render day cells for the month with padding for empty cells
- [x] Implement `navigateMonth(offset)` for prev/next navigation
- [x] Highlight today's date
- [x] Add click handlers on day cells
- [ ] Commit

**Acceptance Criteria:**
- Current month's calendar grid displays correctly
- Prev/next buttons navigate months (Jan wraps to Dec of prev year, etc.)
- Today's date is visually highlighted
- Day cells are clickable

---

## Step 4: localStorage Storage Layer
- [x] Create `storage/storage.js`
- [x] Implement `getEvents()` - reads and parses localStorage
- [x] Implement `saveEvent(event)` - adds/updates event
- [x] Implement `deleteEvent(date, eventId)` - removes event by ID
- [x] Implement `getAllEventsForDate(date)` - returns events for a date
- [x] Add try/catch on JSON parse for corrupted data
- [ ] Commit

**Acceptance Criteria:**
- Events can be saved, retrieved, and deleted via browser console
- Data persists across page reloads
- Corrupted localStorage data handled gracefully (no crash)
- Event shape: `{ id, date, title, description, time }`

---

## Step 5: Form Validation
- [x] Create `validation/validation.js`
- [x] Implement `validateEvent(data)` returning `{ valid, errors[] }`
- [x] Title required, max 100 characters
- [x] Date required, must be valid `YYYY-MM-DD`
- [x] Time optional, must be `HH:MM` if provided
- [x] Description optional, max 500 characters
- [x] Implement `sanitizeInput(str)` - escapes HTML entities
- [ ] Commit

**Acceptance Criteria:**
- `validateEvent({})` returns errors for missing title and date
- `validateEvent({ title: "Test", date: "2026-04-15" })` returns valid
- Invalid date like `2026-02-30` is caught
- XSS payload `<script>alert(1)</script>` is sanitized to escaped text

---

## Step 6: Event Modal UI
- [x] Create `modal/modal.js`
- [x] Implement `openModal(date, existingEvent?)` - shows modal, pre-fills fields
- [x] Implement `closeModal()` - hides modal, clears form
- [x] Save handler: validate -> store -> re-render -> close
- [x] Delete handler: confirm -> remove -> re-render -> close
- [x] Close on Escape key, backdrop click, Cancel button
- [x] Show Delete button only in edit mode
- [ ] Commit

**Acceptance Criteria:**
- Clicking a day cell opens modal with date pre-filled
- Filling title and saving creates an event
- Clicking existing event opens modal in edit mode with fields populated
- Delete removes event after confirmation
- Modal closes on Escape, backdrop click, and Cancel

---

## Step 7: Event Display on Calendar Grid
- [x] Query storage for events in visible month after rendering
- [x] Show event titles (truncated) on day cells
- [x] Show "+N more" label when many events on one day
- [x] Click event indicator to open edit modal
- [ ] Commit

**Acceptance Criteria:**
- Events appear on their respective day cells
- Multiple events on one day display correctly with overflow indicator
- Clicking an event opens it for editing
- Event titles are sanitized before display

---

## Step 8: Responsive Design Polish
- [x] Desktop: full event titles in grid
- [x] Tablet: shorter titles
- [x] Mobile: compact view with dots/minimal indicators
- [x] Modal full-screen on mobile, centered overlay on desktop
- [x] Touch-friendly tap targets (min 44px)
- [ ] Commit

**Acceptance Criteria:**
- App usable at 375px width
- No horizontal scrolling
- Modal accessible on mobile
- Day cells are tappable on touch devices

---

## Step 9: README.md + Documentation
- [ ] Write project overview
- [ ] Document architecture and module interaction
- [ ] Add directory structure explanation
- [ ] Include how-to-run instructions
- [ ] Document design decisions and patterns used
- [ ] Add review section to this todo.md summarizing all changes
- [ ] Final commit

**Acceptance Criteria:**
- README covers architecture, design, how to run
- All todo items checked off
- Review section summarizes changes made

---

## Review
*(To be filled after all steps are complete)*
