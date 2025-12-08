import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppState, AudiogramCell } from '../../core/state/app.state';

@Component({
  selector: 'app-audiogram-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="audiogram">
      <div class="audiogram__table">
        <table>
          <thead>
            <tr>
              <th>dB / Hz</th>
              <th *ngFor="let freq of frequencies">{{ freq }}</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let rowKey of rowKeys">
              <th>{{ rowKey.label }}</th>
              <td *ngFor="let freq of frequencies">
                <input
                  type="number"
                  [value]="getValue(freq, rowKey.key)"
                  (input)="onValue(freq, rowKey.key, $any($event.target).value)"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="audiogram__notes">
        <section>
          <h4>Otoscopia</h4>
          <div class="notes-grid">
            <label>OD <input type="text" /></label>
            <label>OI <input type="text" /></label>
            <label>Sal. <input type="text" /></label>
          </div>
        </section>
        <section>
          <h4>Presbiacusia</h4>
          <div class="notes-grid">
            <label>OD <input type="text" /></label>
            <label>OI <input type="text" /></label>
            <label>Larsen <input type="text" /></label>
          </div>
        </section>
        <section>
          <h4>Promedio Tono Audible (PTA)</h4>
          <div class="notes-grid">
            <label>OD <input type="text" /></label>
            <label>OI <input type="text" /></label>
            <label>Binaural <input type="text" /></label>
          </div>
        </section>
      </div>
      <div class="audiogram__actions">
        <button type="button">Generar gráfica</button>
      </div>
    </div>
  `,
  styles: [
    `
      .audiogram {
        display: grid;
        gap: var(--space-4);
        margin-top: var(--space-4);
      }
      .audiogram__table {
        overflow: auto;
        border: 1px solid var(--border-200);
        border-radius: var(--radius-md);
        background: white;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        min-width: 760px;
      }
      th,
      td {
        border: 1px solid var(--border-200);
        text-align: center;
        font-size: 12px;
        padding: 6px;
        color: var(--text-900);
      }
      th {
        background: var(--bg-10);
        font-weight: 800;
      }
      input[type='number'],
      input[type='text'] {
        width: 100%;
        border: 1px solid var(--border-200);
        border-radius: var(--radius-sm);
        padding: 6px 8px;
        font-size: 12px;
      }
      .audiogram__notes {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: var(--space-3);
      }
      h4 {
        margin: 0 0 8px 0;
        color: var(--text-700);
      }
      .notes-grid {
        display: grid;
        gap: 6px;
      }
      label {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        color: var(--text-700);
      }
      .audiogram__actions {
        display: flex;
        justify-content: flex-end;
      }
      button {
        padding: 10px 16px;
        border-radius: var(--radius-sm);
        border: none;
        background: linear-gradient(135deg, var(--brand-500), var(--brand-300));
        color: white;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 0 6px 18px rgba(107, 91, 255, 0.3);
      }
    `
  ]
})
export class AudiogramTableComponent {
  frequencies = [125, 250, 500, 1000, 2000, 3000, 4000, 6000, 8000];
  rowKeys: { key: keyof Omit<AudiogramCell, 'freq'>; label: string }[] = [
    { key: 'vaOd', label: 'VA OD' },
    { key: 'vaOi', label: 'VA OI' },
    { key: 'voOd', label: 'VO OD' },
    { key: 'voOi', label: 'VO OI' },
    { key: 'vaOdCe', label: 'VA OD CE' },
    { key: 'vaOiCe', label: 'VA OI CE' },
    { key: 'voOdCe', label: 'VO OD CE' },
    { key: 'voOiCe', label: 'VO OI CE' }
  ];

  constructor(private readonly state: AppState) {}

  getValue(freq: number, key: keyof Omit<AudiogramCell, 'freq'>) {
    return this.state.audiogram().find((row) => row.freq === freq)?.[key] ?? '';
  }

  onValue(freq: number, key: keyof Omit<AudiogramCell, 'freq'>, raw: string) {
    const value = raw === '' ? undefined : Number(raw);
    this.state.updateAudiogramCell(freq, key, value);
  }
}
