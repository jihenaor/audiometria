import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tab-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="tab-bar">
      <button
        *ngFor="let tab of tabs; let idx = index"
        type="button"
        class="tab"
        [class.tab--active]="idx === activeIndex"
        (click)="activeIndex = idx"
      >
        {{ tab }}
      </button>
    </div>
    <ng-content></ng-content>
  `,
  styles: [
    `
      .tab-bar {
        display: flex;
        gap: 4px;
        background: var(--bg-10);
        padding: 6px;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border-200);
      }
      .tab {
        padding: 8px 12px;
        border-radius: var(--radius-sm);
        border: 1px solid transparent;
        background: transparent;
        cursor: pointer;
        font-weight: 700;
        color: var(--text-700);
      }
      .tab--active {
        background: white;
        border-color: var(--border-200);
        color: var(--text-900);
        box-shadow: 0 4px 10px rgba(17, 23, 41, 0.08);
      }
    `
  ]
})
export class TabBarComponent {
  @Input() tabs: string[] = [];
  @Input() activeIndex = 0;
}
