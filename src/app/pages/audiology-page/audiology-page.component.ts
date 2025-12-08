import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudiologyTemplateComponent } from '../../templates/audiology-template/audiology-template.component';
import { PatientInfoComponent } from '../../organisms/patient-info/patient-info.component';
import { HistoryChecklistComponent } from '../../organisms/history-checklist/history-checklist.component';
import { AudiogramTableComponent } from '../../organisms/audiogram-table/audiogram-table.component';
import { AppState } from '../../core/state/app.state';
import { PhotoCaptureComponent } from '../../molecules/photo-capture/photo-capture.component';
import { SignatureModalComponent } from '../../molecules/signature-modal/signature-modal.component';
import { ReportModalComponent } from '../../molecules/report-modal/report-modal.component';
import { RecommendationsModalComponent } from '../../molecules/recommendations-modal/recommendations-modal.component';
import { AudiogramGraphModalComponent } from '../../molecules/audiogram-graph-modal/audiogram-graph-modal.component';

@Component({
  selector: 'app-audiology-page',
  standalone: true,
  imports: [
    CommonModule,
    AudiologyTemplateComponent,
    PatientInfoComponent,
    HistoryChecklistComponent,
    AudiogramTableComponent,
    PhotoCaptureComponent,
    SignatureModalComponent,
    ReportModalComponent,
    RecommendationsModalComponent,
    AudiogramGraphModalComponent
  ],
  template: `
    <div class="app-shell">
      <app-audiology-template [date]="state.patient().fecha" (requestMock)="state.loadMockData()">
        <div class="layout">
          <div class="layout__left">
            <div class="info-panel">
              <div class="info-panel__head">Datos del paciente</div>
              <div class="info-panel__body">
                <app-patient-info />
              </div>
            </div>
          </div>
          <div class="layout__profile">
            <app-photo-capture
              [photo]="state.patient().photoDataUrl || null"
              (photoChange)="onPhoto($event)"
            />
            <button type="button" class="ghost-btn" (click)="openSignature()">Capturar firma</button>
            <div class="signature-preview" *ngIf="state.patient().signatureDataUrl">
              <img [src]="state.patient().signatureDataUrl" alt="Firma" />
            </div>
          </div>
        </div>
        <app-history-checklist />
        <app-audiogram-table />
        <div class="actions-bar">
          <button type="button" class="ghost-btn" (click)="openGraph()">Gráfica</button>
          <button type="button" class="btn" (click)="openReport()">Ver reporte</button>
          <button type="button" class="ghost-btn" (click)="openRecommendations()">Recomendaciones</button>
        </div>
      </app-audiology-template>

      <app-signature-modal
        [open]="signatureOpen()"
        (close)="signatureOpen.set(false)"
        (signed)="onSignature($event)"
      />
      <app-report-modal
        [open]="reportOpen()"
        [patient]="state.patient()"
        [audiogram]="state.audiogram()"
        (close)="reportOpen.set(false)"
      />
      <app-recommendations-modal
        [open]="recsOpen()"
        (close)="recsOpen.set(false)"
      />
      <app-audiogram-graph-modal
        [open]="graphOpen()"
        [patient]="state.patient()"
        [audiogram]="state.audiogram()"
        (close)="graphOpen.set(false)"
      />
    </div>
  `,
  styles: [
    `
      .layout {
        display: grid;
        grid-template-columns: 3fr 1fr;
        gap: var(--space-4);
      }
      .ghost-btn {
        width: 100%;
        padding: 10px;
        border: 1px solid var(--border-200);
        border-radius: var(--radius-sm);
        background: white;
        cursor: pointer;
        font-weight: 700;
      }
      .signature-preview {
        border: 1px dashed var(--border-200);
        border-radius: var(--radius-sm);
        padding: 8px;
        background: var(--bg-10);
      }
      .signature-preview img {
        max-width: 100%;
        display: block;
      }
      .info-panel {
        border: 1px solid var(--border-200);
        border-radius: var(--radius-md);
        background: white;
        box-shadow: var(--shadow-sm);
        overflow: hidden;
        display: grid;
        grid-template-rows: auto 1fr;
        max-height: 75vh;
      }
      .info-panel__head {
        padding: 12px 14px;
        font-weight: 800;
        background: var(--bg-10);
        border-bottom: 1px solid var(--border-200);
      }
      .info-panel__body {
        max-height: 75vh;
        overflow-y: auto;
        padding: var(--space-3);
      }
      .actions-bar {
        margin-top: var(--space-3);
        display: flex;
        justify-content: flex-end;
        gap: var(--space-2);
      }
      .btn {
        padding: 10px 14px;
        border-radius: var(--radius-sm);
        border: 1px solid var(--brand-400);
        background: linear-gradient(135deg, var(--brand-500), var(--brand-300));
        color: white;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 0 6px 18px rgba(107, 91, 255, 0.3);
      }
      @media (max-width: 900px) {
        .layout {
          grid-template-columns: 1fr;
        }
        .info-panel {
          max-height: none;
        }
        .info-panel__body {
          max-height: none;
        }
      }
    `
  ]
})
export class AudiologyPageComponent {
  signatureOpen = signal(false);
  reportOpen = signal(false);
  recsOpen = signal(false);
  graphOpen = signal(false);

  constructor(readonly state: AppState) {}

  onPhoto(photo: string | null) {
    this.state.updatePatient('photoDataUrl', photo || '');
  }

  openSignature() {
    this.signatureOpen.set(true);
  }

  onSignature(dataUrl: string) {
    this.state.updatePatient('signatureDataUrl', dataUrl);
  }

  openReport() {
    this.reportOpen.set(true);
  }

  openRecommendations() {
    this.recsOpen.set(true);
  }

  openGraph() {
    this.graphOpen.set(true);
  }
}
