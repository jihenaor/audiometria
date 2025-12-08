import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../atoms/card/card.component';
import { IconButtonComponent } from '../../atoms/icon-button/icon-button.component';
import { TabBarComponent } from '../../molecules/tab-bar/tab-bar.component';

@Component({
  selector: 'app-audiology-template',
  standalone: true,
  imports: [CommonModule, CardComponent, IconButtonComponent, TabBarComponent],
  template: `
    <div class="template">
      <div class="template__header">
        <div class="template__brand">
          <div class="brand__name">Centro de Servicios Especializados</div>
          <div class="brand__subtitle">Ficha audiológica ocupacional</div>
        </div>
        <div class="template__date">
          <span class="date-label">Fecha</span>
          <div class="date-value">{{ date }}</div>
        </div>
      </div>

      <div class="template__toolbar">
        <app-icon-button icon="💾" label="Guardar" />
        <app-icon-button icon="🧾" label="Imprimir" />
        <app-icon-button icon="⬆" label="Exportar" />
        <app-icon-button icon="👤" label="Paciente" />
        <app-icon-button icon="🧪" label="Cargar demo" (pressed)="requestMock.emit()" />
      </div>

      <app-card size="compact">
        <ng-content></ng-content>
      </app-card>

      <div class="template__tabs">
        <app-tab-bar [tabs]="tabs"></app-tab-bar>
      </div>
    </div>
  `,
  styles: [
    `
      .template__header {
        background: linear-gradient(135deg, var(--brand-500), var(--brand-300));
        color: white;
        border-radius: var(--radius-lg);
        padding: var(--space-5);
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: var(--shadow-md);
      }
      .brand__name {
        text-transform: uppercase;
        font-weight: 900;
        letter-spacing: 0.8px;
        font-size: 18px;
      }
      .brand__subtitle {
        font-weight: 700;
        opacity: 0.9;
        margin-top: 4px;
      }
      .template__date {
        text-align: right;
        font-weight: 700;
      }
      .date-label {
        display: block;
        font-size: 12px;
        opacity: 0.85;
      }
      .date-value {
        background: rgba(255, 255, 255, 0.14);
        padding: 6px 10px;
        border-radius: var(--radius-sm);
        margin-top: 4px;
      }
      .template__toolbar {
        display: flex;
        gap: var(--space-3);
        margin: var(--space-4) 0;
        flex-wrap: wrap;
      }
      .template__tabs {
        margin-top: var(--space-4);
      }
    `
  ]
})
export class AudiologyTemplateComponent {
  @Input() date = '';
  @Output() requestMock = new EventEmitter<void>();
  tabs = ['Antecedentes', 'Audiograma', 'Gráfica', 'Resultados de la Audiometría', 'Recomendaciones'];
}
