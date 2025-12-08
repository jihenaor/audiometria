import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="card" [ngClass]="size">
      <header *ngIf="title" class="card__header">
        <h3>{{ title }}</h3>
        <ng-content select="[card-actions]"></ng-content>
      </header>
      <div class="card__body">
        <ng-content></ng-content>
      </div>
    </section>
  `,
  styles: [
    `
      .card {
        background: var(--bg-card);
        border: 1px solid var(--border-100);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-md);
      }
      .card__header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--space-4) var(--space-5) 0 var(--space-5);
        color: var(--text-900);
      }
      .card__body {
        padding: var(--space-5);
      }
      .compact .card__body {
        padding: var(--space-4);
      }
    `
  ]
})
export class CardComponent {
  @Input() title = '';
  @Input() size: 'normal' | 'compact' = 'normal';
}
