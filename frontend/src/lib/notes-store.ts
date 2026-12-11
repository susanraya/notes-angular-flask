import { Injectable, computed, signal } from "@angular/core";

import { notesStorage } from "@/lib/notes-storage";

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
 * Holds the notes created in this session and which one (if any) is open, so the Note
 * screen and the Notes list screen share one source of truth. Every note saved, edited
 * or deleted here is persisted to the browser's own IndexedDB (AC-015) through
 * `NotesStorage`, and nowhere else: no note is ever sent to a server or cloud (AC-016).
 */
@Injectable({ providedIn: "root" })
export class NotesStore {
  private readonly storage = notesStorage;
  private readonly notesSignal = signal<readonly Note[]>([]);
  private readonly openIdSignal = signal<string | null>(null);

  constructor() {
    // Loads what was persisted on an earlier visit, without losing a note saved in
    // this session before the load finishes (AC-015).
    void this.storage
      .loadAll()
      .then((stored) => {
        this.notesSignal.update((list) => {
          const byId = new Map(list.map((note) => [note.id, note]));
          for (const note of stored) {
            if (!byId.has(note.id)) {
              byId.set(note.id, note);
            }
          }
          return Array.from(byId.values());
        });
      })
      .catch(() => {
        // No IndexedDB in this environment (e.g. a unit test): the store simply
        // starts empty, same as a first visit would.
      });
  }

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

  private persist(action: Promise<void>): void {
    action.catch(() => {
      // No IndexedDB in this environment: the signal above is still the in-memory
      // source of truth for the running session.
    });
  }

  /**
   * Saves exactly the plain text given: creates a new note when none is open, or
   * updates the open note's text otherwise (AC-001, AC-003), and persists the result
   * to IndexedDB (AC-015, AC-016).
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
      this.persist(this.storage.save(saved));
      return saved;
    }

    const created: Note = { id: crypto.randomUUID(), text, createdAt: now, updatedAt: now };
    this.notesSignal.update((list) => [...list, created]);
    this.openIdSignal.set(created.id);
    this.persist(this.storage.save(created));
    return created;
  }

  /** Deletes the note with the given id, locally only (AC-016). */
  remove(id: string): void {
    this.notesSignal.update((list) => list.filter((note) => note.id !== id));
    if (this.openIdSignal() === id) {
      this.openIdSignal.set(null);
    }
    this.persist(this.storage.remove(id));
  }
}
