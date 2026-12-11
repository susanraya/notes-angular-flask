import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";

import { NotesStore } from "@/lib/notes-store";
import { notesStorage } from "@/lib/notes-storage";

import NoteScreen from "./note.component";

function getTextarea(fixture: { nativeElement: HTMLElement }): HTMLTextAreaElement {
  return fixture.nativeElement.querySelector("#note-text") as HTMLTextAreaElement;
}

function setText(
  fixture: { nativeElement: HTMLElement },
  textarea: HTMLTextAreaElement,
  value: string,
): void {
  textarea.value = value;
  textarea.dispatchEvent(new Event("input"));
}

describe("NoteScreen", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NoteScreen],
      providers: [provideRouter([{ path: "notes", component: NoteScreen }])],
    });
  });

  it("[AC-001] creates a new note containing exactly the text typed", async () => {
    const fixture = TestBed.createComponent(NoteScreen);
    await fixture.whenStable();

    const textarea = getTextarea(fixture);
    setText(fixture, textarea, "Buy milk\nand eggs");
    await fixture.whenStable();

    const submit = fixture.nativeElement.querySelector(
      'button[type="submit"]',
    ) as HTMLButtonElement;
    submit.click();
    await fixture.whenStable();

    const store = TestBed.inject(NotesStore);
    const [note] = store.notes();
    expect(note.text).toBe("Buy milk\nand eggs");
  });

  it("[AC-002] offers no rich-text, image, attachment or checklist controls", async () => {
    const fixture = TestBed.createComponent(NoteScreen);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('input[type="file"]').length).toBe(0);
    expect(root.querySelectorAll('input[type="checkbox"]').length).toBe(0);
    expect(root.querySelectorAll("[contenteditable]").length).toBe(0);
    expect(root.querySelectorAll("textarea").length).toBe(1);

    const textarea = getTextarea(fixture);
    expect(textarea.tagName).toBe("TEXTAREA");
  });

  it("[AC-002] stores only the plain text typed, with no formatting data attached", async () => {
    const fixture = TestBed.createComponent(NoteScreen);
    await fixture.whenStable();

    const textarea = getTextarea(fixture);
    setText(fixture, textarea, "<b>not bold</b>");
    await fixture.whenStable();

    const submit = fixture.nativeElement.querySelector(
      'button[type="submit"]',
    ) as HTMLButtonElement;
    submit.click();
    await fixture.whenStable();

    const store = TestBed.inject(NotesStore);
    const [note] = store.notes();
    expect(note.text).toBe("<b>not bold</b>");
    expect(Object.keys(note)).toEqual(["id", "text", "createdAt", "updatedAt"]);
  });

  it("[AC-003] reopening an existing note shows its exact saved text", async () => {
    const store = TestBed.inject(NotesStore);
    const created = store.save("First version of the note");
    store.openExisting(created.id);

    const fixture = TestBed.createComponent(NoteScreen);
    await fixture.whenStable();

    const textarea = getTextarea(fixture);
    expect(textarea.value).toBe("First version of the note");
  });

  it("[AC-015, AC-016] saving a note persists it to the local IndexedDB storage module", async () => {
    const saveSpy = vi.spyOn(notesStorage, "save").mockResolvedValue(undefined);

    const fixture = TestBed.createComponent(NoteScreen);
    await fixture.whenStable();

    const textarea = getTextarea(fixture);
    setText(fixture, textarea, "Saved locally");
    await fixture.whenStable();

    const submit = fixture.nativeElement.querySelector(
      'button[type="submit"]',
    ) as HTMLButtonElement;
    submit.click();
    await fixture.whenStable();

    expect(saveSpy).toHaveBeenCalledWith(expect.objectContaining({ text: "Saved locally" }));
  });

  it("navigates back to the notes list", async () => {
    const fixture = TestBed.createComponent(NoteScreen);
    await fixture.whenStable();

    const back = fixture.nativeElement.querySelector("button") as HTMLButtonElement;
    back.click();
    await fixture.whenStable();

    const router = TestBed.inject(Router);
    expect(router.url).toBe("/notes");
  });
});
