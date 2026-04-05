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
- [ ] Create `index.html` with semantic HTML (header, calendar grid container, hidden modal)
- [ ] Create `css/styles.css` with CSS reset, 7-column grid layout, color scheme
- [ ] Add responsive breakpoints (desktop, tablet, mobile)
- [ ] Commit

**Acceptance Criteria:**
- Opening `index.html` shows a styled page with header, empty grid area, hidden modal
- Page is responsive - grid columns adapt on smaller screens
- No JavaScript yet, just static structure

---

## Step 2: Date Utilities
- [ ] Create `utils/date-utils.js`
- [ ] Implement `getMonthData(year, month)` - returns first day, total days, month name, year
- [ ] Implement `formatDate(year, month, day)` - returns `YYYY-MM-DD`
- [ ] Implement `parseDate(dateString)` - parses `YYYY-MM-DD` to components
- [ ] Implement `getToday()` - returns today's date components
- [ ] Commit

**Acceptance Criteria:**
- Functions return correct values from browser console
- Leap years handled (Feb 29)
- Month boundaries correct (Jan->Dec, Dec->Jan)

---

## Step 3: Calendar Month Grid Rendering
- [ ] Create `calendar/calendar.js`
- [ ] Render 7-column grid with day-of-week headers (Sun-Sat)
- [ ] Render day cells for the month with padding for empty cells
- [ ] Implement `navigateMonth(offset)` for prev/next navigation
- [ ] Highlight today's date
- [ ] Add click handlers on day cells
- [ ] Commit

**Acceptance Criteria:**
- Current month's calendar grid displays correctly
- Prev/next buttons navigate months (Jan wraps to Dec of prev year, etc.)
- Today's date is visually highlighted
- Day cells are clickable

---

## Step 4: localStorage Storage Layer
- [ ] Create `storage/storage.js`
- [ ] Implement `getEvents()` - reads and parses localStorage
- [ ] Implement `saveEvent(event)` - adds/updates event
- [ ] Implement `deleteEvent(date, eventId)` - removes event by ID
- [ ] Implement `getAllEventsForDate(date)` - returns events for a date
- [ ] Add try/catch on JSON parse for corrupted data
- [ ] Commit

**Acceptance Criteria:**
- Events can be saved, retrieved, and deleted via browser console
- Data persists across page reloads
- Corrupted localStorage data handled gracefully (no crash)
- Event shape: `{ id, date, title, description, time }`

---

## Step 5: Form Validation
- [ ] Create `validation/validation.js`
- [ ] Implement `validateEvent(data)` returning `{ valid, errors[] }`
- [ ] Title required, max 100 characters
- [ ] Date required, must be valid `YYYY-MM-DD`
- [ ] Time optional, must be `HH:MM` if provided
- [ ] Description optional, max 500 characters
- [ ] Implement `sanitizeInput(str)` - escapes HTML entities
- [ ] Commit

**Acceptance Criteria:**
- `validateEvent({})` returns errors for missing title and date
- `validateEvent({ title: "Test", date: "2026-04-15" })` returns valid
- Invalid date like `2026-02-30` is caught
- XSS payload `<script>alert(1)</script>` is sanitized to escaped text

---

## Step 6: Event Modal UI
- [ ] Create `modal/modal.js`
- [ ] Implement `openModal(date, existingEvent?)` - shows modal, pre-fills fields
- [ ] Implement `closeModal()` - hides modal, clears form
- [ ] Save handler: validate -> store -> re-render -> close
- [ ] Delete handler: confirm -> remove -> re-render -> close
- [ ] Close on Escape key, backdrop click, Cancel button
- [ ] Show Delete button only in edit mode
- [ ] Commit

**Acceptance Criteria:**
- Clicking a day cell opens modal with date pre-filled
- Filling title and saving creates an event
- Clicking existing event opens modal in edit mode with fields populated
- Delete removes event after confirmation
- Modal closes on Escape, backdrop click, and Cancel

---

## Step 7: Event Display on Calendar Grid
- [ ] Query storage for events in visible month after rendering
- [ ] Show event titles (truncated) on day cells
- [ ] Show "+N more" label when many events on one day
- [ ] Click event indicator to open edit modal
- [ ] Commit

**Acceptance Criteria:**
- Events appear on their respective day cells
- Multiple events on one day display correctly with overflow indicator
- Clicking an event opens it for editing
- Event titles are sanitized before display

---

## Step 8: Responsive Design Polish
- [ ] Desktop: full event titles in grid
- [ ] Tablet: shorter titles
- [ ] Mobile: compact view with dots/minimal indicators
- [ ] Modal full-screen on mobile, centered overlay on desktop
- [ ] Touch-friendly tap targets (min 44px)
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
