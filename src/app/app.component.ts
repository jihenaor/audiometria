import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudiologyPageComponent } from './pages/audiology-page/audiology-page.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { PatientGatewayComponent } from './pages/patient-gateway/patient-gateway.component';
import { AppState } from './core/state/app.state';
import { DocumentModalComponent } from './molecules/document-modal/document-modal.component';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    AudiologyPageComponent,
    LoginPageComponent,
    PatientGatewayComponent,
    DocumentModalComponent
  ],
  template: `
    <div class="app-bg">
      <ng-container *ngIf="!state.user(); else authenticated">
        <app-login-page (login)="handleLogin($event.username, $event.password)" />
      </ng-container>

      <ng-template #authenticated>
        <header class="topbar">
          <div class="topbar__brand">
            <div class="title">Panel Audiología</div>
            <div class="subtitle">Sesión de {{ state.user()?.name }}</div>
          </div>
          <div class="topbar__actions">
            <button type="button" (click)="openProposal()">Propuesta</button>
            <button type="button" (click)="state.clearSelection()">Menú pacientes</button>
            <button type="button" class="ghost" (click)="state.logout()">Salir</button>
          </div>
        </header>

        <ng-container *ngIf="!state.selectedPatient(); else ficha">
          <app-patient-gateway />
        </ng-container>
        <ng-template #ficha>
          <app-audiology-page />
        </ng-template>
      </ng-template>

      <app-document-modal
        [open]="proposalOpen()"
        title="Propuesta Comercial y Técnica"
        [content]="proposalContent()"
        (close)="proposalOpen.set(false)"
      />
    </div>
  `,
  styles: [
    `
      .app-bg {
        min-height: 100vh;
        background: radial-gradient(circle at 15% 20%, #f1f4ff, #eef2ff 25%, #fdfdff 50%) no-repeat,
          var(--bg-00);
      }
      .topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 18px 32px;
      }
      .title {
        font-weight: 900;
        font-size: 20px;
      }
      .subtitle {
        color: var(--text-500);
        font-size: 12px;
      }
      .topbar__actions {
        display: inline-flex;
        gap: 10px;
      }
      button {
        padding: 10px 14px;
        border-radius: var(--radius-sm);
        border: 1px solid var(--brand-400);
        background: white;
        cursor: pointer;
        font-weight: 700;
      }
      button.ghost {
        border-color: var(--border-200);
        color: var(--text-700);
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  proposalOpen = signal(false);
  proposalContent = signal('');

  constructor(readonly state: AppState, private readonly http: HttpClient) {}

  handleLogin(username: string, password: string) {
    this.state.login(username);
  }

  openProposal() {
    if (!this.proposalContent()) {
      this.http.get('assets/PROPUESAS.md', { responseType: 'text' }).subscribe({
        next: (text) => {
          this.proposalContent.set(text);
          this.proposalOpen.set(true);
        },
        error: () => {
          this.proposalContent.set('No se pudo cargar la propuesta.');
          this.proposalOpen.set(true);
        }
      });
    } else {
      this.proposalOpen.set(true);
    }
  }
}
