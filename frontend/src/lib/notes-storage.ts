/**
 * A note exactly as kept in the browser's IndexedDB: plain text plus the
 * timestamps the Notes and Note screens show and sort by.
 */
export interface StoredNote {
  readonly id: string;
  readonly text: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

const DB_NAME = "notes-app";
const DB_VERSION = 1;
const STORE_NAME = "notes";

function openDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined") {
    return Promise.reject(new Error("IndexedDB is not available in this environment"));
  }
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error as Error);
  });
}

function runInStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return openDatabase().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, mode);
        const store = transaction.objectStore(STORE_NAME);
        const request = run(store);
        transaction.oncomplete = () => db.close();
        transaction.onerror = () => {
          db.close();
          reject(transaction.error as Error);
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error as Error);
      }),
  );
}

/**
 * Saves, loads, edits and deletes notes in the browser's IndexedDB. Every method here
 * only ever talks to IndexedDB: no note's text or metadata is ever sent to a server or
 * cloud (AC-016, NFR-001), and what is saved here is exactly what AC-015 requires to
 * still be present after the browser is closed and reopened.
 */
export class NotesStorage {
  /** All notes currently kept in IndexedDB. */
  async loadAll(): Promise<StoredNote[]> {
    return runInStore("readonly", (store) => store.getAll());
  }

  /** Creates the note when its id is new, or overwrites it exactly when it already exists. */
  async save(note: StoredNote): Promise<void> {
    await runInStore("readwrite", (store) => store.put(note));
  }

  /** Removes the note with the given id, if present. */
  async remove(id: string): Promise<void> {
    await runInStore("readwrite", (store) => store.delete(id));
  }
}

export const notesStorage = new NotesStorage();
