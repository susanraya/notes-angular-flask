import { Injectable, computed, signal } from "@angular/core";

/**
 * A plain-text note. Notes are plain text only: no formatting, image,
 * attachment or checklist is ever stored on a note (AC-002).
 */
export interface Note {
  readonly id: string;
  readonly text: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

/**
 * Holds the notes created in this session and which one (if any) is open,
 * so the Note screen and the Notes list screen share one source of truth.
 */
@Injectable({ providedIn: "root" })
export class NotesStore {
  private readonly notesSignal = signal<readonly Note[]>([]);
  private readonly openIdSignal = signal<string | null>(null);

  /** All notes, most recently edited first. */
  readonly notes = computed(() =>
    this.notesSignal()
      .slice()
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
  );

  /** The id of the note currently open on the Note screen, or null for a new note. */
  readonly openId = computed(() => this.openIdSignal());

  /** The note currently open, or undefined when a new note is being created. */
  readonly openNote = computed(() => {
    const id = this.openIdSignal();
    return id ? this.notesSignal().find((note) => note.id === id) : undefined;
  });

  /** Opens an existing note for reopening (AC-003). */
  openExisting(id: string): void {
    this.openIdSignal.set(id);
  }

  /** Clears the open note so the Note screen starts a new, blank note. */
  startNew(): void {
    this.openIdSignal.set(null);
  }

  getNote(id: string): Note | undefined {
    return this.notesSignal().find((note) => note.id === id);
  }

  /**
   * Saves exactly the plain text given: creates a new note when none is open,
   * or updates the open note's text otherwise (AC-001, AC-003).
   */
  save(text: string): Note {
    const now = new Date().toISOString();
    const openId = this.openIdSignal();
    const existing = openId ? this.notesSignal().find((note) => note.id === openId) : undefined;

    if (existing) {
      const saved: Note = { ...existing, text, updatedAt: now };
      this.notesSignal.update((list) =>
        list.map((note) => (note.id === existing.id ? saved : note)),
      );
      return saved;
    }

    const created: Note = { id: crypto.randomUUID(), text, createdAt: now, updatedAt: now };
    this.notesSignal.update((list) => [...list, created]);
    this.openIdSignal.set(created.id);
    return created;
  }
}
