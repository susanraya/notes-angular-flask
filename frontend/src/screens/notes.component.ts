// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="mx-auto w-full max-w-[1240px] px-[16px] pb-[40px] pt-[20px]"
     [style.font-family]="brand.fontBody" [style.color]="brand.primaryColor">

  <!-- Hero band -->
  <section class="rounded-[50px] p-[20px] sm:p-[20px] sm:px-[40px] sm:py-[40px]"
           [style.background-color]="surface" [style.box-shadow]="depth">
    <div class="grid gap-[20px] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
      <div class="max-w-[620px]">
        <h1 class="text-[34px] leading-[1.15] font-semibold tracking-[-0.01em]"
            [style.font-family]="brand.fontHeading">Your notes</h1>
        <p class="mt-[12px] text-[15px] leading-[1.55]" [style.color]="brand.neutralColor">
          Plain text, one flat list, newest edit at the top. Nothing leaves this browser.
        </p>

        <form class="mt-[20px] flex flex-wrap items-end gap-[12px]" (submit)="$event.preventDefault()">
          <div class="min-w-[240px] flex-1">
            <label uiLabel for="note-search" class="block text-[12px] font-medium"
                   [style.color]="brand.neutralColor">Search your notes</label>
            <div class="relative mt-[8px]">
              <ui-icon name="Search" aria-hidden="true"
                       class="pointer-events-none absolute left-[16px] top-1/2 h-4 w-4 -translate-y-1/2"
                       [style.color]="brand.neutralColor"></ui-icon>
              <input uiInput id="note-search" name="q" type="search" autocomplete="off"
                     [(ngModel)]="query"
                     placeholder="meter reading, Gent, sourdough"
                     class="h-[48px] w-full rounded-[50px] border-0 pl-[40px] pr-[40px] text-[15px]"
                     [style.background-color]="brand.backgroundColor"
                     [style.box-shadow]="depth" [style.color]="brand.primaryColor" />
              @if (query()) {
                <button type="button" (click)="clearSearch()" aria-label="Clear the search box"
                        class="absolute right-[7px] top-1/2 flex h-[36px] w-[36px] -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 motion-reduce:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                        [style.transition-timing-function]="ease"
                        [style.color]="brand.neutralColor">
                  <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
                </button>
              }
            </div>
          </div>

          <button uiButton type="button" size="lg" (click)="navigate('note')"
                  class="h-[48px] rounded-[50px] px-[20px] text-[15px] font-medium transition-transform duration-200 hover:-translate-y-[1px] motion-reduce:transform-none"
                  [style.transition-timing-function]="ease"
                  [style.background-color]="brand.accentColor"
                  [style.color]="'rgb(255,255,255)'">
            <ui-icon name="Plus" class="mr-[8px] h-4 w-4" aria-hidden="true"></ui-icon>
            New note
          </button>
        </form>
      </div>

      <ul class="flex flex-wrap gap-[8px] lg:justify-end">
        <li>
          <span uiBadge variant="success" class="rounded-full px-[12px] py-[7px] text-[12px]">
            <ui-icon name="Check" class="mr-[7px] h-3.5 w-3.5" aria-hidden="true"></ui-icon>
            Saved in this browser
          </span>
        </li>
        <li>
          <span uiBadge variant="secondary" class="rounded-full px-[12px] py-[7px] text-[12px]">
            No account, no sign-in
          </span>
        </li>
        <li>
          <span uiBadge variant="secondary" class="rounded-full px-[12px] py-[7px] text-[12px]"
                style="font-variant-numeric: tabular-nums">
            <ui-icon name="Clock" class="mr-[7px] h-3.5 w-3.5" aria-hidden="true"></ui-icon>
            Read from this device {{ lastRead() }}
          </span>
        </li>
      </ul>
    </div>
  </section>

  <!-- List region -->
  <section class="mt-[40px]" aria-labelledby="list-heading">
    <div class="flex flex-wrap items-baseline justify-between gap-[12px]">
      <h2 id="list-heading" class="text-[17px] font-semibold" [style.font-family]="brand.fontHeading">
        @if (query()) { Matching notes } @else { All notes }
      </h2>
      <p class="text-[13px]" [style.color]="brand.neutralColor" style="font-variant-numeric: tabular-nums"
         aria-live="polite">
        @if (status() === 'loading') { Opening the local store on this device }
        @else if (query()) { {{ results().length }} of {{ notes().length }} notes match "{{ query() }}" }
        @else { {{ notes().length }} notes, most recently edited first }
      </p>
    </div>

    <hr uiSeparator class="mt-[12px] border-0 h-px" [style.background-color]="hairline" />

    @if (status() === 'blocked') {
      <div uiCard class="mt-[20px] rounded-[16px] border-0 p-[20px]"
           [style.background-color]="surface" [style.box-shadow]="depth" role="alert">
        <div class="flex gap-[12px]">
          <ui-icon name="AlertCircle" class="mt-[2px] h-5 w-5 shrink-0" aria-hidden="true"
                   [style.color]="brand.accentColor"></ui-icon>
          <div>
            <h3 class="text-[15px] font-semibold">This browser is blocking the notes store</h3>
            <p class="mt-[8px] max-w-[64ch] text-[13px] leading-[1.6]" [style.color]="brand.neutralColor">
              The app keeps every note in this browser's IndexedDB. A private window, or a setting that blocks
              site data for this page, stops it from opening. Allow site data here or open the app in a normal
              window, then check again. Your search text is still in the box.
            </p>
            <button uiButton type="button" variant="secondary" (click)="recheck()"
                    class="mt-[16px] h-[44px] rounded-[50px] px-[20px] text-[14px]">
              Check this browser again
            </button>
          </div>
        </div>
      </div>
    } @else if (status() === 'loading') {
      <ul class="mt-[20px] grid gap-[16px] sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        @for (s of skeletons; track s) {
          <li class="animate-pulse rounded-[16px] p-[20px] motion-reduce:animate-none"
              [style.background-color]="surface" [style.box-shadow]="depth">
            <div class="h-[14px] w-3/4 rounded-full" [style.background-color]="hairline"></div>
            <div class="mt-[12px] h-[12px] w-full rounded-full" [style.background-color]="hairline"></div>
            <div class="mt-[8px] h-[12px] w-5/6 rounded-full" [style.background-color]="hairline"></div>
            <div class="mt-[20px] h-[11px] w-[90px] rounded-full" [style.background-color]="hairline"></div>
          </li>
        }
      </ul>
    } @else if (notes().length === 0) {
      <div class="mt-[20px] rounded-[16px] p-[20px]" [style.background-color]="surface" [style.box-shadow]="depth">
        <ui-empty title="Nothing written down yet"
                  description="Notes you write stay on this device. Start with the thing you are afraid of forgetting.">
          <button uiButton type="button" (click)="navigate('note')"
                  class="h-[44px] rounded-[50px] px-[20px] text-[14px] font-medium"
                  [style.background-color]="brand.accentColor" [style.color]="'rgb(255,255,255)'">
            <ui-icon name="Plus" class="mr-[8px] h-4 w-4" aria-hidden="true"></ui-icon>
            Write your first note
          </button>
        </ui-empty>
      </div>
    } @else if (results().length === 0) {
      <div class="mt-[20px] rounded-[16px] p-[20px]" [style.background-color]="surface" [style.box-shadow]="depth">
        <ui-empty [title]="'No note contains ' + quoted()"
                  description="Search looks at the whole text of every note on this device. Try a shorter word, or clear the search to see all of them again.">
          <button uiButton type="button" variant="secondary" (click)="clearSearch()"
                  class="h-[44px] rounded-[50px] px-[20px] text-[14px]">
            Clear the search
          </button>
        </ui-empty>
      </div>
    } @else {
      <ul class="mt-[20px] grid gap-[16px] sm:grid-cols-2 lg:grid-cols-3">
        @for (note of results(); track note.id) {
          <li>
            <button type="button" (click)="open(note)"
                    class="flex h-full w-full flex-col rounded-[16px] p-[20px] text-left transition-transform duration-200 hover:-translate-y-[2px] motion-reduce:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                    [style.transition-timing-function]="ease"
                    [style.background-color]="surface"
                    [style.box-shadow]="depth"
                    [attr.aria-label]="'Open note: ' + headline(note.text)">
              <span class="block text-[15px] font-semibold leading-[1.4]">{{ headline(note.text) }}</span>
              <span class="mt-[8px] block text-[13px] leading-[1.6]" [style.color]="brand.neutralColor">
                {{ body(note.text) }}
              </span>
              <span class="mt-[20px] flex w-full items-center justify-between text-[11px]"
                    [style.color]="brand.neutralColor" style="font-variant-numeric: tabular-nums">
                <span class="inline-flex items-center gap-[7px]">
                  <ui-icon name="Clock" class="h-3.5 w-3.5" aria-hidden="true"></ui-icon>
                  Edited {{ when(note.updated_at) }}
                </span>
                <span class="inline-flex items-center gap-[7px]">
                  {{ wordCount(note.text) }} words
                  <ui-icon name="ChevronRight" class="h-3.5 w-3.5" aria-hidden="true"></ui-icon>
                </span>
              </span>
            </button>
          </li>
        }
      </ul>
    }
  </section>

  <!-- Footer band: the accepted risk, stated plainly -->
  <section class="mt-[40px] rounded-[50px] p-[20px] sm:px-[40px] sm:py-[40px]"
           [style.background-color]="brand.primaryColor" aria-labelledby="local-heading">
    <div class="grid gap-[20px] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
      <div class="max-w-[64ch]">
        <h2 id="local-heading" class="text-[17px] font-semibold" [style.color]="'rgb(255,255,255)'"
            [style.font-family]="brand.fontHeading">This device only</h2>
        <p class="mt-[12px] text-[13px] leading-[1.7]" [style.color]="'rgba(255,255,255,0.78)'">
          Every note here lives in this browser's storage on this device. There is no server copy, no sync to a
          phone, and no export file. If you clear this browser's data or lose the device, the notes go with it.
          The app is free and stays that way: no plan, no billing, no sign-in.
        </p>
      </div>
      <dl class="grid grid-cols-2 gap-x-[20px] gap-y-[12px] text-[13px] lg:text-right"
          style="font-variant-numeric: tabular-nums">
        <dt [style.color]="'rgba(255,255,255,0.7)'">Notes stored</dt>
        <dd class="font-semibold" [style.color]="'rgb(255,255,255)'">{{ notes().length }}</dd>
        <dt [style.color]="'rgba(255,255,255,0.7)'">Oldest note</dt>
        <dd class="font-semibold" [style.color]="'rgb(255,255,255)'">28 Nov 2026</dd>
        <dt [style.color]="'rgba(255,255,255,0.7)'">Backups</dt>
        <dd class="font-semibold" [style.color]="'rgb(255,255,255)'">None</dd>
      </dl>
    </div>
  </section>
