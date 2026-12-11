// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed, effect } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
  @keyframes noteRise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @keyframes noteFade { from { opacity: 0; } to { opacity: 1; } }
  .note-rise { animation: noteRise 250ms cubic-bezier(0.3, 1.4, 0.5, 1); }
  .note-fade { animation: noteFade 200ms cubic-bezier(0.3, 1.4, 0.5, 1); }
  .note-pulse { animation: noteFade 300ms cubic-bezier(0.3, 1.4, 0.5, 1) alternate infinite; }
  @media (prefers-reduced-motion: reduce) {
    .note-rise, .note-fade, .note-pulse { animation: none; }
  }
</style>

<div class="mx-auto w-full max-w-[1240px] px-[16px] pb-[48px]"
     [style.font-family]="brand.fontBody" [style.color]="brand.primaryColor">

  <header class="pt-[20px] pb-[16px]">
    <button uiButton variant="ghost" size="sm" class="mb-[12px] rounded-full" (click)="navigate('notes')">
      <ui-icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true"></ui-icon>
      <span class="ml-[7px] text-[13px]">All notes</span>
    </button>

    <div class="flex flex-wrap items-center justify-between gap-[16px]">
      <div class="min-w-0">
        <h1 class="text-[17px] font-semibold tracking-tight" [style.font-family]="brand.fontHeading">Note</h1>
        <p class="mt-[7px] max-w-[62ch] text-[13px] leading-[1.5]" [style.color]="brand.neutralColor">{{ subheading() }}</p>
      </div>

      <div class="flex flex-wrap items-center gap-[12px]">
        @if (!deleted()) {
          <span class="inline-flex min-h-[32px] items-center gap-[7px] rounded-full px-[12px] py-[7px] text-[12px]"
                role="status" aria-live="polite"
                [style.background-color]="statusKind() === 'error' ? accentSoft : surfaceSolid"
                [style.box-shadow]="hairlineRing"
                [style.color]="statusKind() === 'error' ? brand.accentColor : brand.neutralColor">
            <ui-icon [name]="statusIcon()" class="h-4 w-4" aria-hidden="true"></ui-icon>
            <span [class.note-pulse]="statusKind() === 'saving'">{{ statusText() }}</span>
          </span>
        }

        @if (deleted()) {
          <button uiButton class="min-h-[44px] rounded-full px-[20px]" (click)="startNew()"
                  [style.background-color]="brand.accentColor" [style.color]="brand.backgroundColor">
            <ui-icon name="Plus" class="h-4 w-4" aria-hidden="true"></ui-icon>
            <span class="ml-[7px] text-[14px]">Write a new note</span>
          </button>
        } @else if (mode() === 'edit') {
          <button uiButton class="min-h-[44px] rounded-full px-[20px]" (click)="save()" [disabled]="statusKind() === 'saving'"
                  [style.background-color]="brand.accentColor" [style.color]="brand.backgroundColor">
            <ui-icon name="Check" class="h-4 w-4" aria-hidden="true"></ui-icon>
            <span class="ml-[7px] text-[14px]">{{ statusKind() === 'saving' ? 'Saving' : 'Save note' }}</span>
          </button>
        } @else {
          <button uiButton class="min-h-[44px] rounded-full px-[20px]" (click)="startEdit()"
                  [style.background-color]="brand.accentColor" [style.color]="brand.backgroundColor">
            <ui-icon name="Edit" class="h-4 w-4" aria-hidden="true"></ui-icon>
            <span class="ml-[7px] text-[14px]">Edit note</span>
          </button>
        }
      </div>
    </div>
  </header>

  <main>
    <section class="rounded-[50px] p-[20px]" aria-labelledby="sheet-heading"
             [style.background-color]="surface" [style.box-shadow]="sheetShadow">
      <h2 id="sheet-heading" class="sr-only">Note text</h2>

      @if (loading()) {
        <div class="px-[12px] py-[20px] note-fade">
          <p class="text-[13px]" [style.color]="brand.neutralColor">Reading this note from your browser</p>
          <div class="mt-[16px] space-y-[12px]" aria-hidden="true">
            <div class="h-[12px] w-[72%] rounded-[2px]" [style.background-color]="skeleton"></div>
            <div class="h-[12px] w-[88%] rounded-[2px]" [style.background-color]="skeleton"></div>
            <div class="h-[12px] w-[54%] rounded-[2px]" [style.background-color]="skeleton"></div>
            <div class="h-[12px] w-[80%] rounded-[2px]" [style.background-color]="skeleton"></div>
          </div>
        </div>
      } @else if (deleted()) {
        <div class="px-[12px] py-[20px] note-rise">
          <ui-empty title="Note deleted"
                    description="It is gone from this browser. There is no backup and no export, so this one cannot be brought back.">
            <button uiButton variant="secondary" class="min-h-[44px] rounded-full px-[20px]" (click)="navigate('notes')">
              <span class="text-[14px]">Back to all notes</span>
            </button>
          </ui-empty>
        </div>
      } @else if (mode() === 'read') {
        <article class="flex gap-[16px] px-[12px] py-[12px] note-fade">
          <span class="mt-[9px] w-[2px] shrink-0 self-stretch rounded-[2px]" [style.background-color]="brand.accentColor" aria-hidden="true"></span>
          <p class="max-w-[70ch] whitespace-pre-wrap text-[15px] leading-[1.6]">{{ text() }}</p>
        </article>
      } @else {
        <form class="px-[12px] py-[12px]" (submit)="onSubmit($event)">
          <label uiLabel for="note-text" class="text-[13px] font-medium">Note text</label>
          <p id="note-help" class="mt-[7px] text-[12px] leading-[1.5]" [style.color]="brand.neutralColor">
            Plain text only. Formatting, images, attachments and checklists are not stored. Press Ctrl and Enter to save.
          </p>
          <textarea uiTextarea id="note-text" rows="12" [(ngModel)]="draft" name="noteText"
                    aria-describedby="note-help"
                    [attr.aria-invalid]="statusKind() === 'error' ? 'true' : null"
                    (keydown)="onKeydown($event)"
                    class="mt-[12px] w-full rounded-[16px] bg-transparent p-[16px] text-[15px] leading-[1.6]"
                    [style.box-shadow]="hairlineRing"
                    placeholder="Start typing. The first line becomes the title in your list."></textarea>

          @if (statusKind() === 'error') {
            <p class="mt-[12px] flex items-start gap-[7px] text-[13px] leading-[1.5] note-rise" [style.color]="brand.accentColor">
              <ui-icon name="AlertCircle" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
              <span>{{ errorMsg() }}</span>
            </p>
          }

          <div class="mt-[16px] flex flex-wrap items-center justify-between gap-[12px]">
            <p class="text-[12px] tabular-nums" [style.color]="brand.neutralColor">
              {{ chars() }} characters, {{ words() }} words
            </p>
            <div class="flex flex-wrap items-center gap-[12px]">
              <button uiButton type="button" variant="ghost" class="min-h-[44px] rounded-full px-[16px]" (click)="discard()">
                <span class="text-[13px]">{{ isNew() ? 'Clear this note' : 'Discard changes' }}</span>
              </button>
              <button uiButton type="submit" class="min-h-[44px] rounded-full px-[20px]" [disabled]="statusKind() === 'saving'"
                      [style.background-color]="brand.accentColor" [style.color]="brand.backgroundColor">
                <ui-icon name="Check" class="h-4 w-4" aria-hidden="true"></ui-icon>
                <span class="ml-[7px] text-[14px]">{{ statusKind() === 'saving' ? 'Saving' : 'Save note' }}</span>
              </button>
            </div>
          </div>
        </form>
      }

      @if (flash()) {
        <p class="mt-[12px] flex items-center gap-[7px] px-[12px] text-[12px] note-rise" [style.color]="brand.accentColor" role="status">
          <ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
          {{ flash() }}
        </p>
      }
    </section>

    <div class="mt-[20px] grid gap-[16px] md:grid-cols-2 lg:grid-cols-3">
      <div uiCard class="rounded-[50px] border-0 p-[20px]" [style.background-color]="surfaceSolid" [style.box-shadow]="sheetShadow">
        <div uiCardHeader class="p-0">
          <h3 uiCardTitle class="text-[14px] font-semibold">This note</h3>
          <p uiCardDescription class="mt-[7px] text-[12px]" [style.color]="brand.neutralColor">{{ noteId() }}</p>
        </div>
        <div uiCardContent class="mt-[16px] p-0">
          <dl class="text-[13px] tabular-nums">
            <div class="flex items-baseline justify-between gap-[12px] py-[9px]">
              <dt [style.color]="brand.neutralColor">Created</dt>
              <dd>{{ isNew() ? 'Not saved yet' : createdAt() }}</dd>
            </div>
            <hr uiSeparator class="border-0 h-px" [style.background-color]="hairline" />
            <div class="flex items-baseline justify-between gap-[12px] py-[9px]">
              <dt [style.color]="brand.neutralColor">Last edited</dt>
              <dd>{{ isNew() ? 'Not saved yet' : updatedAt() }}</dd>
            </div>
            <hr uiSeparator class="border-0 h-px" [style.background-color]="hairline" />
            <div class="flex items-baseline justify-between gap-[12px] py-[9px]">
              <dt [style.color]="brand.neutralColor">Length</dt>
              <dd>{{ chars() }} characters</dd>
            </div>
          </dl>
        </div>
      </div>

      <div uiCard class="rounded-[50px] border-0 p-[20px]" [style.background-color]="surfaceSolid" [style.box-shadow]="sheetShadow">
        <div uiCardHeader class="p-0">
          <h3 uiCardTitle class="text-[14px] font-semibold">Where this note lives</h3>
          <p uiCardDescription class="mt-[7px] text-[12px] leading-[1.5]" [style.color]="brand.neutralColor">
            Clearing this browser's data removes it for good.
          </p>
        </div>
        <div uiCardContent class="mt-[16px] p-0">
          <ul class="space-y-[12px] text-[13px] leading-[1.5]">
            @for (fact of facts; track fact) {
              <li class="flex items-start gap-[9px]">
                <ui-icon name="Check" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                <span>{{ fact }}</span>
              </li>
            }
          </ul>
          @if (!deleted()) {
            <p class="mt-[16px] inline-flex items-center gap-[7px] rounded-full px-[12px] py-[7px] text-[12px]"
               [style.background-color]="accentSoft" [style.color]="brand.accentColor">
              <ui-icon name="Package" class="h-4 w-4" aria-hidden="true"></ui-icon>
              This device only
            </p>
          }
        </div>
      </div>

      <div uiCard class="rounded-[50px] border-0 p-[20px]" [style.background-color]="surfaceSolid" [style.box-shadow]="sheetShadow"
           (keydown.escape)="cancelDelete()">
        <div uiCardHeader class="p-0">
          <h3 uiCardTitle class="text-[14px] font-semibold">Delete this note</h3>
          <p uiCardDescription class="mt-[7px] text-[12px] leading-[1.5]" [style.color]="brand.neutralColor">
            Deleting is final. Nothing is kept anywhere else.
          </p>
        </div>
        <div uiCardContent class="mt-[16px] p-0">
          @if (deleted()) {
            <p class="flex items-center gap-[7px] text-[13px]" [style.color]="brand.neutralColor">
              <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
              Deleted {{ updatedAt() }}
            </p>
          } @else if (confirming()) {
            <div class="note-rise">
              <p class="text-[13px] leading-[1.5]">Delete this note from this browser? It cannot be restored.</p>
              <div class="mt-[16px] flex flex-wrap gap-[12px]">
                <button uiButton class="min-h-[44px] rounded-full px-[20px]" (click)="confirmDelete()"
                        [style.background-color]="brand.accentColor" [style.color]="brand.backgroundColor">
                  <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  <span class="ml-[7px] text-[13px]">Delete permanently</span>
                </button>
                <button uiButton variant="ghost" class="min-h-[44px] rounded-full px-[16px]" (click)="cancelDelete()">
                  <span class="text-[13px]">Keep the note</span>
                </button>
              </div>
            </div>
          } @else {
            <button uiButton variant="secondary" class="min-h-[44px] rounded-full px-[20px]" (click)="askDelete()" [disabled]="isNew()">
              <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
              <span class="ml-[7px] text-[13px]">Delete note</span>
            </button>
            @if (isNew()) {
              <p class="mt-[12px] text-[12px] leading-[1.5]" [style.color]="brand.neutralColor">
                There is nothing to delete until this note is saved.
              </p>
            }
          }
        </div>
      </div>
    </div>
  </main>

  <footer class="mt-[20px] pt-[16px]" [style.border-top]="'1px solid ' + hairline">
    <p class="text-[12px] leading-[1.5]" [style.color]="brand.neutralColor">
      notes angular flask. No sign-in, no sync, no export, no cost. Your notes stay in this browser.
    </p>
  </footer>
