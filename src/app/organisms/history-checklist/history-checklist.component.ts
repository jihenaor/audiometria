import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RadioToggleComponent } from '../../atoms/radio-toggle/radio-toggle.component';
import { AppState } from '../../core/state/app.state';

@Component({
  selector: 'app-history-checklist',
  standalone: true,
  imports: [CommonModule, RadioToggleComponent],
  template: `
    <div class="panel">
      <div class="panel__header">Antecedentes personales y audiológicos</div>
      <div class="panel__grid">
        <app-radio-toggle
          *ngFor="let item of state.antecedenteChecklist()"
          [name]="item.id"
          [label]="item.label"
          [value]="item.value"
          (valueChange)="state.updateChecklist(item.id, $event)"
        />
      </div>
    </div>

    <div class="panel">
      <div class="panel__header">Exposición industrial o extralaboral al ruido</div>
      <div class="panel__grid">
        <app-radio-toggle
          *ngFor="let item of state.exposicionChecklist()"
          [name]="item.id"
          [label]="item.label"
          [value]="item.value"
          (valueChange)="state.updateChecklist(item.id, $event)"
        />
      </div>
    </div>
  `,
  styles: [
    `
      .panel {
        margin-top: var(--space-4);
        border: 1px solid var(--border-200);
        border-radius: var(--radius-md);
        background: white;
        padding: var(--space-4);
      }
      .panel__header {
        font-weight: 800;
        color: var(--brand-500);
        text-transform: uppercase;
        margin-bottom: var(--space-3);
        letter-spacing: 0.5px;
      }
      .panel__grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: var(--space-3);
      }
    `
  ]
})
export class HistoryChecklistComponent {
  constructor(readonly state: AppState) {}
}
