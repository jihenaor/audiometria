import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-field-grid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="grid" [ngStyle]="{ 'grid-template-columns': columns }">
      <ng-content></ng-content>
    </div>
  `,
  styles: [
    `
      .grid {
        display: grid;
        gap: var(--space-3);
      }
    `
  ]
})
export class FieldGridComponent {
  @Input() columns = 'repeat(auto-fit, minmax(180px, 1fr))';
}
