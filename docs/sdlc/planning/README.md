# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Core ability for the single user to create, view, and edit a plain-text note.

Notes are plain text only -- no rich-text formatting, images, attachments, or checklists. Covers creating a new note, opening it to read full text, and editing/saving updates.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

User can remove a note they no longer want.

Because notes live only in local browser storage with no backup or export, deletion is final and permanent.

**Related:** US-004

### EPIC-003 · approved · source: planning:EPIC-003

All notes appear in a single flat list ordered by most recently edited, with no folders, tags, or categories.

Users can search the list by matching note text (assumption). No categorization scheme is provided.

**Related:** US-005, US-006

### EPIC-004 · approved · source: planning:EPIC-004

Notes persist in the browser's local storage (IndexedDB) on the single device, with no server, cloud sync, backup, export, or import.

The user has accepted the risk of losing notes if browser data is cleared, in favour of simplicity. Cross-device sync and file export/import are explicitly out of scope.

**Related:** US-007, US-008

### EPIC-005 · approved · source: planning:EPIC-005

App is delivered as a responsive web application for modern browsers, free with no payments or plans, and has no login, accounts, or password lock.

No native mobile or desktop app is provided; the app runs entirely as a responsive web app in-browser.

**Related:** US-009, US-010, US-011

### SPRINT-1 · approved · source: planning:Sprint 1

Sprint 1 goal: stand up local persistence and note creation, plus the always-free/no-login/responsive shell.

Capacity: 20 points. Part of approved plan v1. The input lists backlog items for the project but does not explicitly assign individual items to this sprint, so no specific item set is recorded here to avoid fabricating an assignment; see the plan item table attached to this document for the full backlog.

### SPRINT-2 · approved · source: planning:Sprint 2

Sprint 2 goal: deliver view, edit, delete, flat recency-ordered list, search, and the no-backup messaging.

Capacity: 20 points. Part of approved plan v1. The input lists backlog items for the project but does not explicitly assign individual items to this sprint, so no specific item set is recorded here to avoid fabricating an assignment; see the plan item table attached to this document for the full backlog.
<!-- sdlc:auto:end narrative -->
