import { Component, inject } from "@angular/core";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
import { Note, NotesStore } from "@/lib/notes-store";

const template = `
<div class="mx-auto w-full max-w-[960px] px-4 pb-10 pt-6" [style.font-family]="brand.fontBody" [style.color]="brand.primaryColor">
  <div class="flex items-center justify-between">
    <h1 class="text-xl font-semibold" [style.font-family]="brand.fontHeading">Your notes</h1>
    <button uiButton type="button" (click)="newNote()">
      <ui-icon name="Plus" class="mr-2 h-4 w-4" aria-hidden="true"></ui-icon>
      New note
    </button>
  </div>

  @if (notes().length === 0) {
    <div class="mt-6">
      <ui-empty title="Nothing written down yet" description="Start with the thing you are afraid of forgetting.">
        <button uiButton type="button" (click)="newNote()">Write your first note</button>
      </ui-empty>
    </div>
  } @else {
    <ul class="mt-6 grid gap-4 sm:grid-cols-2">
      @for (note of notes(); track note.id) {
        <li>
          <button
            type="button"
            uiCard
            class="flex h-full w-full flex-col p-5 text-left"
            (click)="open(note)"
          >
            <span class="block whitespace-pre-wrap text-sm">{{ note.text }}</span>
          </button>
        </li>
      }
    </ul>
  }
</div>
`;

@Component({
  selector: "app-notes-screen",
  imports: [...UI_KIT],
  template,
})
export default class Screen extends ScreenBase {
  private readonly store = inject(NotesStore);

  protected readonly notes = this.store.notes;

  protected newNote(): void {
    this.store.startNew();
    this.navigate("note");
  }

  protected open(note: Note): void {
    this.store.openExisting(note.id);
    this.navigate("note");
  }
}
