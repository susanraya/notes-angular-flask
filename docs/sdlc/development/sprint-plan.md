# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Stand up local persistence and note creation, plus the always-free/no-login/responsive shell

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Create a plain-text note | 5 | frontend-agent | US-007 |
| US-007 | Story | Notes persist locally on the device | 8 | frontend-agent | — |
| ↳ US-007-T1 | Task | Design IndexedDB schema for note entity | — | frontend-agent | — |
| ↳ US-007-T2 | Task | Implement note persistence service in SPA | — | frontend-agent | — |
| ↳ US-007-T3 | Task | Add persistence round-trip tests | — | qa-agent | — |
| US-009 | Story | Use the app responsively in a modern browser | 3 | frontend-agent | — |
| US-010 | Story | Open the app with no login and no password lock | 1 | frontend-agent | — |
| US-011 | Story | Use the app for free with no payments | 1 | frontend-agent | — |

## Sprint 2: Sprint 2

Deliver view, edit, delete, flat recency-ordered list, search, and the no-backup messaging

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-002 | Story | View a note's full text | 2 | frontend-agent | US-001 |
| US-003 | Story | Edit an existing note | 5 | frontend-agent | US-001 |
| US-004 | Story | Delete a note | 3 | frontend-agent | US-001 |
| US-005 | Story | See all notes in a flat list ordered by most recently edited | 5 | frontend-agent | US-007, US-001 |
| US-006 | Story | Search notes by matching text | 3 | frontend-agent | US-005 |
| US-008 | Story | Understand that there is no backup and clearing browser data loses notes | 2 | frontend-agent | US-007 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
