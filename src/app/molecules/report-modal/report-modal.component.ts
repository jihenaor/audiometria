import { Component, EventEmitter, Input, Output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Patient, AudiogramCell } from '../../core/state/app.state';

@Component({
  selector: 'app-report-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="overlay" *ngIf="open">
      <div class="dialog">
        <header>
          <div>
            <div class="eyebrow">Ficha audiológica ocupacional</div>
            <h3>Reporte de audiometría</h3>
            <p class="sub">Paciente: {{ patient?.nombres }} {{ patient?.apellidos }}</p>
          </div>
          <button type="button" class="ghost" (click)="close.emit()">Cerrar</button>
        </header>

        <section class="info">
          <div><strong>Fecha:</strong> {{ patient?.fecha }}</div>
          <div><strong>Doc:</strong> {{ patient?.tipoDoc }} {{ patient?.nroDoc }}</div>
          <div><strong>Edad:</strong> {{ patient?.edad }}</div>
          <div><strong>Examen:</strong> {{ patient?.tipoExamen }}</div>
          <div><strong>Empresa:</strong> {{ patient?.empresa || 'N/A' }}</div>
          <div><strong>Ocupación:</strong> {{ patient?.ocupacion || 'N/A' }}</div>
        </section>

        <div class="charts">
          <div class="chart-card">
            <div class="chart-title">Oído derecho</div>
            <svg viewBox="0 0 320 160" preserveAspectRatio="none">
              <polyline
                *ngIf="rightPoints().length"
                [attr.points]="rightPoints().join(' ')"
                stroke="#e74c3c"
                fill="none"
                stroke-width="2"
              />
              <g *ngFor="let p of rightPoints()">
                <circle [attr.cx]="p.split(',')[0]" [attr.cy]="p.split(',')[1]" r="3" fill="#e74c3c" />
              </g>
            </svg>
            <div class="legend"><span class="dot red"></span> VA OD</div>
          </div>

          <div class="chart-card">
            <div class="chart-title">Oído izquierdo</div>
            <svg viewBox="0 0 320 160" preserveAspectRatio="none">
              <polyline
                *ngIf="leftPoints().length"
                [attr.points]="leftPoints().join(' ')"
                stroke="#3498db"
                fill="none"
                stroke-width="2"
              />
              <g *ngFor="let p of leftPoints()">
                <circle [attr.cx]="p.split(',')[0]" [attr.cy]="p.split(',')[1]" r="3" fill="#3498db" />
              </g>
            </svg>
            <div class="legend"><span class="dot blue"></span> VA OI</div>
          </div>
        </div>

        <section class="table">
          <div class="table-head">
            <span>Frecuencia (Hz)</span>
            <span>VA OD</span>
            <span>VA OI</span>
          </div>
          <div class="table-row" *ngFor="let row of audiogram || []">
            <span>{{ row.freq }}</span>
            <span>{{ row.vaOd ?? '-' }}</span>
            <span>{{ row.vaOi ?? '-' }}</span>
          </div>
        </section>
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
  z-index: 40;
  padding: 16px;
}
.dialog {
  width: min(1100px, 100%);
  background: white;
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  display: grid;
  gap: var(--space-4);
  max-height: 90vh;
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
      .sub {
        margin: 4px 0 0;
        color: var(--text-500);
      }
      .info {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: var(--space-2);
        font-size: 13px;
      }
      .charts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: var(--space-4);
      }
      .chart-card {
        border: 1px solid var(--border-200);
        border-radius: var(--radius-md);
        padding: var(--space-3);
        background: #f9fbff;
      }
      .chart-title {
        font-weight: 800;
        margin-bottom: 6px;
      }
      svg {
        width: 100%;
        height: 160px;
        background: white;
        border: 1px dashed var(--border-200);
        border-radius: var(--radius-sm);
      }
      .legend {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        margin-top: 6px;
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        display: inline-block;
      }
      .red {
        background: #e74c3c;
      }
      .blue {
        background: #3498db;
      }
      .table {
        border: 1px solid var(--border-200);
        border-radius: var(--radius-md);
        overflow: hidden;
      }
      .table-head,
      .table-row {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        padding: 10px 12px;
        font-size: 13px;
      }
      .table-head {
        background: var(--bg-10);
        font-weight: 800;
      }
      .table-row:nth-child(odd) {
        background: #fdfdff;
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
export class ReportModalComponent {
  @Input() open = false;
  @Input() patient: Patient | null = null;
  @Input() audiogram: AudiogramCell[] | null = null;
  @Output() close = new EventEmitter<void>();

  private baseX = [0, 40, 80, 120, 160, 200, 240, 280, 320];

  rightPoints = computed(() => this.mapPoints('vaOd'));
  leftPoints = computed(() => this.mapPoints('vaOi'));

  private mapPoints(key: 'vaOd' | 'vaOi') {
    if (!this.audiogram?.length) return [] as string[];
    const maxDb = 120;
    return this.audiogram.map((row, idx) => {
      const val = row[key] ?? 0;
      const y = 160 - (val / maxDb) * 140 - 10;
      const x = this.baseX[idx] ?? idx * 30;
      return `${x},${y}`;
    });
  }
}
