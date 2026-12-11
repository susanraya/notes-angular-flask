<!-- sdlc:auto:start adr -->
# ADR-0001: Use Angular 22 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- Angular 22
- React
- Vue

## Decision Outcome

Chosen option: Angular 22, because Angular 22 builds the whole responsive SPA, holding all note logic, list ordering, search filtering and IndexedDB access client-side so the app runs with no backend.

## Consequences

Angular's framework weight is more than a trivial app strictly needs, but it gives structured components and routing that keep the editor, list and search maintainable.
<!-- sdlc:auto:end adr -->