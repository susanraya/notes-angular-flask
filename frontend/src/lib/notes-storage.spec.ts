import { NotesStorage, StoredNote } from "./notes-storage";

/**
 * A minimal, in-memory stand-in for the browser's IndexedDB, just large enough for
 * `NotesStorage` to open a database, create its object store, and put, get-all and
 * delete records -- all asynchronously, as the real IndexedDB does.
 */
function installFakeIndexedDb(): void {
  class FakeRequest<T> {
    result: T | undefined;
    error: Error | undefined;
    onsuccess: (() => void) | null = null;
    onerror: (() => void) | null = null;

    settle(run: () => T): void {
      queueMicrotask(() => {
        try {
          this.result = run();
          this.onsuccess?.();
        } catch (error) {
          this.error = error as Error;
          this.onerror?.();
        }
      });
    }
  }

  class FakeObjectStore {
    constructor(private readonly table: Map<string, StoredNote>) {}

    put(value: StoredNote): FakeRequest<string> {
      const request = new FakeRequest<string>();
      request.settle(() => {
        this.table.set(value.id, value);
        return value.id;
      });
      return request;
    }

    delete(key: string): FakeRequest<void> {
      const request = new FakeRequest<void>();
      request.settle(() => {
        this.table.delete(key);
      });
      return request;
    }

    getAll(): FakeRequest<StoredNote[]> {
      const request = new FakeRequest<StoredNote[]>();
      request.settle(() => Array.from(this.table.values()));
      return request;
    }
  }

  class FakeTransaction {
    oncomplete: (() => void) | null = null;
    onerror: (() => void) | null = null;
    constructor(private readonly store: FakeObjectStore) {}
    objectStore(): FakeObjectStore {
      return this.store;
    }
  }

  class FakeDatabase {
    objectStoreNames = { contains: () => this.store !== undefined };
    private store: FakeObjectStore | undefined;
    constructor(private readonly table: Map<string, StoredNote>) {}

    createObjectStore(): FakeObjectStore {
      this.store = new FakeObjectStore(this.table);
      return this.store;
    }

    transaction(): FakeTransaction {
      return new FakeTransaction(this.store ?? new FakeObjectStore(this.table));
    }

    close(): void {
      // Nothing to release in this fake.
    }
  }

  const tables = new Map<string, Map<string, StoredNote>>();

  (globalThis as { indexedDB?: unknown }).indexedDB = {
    open(name: string): FakeRequest<FakeDatabase> {
      const table = tables.get(name) ?? new Map<string, StoredNote>();
      tables.set(name, table);
      const request = new FakeRequest<FakeDatabase>() as FakeRequest<FakeDatabase> & {
        onupgradeneeded: (() => void) | null;
      };
      request.onupgradeneeded = null;
      const db = new FakeDatabase(table);
      queueMicrotask(() => {
        request.result = db;
        db.createObjectStore();
        request.onupgradeneeded?.();
        request.onsuccess?.();
      });
      return request;
    },
  };
}

describe("NotesStorage", () => {
  let storage: NotesStorage;

  beforeEach(() => {
    installFakeIndexedDb();
    storage = new NotesStorage();
  });

  afterEach(() => {
    delete (globalThis as { indexedDB?: unknown }).indexedDB;
  });

  it("[AC-015] a saved note is loaded back exactly as it was saved", async () => {
    const note: StoredNote = {
      id: "note-1",
      text: "Remember the gate code",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };

    await storage.save(note);
    const loaded = await storage.loadAll();

    expect(loaded).toEqual([note]);
  });

  it("[AC-015] loading notes after a simulated close-and-reopen returns a fresh NotesStorage with the same notes", async () => {
    const note: StoredNote = {
      id: "note-2",
      text: "Pick up the dry cleaning",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };
    await storage.save(note);

    const reopened = new NotesStorage();
    const loaded = await reopened.loadAll();

    expect(loaded).toEqual([note]);
  });

  it("[AC-016] saving an edit overwrites the note locally with no other data created", async () => {
    const original: StoredNote = {
      id: "note-3",
      text: "First draft",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };
    await storage.save(original);

    const edited: StoredNote = {
      ...original,
      text: "Edited draft",
      updatedAt: "2026-01-02T00:00:00.000Z",
    };
    await storage.save(edited);

    const loaded = await storage.loadAll();
    expect(loaded).toEqual([edited]);
  });

  it("[AC-016] deleting a note removes it locally", async () => {
    const note: StoredNote = {
      id: "note-4",
      text: "Throwaway note",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };
    await storage.save(note);

    await storage.remove(note.id);

    const loaded = await storage.loadAll();
    expect(loaded).toEqual([]);
  });

  it("[AC-016] never calls fetch while saving, loading or deleting a note", async () => {
    if (typeof globalThis.fetch !== "function") {
      globalThis.fetch = (() =>
        Promise.reject(new Error("fetch must not be called"))) as typeof fetch;
    }
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    const note: StoredNote = {
      id: "note-5",
      text: "Local only",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };
    await storage.save(note);
    await storage.loadAll();
    await storage.remove(note.id);

    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
