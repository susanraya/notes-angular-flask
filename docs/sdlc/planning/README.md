# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Core ability to create, view, and edit a plain-text note; no rich formatting, images, attachments or checklists.

Covers the single user's core note-writing workflow: create a new plain-text note, open it to read its full text, and edit it.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

Ability to remove a note the user no longer wants; deletion is final since there is no backup or export.

Covers permanent deletion of a note after confirmation, with no restore path.

**Related:** US-004

### EPIC-003 · approved · source: planning:EPIC-003

All notes shown in a single flat list ordered by most recently edited, with text-based search and no folders/tags/categories.

Covers the flat list view and the ability to search notes by matching text.

**Related:** US-005, US-006

### EPIC-004 · approved · source: planning:EPIC-004

Notes persist in the browser's local storage (IndexedDB) on the single device, with no server, cloud sync, backup, export or import.

Covers local persistence across sessions and the user's acceptance of the risk of data loss if browser storage is cleared; cross-device sync and file export/import are explicitly out of scope.

**Related:** US-007, US-008

### EPIC-005 · approved · source: planning:EPIC-005

App is delivered as a responsive web app for modern browsers, free with no payments/plans, and with no login, accounts or password lock.

Covers responsive behavior across screen sizes, absence of a native app, free usage with no payment prompts, and immediate use with no sign-in or password lock.

**Related:** US-009, US-010, US-011
<!-- sdlc:auto:end narrative -->