</div>
`;

@Component({
  selector: "app-note-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  surface = 'rgba(255, 255, 255, 0.72)';
  surfaceSolid = 'rgba(255, 255, 255, 0.92)';
  hairline = 'rgba(22, 20, 31, 0.09)';
  skeleton = 'rgba(22, 20, 31, 0.07)';
  accentSoft = 'rgba(173, 66, 120, 0.10)';
  hairlineRing = 'rgba(22, 20, 31, 0.09) 0px 0px 0px 1px inset';
  sheetShadow = 'rgba(255, 255, 255, 0.7) 0px 0px 8px 2px, rgba(22, 20, 31, 0.09) 0px 0px 0px 1px inset';

  facts = [
    'Saved in this browser with IndexedDB, never sent to a server',
    'No account, no password lock, nothing to sign in to',
    'Free to use, with no plan to pick'
  ];

  initial = 'Thursday: collect Mum’s prescription from the chemist before six.\n\nBike service. Front pads are gone and the rear light bracket rattles. Ask Dan about the chain while it is in.\n\nLeek and potato soup: 3 leeks, 4 potatoes, butter, stock, thyme. Blitz half of it, leave the rest chunky.\n\nTrain to Leeds on 19 Jan. The 07:42 is the cheap one, book before Friday.\n\nAsk the landlord about the kitchen window latch again.';

  noteId = signal('note_q7fa3kd');
  text = signal(this.initial);
  draft = signal(this.initial);
  createdAt = signal('9 Dec 2026, 21:14');
  updatedAt = signal('11 Dec 2026, 08:02');

  mode = signal('read');
  status = signal('idle');
  errorMsg = signal('');
  flash = signal('');
  confirming = signal(false);
  deleted = signal(false);
  loading = signal(false);
  isNew = signal(false);

  dirty = computed(() => this.draft() !== this.text());
  displayText = computed(() => (this.mode() === 'edit' ? this.draft() : this.text()));
  chars = computed(() => this.displayText().length);
  words = computed(() => this.displayText().trim().split(/\s+/).filter((w) => w.length > 0).length);

  statusKind = computed(() => {
    if (this.status() === 'saving') return 'saving';
    if (this.status() === 'error') return 'error';
    if (this.dirty()) return 'dirty';
    return 'saved';
  });

  statusIcon = computed(() => {
    const kind = this.statusKind();
    if (kind === 'saving') return 'Clock';
    if (kind === 'error') return 'AlertCircle';
    if (kind === 'dirty') return 'Edit';
    return 'CheckCircle';
  });

  statusText = computed(() => {
    const kind = this.statusKind();
    if (kind === 'saving') return 'Saving to this browser';
    if (kind === 'error') return 'Not saved';
    if (kind === 'dirty') return 'Unsaved changes';
    if (this.isNew()) return 'Nothing written yet';
    return 'Saved ' + this.updatedAt();
  });

  subheading = computed(() => {
    if (this.deleted()) return 'This note was removed from this browser. Start another whenever you like.';
    if (this.isNew()) return 'A blank note. It is kept in this browser as soon as you save it.';
    if (this.mode() === 'edit') return 'Plain text only. Saving replaces the text you had before.';
    return 'Created ' + this.createdAt() + '. Last edited ' + this.updatedAt() + '.';
  });

  clearError = effect(() => {
    const value = this.draft();
    if (value.trim() && this.status() === 'error') {
      this.status.set('idle');
      this.errorMsg.set('');
    }
  });

  stamp() {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const d = new Date();
    const pad = (n) => (n < 10 ? '0' + n : '' + n);
    return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear() + ', ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  startEdit() {
    this.flash.set('');
    this.draft.set(this.text());
    this.mode.set('edit');
  }

  onSubmit(event) {
    event.preventDefault();
    this.save();
  }

  onKeydown(event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      this.save();
    }
  }

  save() {
    const value = this.draft();
    if (!value.trim()) {
      this.errorMsg.set('A note needs some text before it can be saved. Type a line, or delete the note instead.');
      this.status.set('error');
      return;
    }
    this.errorMsg.set('');
    this.flash.set('');
    this.status.set('saving');
    setTimeout(() => {
      const now = this.stamp();
      this.text.set(value);
      this.updatedAt.set(now);
      if (this.isNew()) {
        this.createdAt.set(now);
        this.isNew.set(false);
      }
      this.status.set('idle');
      this.mode.set('read');
      this.flash.set('Saved to this browser at ' + now);
    }, 320);
  }

  discard() {
    this.flash.set('');
    this.errorMsg.set('');
    this.status.set('idle');
    if (this.isNew()) {
      this.draft.set('');
      return;
    }
    this.loading.set(true);
    setTimeout(() => {
      this.draft.set(this.text());
      this.mode.set('read');
      this.loading.set(false);
    }, 260);
  }

  askDelete() {
    this.flash.set('');
    this.confirming.set(true);
  }

  cancelDelete() {
    this.confirming.set(false);
  }

  confirmDelete() {
    this.confirming.set(false);
    this.updatedAt.set(this.stamp());
    this.deleted.set(true);
    this.mode.set('read');
    this.flash.set('');
  }

  startNew() {
    this.noteId.set('note_' + Math.random().toString(36).slice(2, 9));
    this.text.set('');
    this.draft.set('');
    this.isNew.set(true);
    this.deleted.set(false);
    this.status.set('idle');
    this.errorMsg.set('');
    this.flash.set('');
    this.mode.set('edit');
  }
}
