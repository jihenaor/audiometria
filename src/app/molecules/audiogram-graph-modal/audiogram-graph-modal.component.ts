import { Component, EventEmitter, Input, Output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudiogramCell, Patient } from '../../core/state/app.state';

@Component({
  selector: 'app-audiogram-graph-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="overlay" *ngIf="open">
      <div class="dialog">
        <header>
          <div>
            <div class="eyebrow">Audiograma</div>
            <h3>Curvas VA OD / VA OI</h3>
            <div class="sub">Paciente: {{ patient?.nombres }} {{ patient?.apellidos }}</div>
          </div>
          <button type="button" class="ghost" (click)="close.emit()">Cerrar</button>
        </header>

        <div class="chart-wrap">
          <svg viewBox="0 0 640 340" preserveAspectRatio="none">
            <g class="grid">
              <line *ngFor="let y of yLines" [attr.x1]="60" [attr.x2]="620" [attr.y1]="y" [attr.y2]="y" />
              <line *ngFor="let x of xLines" [attr.x1]="x" [attr.x2]="x" [attr.y1]="20" [attr.y2]="300" />
            </g>
            <polyline
              *ngIf="rightPoints().length"
              [attr.points]="rightPoints().join(' ')"
              stroke="#e74c3c"
              fill="none"
              stroke-width="3"
            />
            <g *ngFor="let p of rightPoints()">
              <circle [attr.cx]="p.split(',')[0]" [attr.cy]="p.split(',')[1]" r="4" fill="#e74c3c" />
            </g>

            <polyline
              *ngIf="leftPoints().length"
              [attr.points]="leftPoints().join(' ')"
              stroke="#3498db"
              fill="none"
              stroke-width="3"
            />
            <g *ngFor="let p of leftPoints()">
              <rect
                [attr.x]="p.split(',')[0] - 4"
                [attr.y]="p.split(',')[1] - 4"
                width="8"
                height="8"
                fill="#3498db"
              />
            </g>

            <!-- Axes -->
            <line x1="60" x2="620" y1="300" y2="300" stroke="#1f2937" stroke-width="2" />
            <line x1="60" x2="60" y1="20" y2="300" stroke="#1f2937" stroke-width="2" />

            <!-- Labels -->
            <g class="labels">
              <text *ngFor="let f of frequencies; let i = index" [attr.x]="xLines[i]" y="320">{{ f }}</text>
              <text *ngFor="let d of dbScale; let i = index" x="30" [attr.y]="yLines[i] + 4">{{ d }}</text>
              <text x="320" y="335" text-anchor="middle">Frecuencia (Hz)</text>
              <text x="16" y="170" text-anchor="middle" transform="rotate(-90 16 170)">Intensidad en dB</text>
            </g>
          </svg>
        </div>

        <div class="legend">
          <span><span class="dot red"></span> VA OD</span>
          <span><span class="dot blue square"></span> VA OI</span>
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
        z-index: 45;
        padding: 16px;
      }
      .dialog {
        width: min(1000px, 100%);
        background: white;
        border-radius: var(--radius-lg);
        padding: var(--space-4);
        display: grid;
        gap: var(--space-3);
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
        color: var(--text-500);
        font-size: 13px;
      }
      .chart-wrap {
        width: 100%;
        background: #f8f9ff;
        border: 1px solid var(--border-200);
        border-radius: var(--radius-md);
        padding: var(--space-3);
      }
      svg {
        width: 100%;
        height: auto;
      }
      .grid line {
        stroke: #e5e7eb;
        stroke-width: 1;
      }
      .labels text {
        font-size: 12px;
        fill: #374151;
      }
      .legend {
        display: inline-flex;
        gap: 16px;
        font-weight: 700;
        font-size: 13px;
      }
      .dot {
        display: inline-block;
        width: 12px;
        height: 12px;
        border-radius: 50%;
      }
      .dot.square {
        border-radius: 2px;
      }
      .red {
        background: #e74c3c;
      }
      .blue {
        background: #3498db;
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
export class AudiogramGraphModalComponent {
  @Input() open = false;
  @Input() patient: Patient | null = null;
  @Input() audiogram: AudiogramCell[] | null = null;
  @Output() close = new EventEmitter<void>();

  frequencies = [125, 250, 500, 1000, 2000, 3000, 4000, 6000, 8000];
  dbScale = [0, 10, 20, 30, 40, 50, 60, 70, 80];
  xLines = [60, 110, 160, 210, 260, 310, 360, 435, 520];
  yLines = [300, 262, 224, 186, 148, 110, 72, 34, -4];

  rightPoints = computed(() => this.mapPoints('vaOd'));
  leftPoints = computed(() => this.mapPoints('vaOi'));

  private mapPoints(key: 'vaOd' | 'vaOi') {
    if (!this.audiogram?.length) return [] as string[];
    return this.audiogram.map((row, idx) => {
      const val = row[key] ?? 0;
      const maxDb = 80;
      const y = 300 - (val / maxDb) * 240;
      const x = this.xLines[idx] ?? 60 + idx * 50;
      return `${x},${y}`;
    });
  }
}