</div>
`;

@Component({
  selector: "app-notes-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  ease = 'cubic-bezier(0.3, 1.4, 0.5, 1)';
  depth = 'rgba(255, 255, 255, 0.7) 0px 0px 8px 2px, rgba(22, 20, 31, 0.09) 0px 0px 0px 1px inset';
  surface = 'rgba(255, 255, 255, 0.78)';
  hairline = 'rgba(22, 20, 31, 0.12)';
  skeletons = [1, 2, 3, 4, 5, 6];
  NOW = Date.parse('2026-12-11T18:20:00');

  query = signal('');
  status = signal('ready');
  lastRead = signal('18:20');

  notes = signal([
    {
      id: 'n-7c21',
      text: 'Dentist moved to Tuesday 14:40\\nAsk about the night guard, and whether the early slot in January is still open.',
      created_at: '2026-12-04T09:10:00',
      updated_at: '2026-12-11T17:58:00'
    },
    {
      id: 'n-6b04',
      text: 'Flat handover, 3 January\\nElectricity meter 41782, water 0918. Leave both keys and the parking fob on the kitchen counter for Marta.',
      created_at: '2026-12-02T18:22:00',
      updated_at: '2026-12-11T12:31:00'
    },
    {
      id: 'n-5f88',
      text: 'Rye starter timings\\nFeed at 08:00, mix at 20:00, cold proof overnight. 78 percent hydration held its shape better than 82.',
      created_at: '2026-11-21T20:05:00',
      updated_at: '2026-12-10T21:04:00'
    },
    {
      id: 'n-5a10',
      text: 'Books to finish before the holidays\\nThe Dispossessed, half left. Check the garage box, and ask Tomas, he borrowed the Baldwin in October.',
      created_at: '2026-11-30T07:40:00',
      updated_at: '2026-12-09T08:47:00'
    },
    {
      id: 'n-4d73',
      text: 'Bike service list\\nRear brake rubs on the way down Blackford Hill. New chain, bar tape, and the dynamo cable is frayed near the fork.',
      created_at: '2026-11-25T19:00:00',
      updated_at: '2026-12-07T19:12:00'
    },
    {
      id: 'n-3e55',
      text: "Mum's birthday, 3 March\\nShe kept mentioning the ceramics class at the Pleasance. Ask Ruth whether she wants to split it.",
      created_at: '2026-11-19T10:15:00',
      updated_at: '2026-12-05T10:25:00'
    },
    {
      id: 'n-2a19',
      text: 'Gent, late February\\nTwo nights near Patershol. The night train leaves at 19:40 and you change at Brussels just after six.',
      created_at: '2026-11-12T21:48:00',
      updated_at: '2026-12-02T22:06:00'
    },
    {
      id: 'n-1c02',
      text: 'Words I keep getting wrong\\nAccommodate. Liaise. Millennium. Occurrence. Separate, never seperate.',
      created_at: '2026-11-28T16:12:00',
      updated_at: '2026-11-28T16:40:00'
    }
  ]);

  ordered = computed(() =>
    this.notes().slice().sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at))
  );

  results = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.ordered();
    return this.ordered().filter((n) => n.text.toLowerCase().includes(q));
  });

  quoted = computed(() => '"' + this.query().trim() + '"');

  headline(text) {
    return text.split('\n')[0].trim();
  }

  body(text) {
    const rest = text.split('\n').slice(1).join(' ').trim();
    const line = rest || text.trim();
    return line.length > 118 ? line.slice(0, 118).trimEnd() + '...' : line;
  }

  wordCount(text) {
    return text.trim().split(/\s+/).length;
  }

  when(iso) {
    const mins = Math.round((this.NOW - Date.parse(iso)) / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return mins + ' min ago';
    const hrs = Math.round(mins / 60);
    if (hrs < 24) return hrs === 1 ? '1 hr ago' : hrs + ' hr ago';
    const days = Math.round(hrs / 24);
    if (days === 1) return 'yesterday';
    if (days < 7) return days + ' days ago';
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }

  clearSearch() {
    this.query.set('');
  }

  open(note) {
    this.navigate('note');
  }

  recheck() {
    this.status.set('loading');
    setTimeout(() => {
      this.status.set('ready');
      this.lastRead.set('just now');
    }, 900);
  }
}
