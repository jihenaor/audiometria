import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

type Recommendation = { label: string; checked: boolean };

@Component({
  selector: 'app-recommendations-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="overlay" *ngIf="open">
      <div class="dialog">
        <header>
          <div>
            <div class="eyebrow">Ficha audiológica</div>
            <h3>Recomendaciones</h3>
          </div>
          <button type="button" class="ghost" (click)="close.emit()">Cerrar</button>
        </header>

        <div class="grid">
          <div class="col">
            <label *ngFor="let r of left" class="row">
              <input type="checkbox" [(ngModel)]="r.checked" />
              <span>{{ r.label }}</span>
            </label>
          </div>
          <div class="col">
            <label *ngFor="let r of right" class="row">
              <input type="checkbox" [(ngModel)]="r.checked" />
              <span>{{ r.label }}</span>
            </label>
          </div>
        </div>

        <div class="notes">
          <label>Observaciones:</label>
          <textarea rows="4" [(ngModel)]="notes"></textarea>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .overlay {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.45);
        display: grid;
        place-items: center;
        z-index: 35;
        padding: 16px;
      }
      .dialog {
        width: min(900px, 100%);
        background: white;
        border-radius: var(--radius-lg);
        padding: var(--space-4);
        display: grid;
        gap: var(--space-4);
        max-height: 85vh;
        overflow: auto;
        box-shadow: 0 14px 40px rgba(0, 0, 0, 0.18);
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .eyebrow {
        text-transform: uppercase;
        font-weight: 800;
        letter-spacing: 0.5px;
        font-size: 12px;
        color: var(--brand-500);
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: var(--space-4);
      }
      .row {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 10px;
        padding: 8px 0;
        align-items: center;
        border-bottom: 1px solid var(--border-200);
        font-size: 14px;
      }
      .row:last-child {
        border-bottom: none;
      }
      input[type='checkbox'] {
        accent-color: var(--brand-500);
      }
      .notes {
        display: grid;
        gap: 6px;
      }
      textarea {
        width: 100%;
        border: 1px solid var(--border-200);
        border-radius: var(--radius-sm);
        padding: 8px 10px;
        font-family: inherit;
        font-size: 14px;
        min-height: 120px;
      }
      button.ghost {
        padding: 10px 14px;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border-200);
        background: white;
        cursor: pointer;
        font-weight: 700;
      }
    `
  ]
})
export class RecommendationsModalComponent {
  @Input() open = false;
  @Output() close = new EventEmitter<void>();

  left: Recommendation[] = [
    { label: 'Realizar Audiometría Clínica', checked: true },
    { label: 'Control Anual', checked: false },
    { label: 'Control Semestral', checked: false },
    { label: 'Utilizar protección auditiva en áreas de ruido', checked: false },
    { label: 'Alternar la diadema por periodos de tiempo determinados', checked: false },
    { label: 'Aplazado por tapón de cerumen que afectan las frecuencias conversacionales', checked: false }
  ];

  right: Recommendation[] = [
    { label: 'No utilizar audífonos', checked: false },
    { label: 'Valoración por ORL', checked: false },
    { label: 'Conducir con las ventanas arriba o cerrada', checked: false },
    { label: 'Realizar Exámenes complementarios audiológico', checked: false },
    { label: 'No utilizar hisopos para higiene auditiva', checked: false }
  ];

  notes = '';
}
