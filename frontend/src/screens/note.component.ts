import { Component, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
import { NotesStore } from "@/lib/notes-store";

const template = `
<div class="mx-auto w-full max-w-[720px] px-4 pb-10 pt-6" [style.font-family]="brand.fontBody" [style.color]="brand.primaryColor">
  <button uiButton type="button" variant="ghost" size="sm" (click)="navigate('notes')">
    <ui-icon name="ArrowLeft" class="mr-2 h-4 w-4" aria-hidden="true"></ui-icon>
    All notes
  </button>

  <h1 class="mt-4 text-xl font-semibold" [style.font-family]="brand.fontHeading">
    {{ isNew() ? 'New note' : 'Note' }}
  </h1>

  <form class="mt-4" (submit)="onSubmit($event)">
    <label uiLabel for="note-text">Note text</label>
    <textarea
      uiTextarea
      id="note-text"
      name="noteText"
      rows="12"
      class="mt-2"
      placeholder="Type your note here. Plain text only."
      [value]="draft()"
      (input)="updateDraft($any($event.target).value)"
    ></textarea>

    <div class="mt-4 flex items-center gap-3">
      <button uiButton type="submit">Save note</button>
      <button uiButton type="button" variant="ghost" (click)="startNew()">Clear this note</button>
      @if (saved()) {
        <span role="status">Saved</span>
      }
    </div>
  </form>
</div>
`;

@Component({
  selector: "app-note-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  private readonly store = inject(NotesStore);

  protected readonly existing = computed(() => this.store.openNote());
  protected readonly isNew = computed(() => !this.existing());
  protected readonly draft = signal(this.existing()?.text ?? "");
  protected readonly saved = signal(false);

  protected updateDraft(value: string): void {
    this.draft.set(value);
    this.saved.set(false);
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.save();
  }

  protected save(): void {
    this.store.save(this.draft());
    this.saved.set(true);
  }

  protected startNew(): void {
    this.store.startNew();
    this.draft.set("");
    this.saved.set(false);
  }
}
