import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";

import { NotesStore } from "@/lib/notes-store";

import NotesScreen from "./notes.component";

describe("NotesScreen", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NotesScreen],
      providers: [provideRouter([{ path: "note", component: NotesScreen }])],
    });
  });

  it("[AC-003] shows the empty state when there are no notes yet", async () => {
    const fixture = TestBed.createComponent(NotesScreen);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain("Nothing written down yet");
  });

  it("[AC-003] a saved note appears in the note list", async () => {
    const store = TestBed.inject(NotesStore);
    store.save("Remember the bike lock code");

    const fixture = TestBed.createComponent(NotesScreen);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain("Remember the bike lock code");
  });

  it("[AC-003] opening a note from the list marks it as the open note, ready to reopen", async () => {
    const store = TestBed.inject(NotesStore);
    const note = store.save("Note to reopen later");

    const fixture = TestBed.createComponent(NotesScreen);
    await fixture.whenStable();

    const card = fixture.nativeElement.querySelector("li button") as HTMLButtonElement;
    card.click();
    await fixture.whenStable();

    expect(store.openId()).toBe(note.id);
  });

  it("[AC-003] navigates to the note screen when a note is opened", async () => {
    const store = TestBed.inject(NotesStore);
    store.save("Note to open");

    const fixture = TestBed.createComponent(NotesScreen);
    await fixture.whenStable();

    const card = fixture.nativeElement.querySelector("li button") as HTMLButtonElement;
    card.click();
    await fixture.whenStable();

    const router = TestBed.inject(Router);
    expect(router.url).toBe("/note");
  });
});
