import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent } from '../../atoms/card/card.component';
import { TextFieldComponent } from '../../atoms/text-field/text-field.component';
import { PrimaryButtonComponent } from '../../atoms/primary-button/primary-button.component';
import { AppState } from '../../core/state/app.state';

@Component({
  selector: 'app-patient-gateway',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent, TextFieldComponent, PrimaryButtonComponent],
  template: `
    <div class="app-shell gateway">
      <div class="hero">
        <div>
          <div class="eyebrow">Pacientes</div>
          <h2>Consulta o registra un paciente</h2>
          <p>Selecciona un paciente para abrir la ficha audiológica ocupacional.</p>
        </div>
        <div class="count">
          <div class="count__num">{{ state.patientList().length }}</div>
          <div class="count__label">pacientes mock</div>
        </div>
      </div>

      <div class="grid">
        <app-card title="Buscar paciente" size="compact">
          <div class="search">
            <app-text-field
              label="Documento o nombre"
              placeholder="Ej: 99887766 o Maria"
              [(model)]="searchTerm"
            />
            <app-primary-button label="Limpiar" (pressed)="searchTerm = ''" />
          </div>
          <div class="results">
            <div class="result-row result-row--head">
              <span>Nombre</span>
              <span>Documento</span>
              <span>Empresa</span>
              <span></span>
            </div>
            <div class="result-row" *ngFor="let patient of filtered()">
              <span>{{ patient.nombres }} {{ patient.apellidos }}</span>
              <span>{{ patient.tipoDoc }} {{ patient.nroDoc }}</span>
              <span>{{ patient.empresa || 'N/A' }}</span>
              <button type="button" (click)="select(patient.id)">Seleccionar</button>
            </div>
            <div class="empty" *ngIf="!filtered().length">Sin resultados.</div>
          </div>
        </app-card>

        <app-card title="Registrar paciente" size="compact">
          <div class="form">
            <app-text-field label="Nombres" [(model)]="newPatient.nombres" />
            <app-text-field label="Apellidos" [(model)]="newPatient.apellidos" />
            <app-text-field label="Tipo Doc." [(model)]="newPatient.tipoDoc" />
            <app-text-field label="Número Doc." [(model)]="newPatient.nroDoc" />
            <app-text-field label="Edad" type="number" [(model)]="newPatient.edad" />
            <app-text-field label="Género" [(model)]="newPatient.genero" />
            <app-text-field label="Empresa" [(model)]="newPatient.empresa" />
            <app-text-field label="Ocupación" [(model)]="newPatient.ocupacion" />
            <app-primary-button label="Guardar y abrir ficha" (pressed)="register()" />
          </div>
          <p class="hint">El registro es local/mok; al guardar se abre la ficha.</p>
        </app-card>
      </div>
    </div>
  `,
  styles: [
    `
      .gateway {
        display: grid;
        gap: var(--space-4);
      }
      .hero {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: var(--space-5);
        border-radius: var(--radius-lg);
        background: linear-gradient(135deg, var(--brand-500), var(--brand-300));
        color: white;
        box-shadow: var(--shadow-md);
      }
      .eyebrow {
        text-transform: uppercase;
        font-weight: 800;
        letter-spacing: 0.6px;
        font-size: 12px;
      }
      h2 {
        margin: 6px 0;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        gap: var(--space-4);
      }
      .search {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: var(--space-3);
        align-items: end;
      }
      .results {
        margin-top: var(--space-3);
        display: grid;
        gap: 8px;
      }
      .result-row {
        display: grid;
        grid-template-columns: 2fr 1fr 1.2fr auto;
        align-items: center;
        padding: 8px 10px;
        border: 1px solid var(--border-200);
        border-radius: var(--radius-sm);
        background: white;
        gap: 8px;
        font-size: 13px;
      }
      .result-row--head {
        font-weight: 700;
        background: var(--bg-10);
      }
      button {
        padding: 8px 10px;
        border-radius: var(--radius-sm);
        border: 1px solid var(--brand-400);
        background: var(--brand-300);
        color: white;
        cursor: pointer;
        font-weight: 700;
      }
      .empty {
        padding: 8px 4px;
        color: var(--text-500);
        font-size: 13px;
      }
      .form {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: var(--space-3);
      }
      .hint {
        margin: var(--space-3) 0 0;
        font-size: 12px;
        color: var(--text-500);
      }
      .count {
        text-align: center;
      }
      .count__num {
        font-size: 32px;
        font-weight: 900;
      }
      .count__label {
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.6px;
      }
    `
  ]
})
export class PatientGatewayComponent {
  searchTerm = '';
  newPatient = {
    nombres: '',
    apellidos: '',
    tipoDoc: 'CC',
    nroDoc: '',
    edad: '',
    genero: 'MASCULINO',
    empresa: '',
    ocupacion: ''
  };

  filtered = computed(() =>
    this.state
      .patientList()
      .filter((p) =>
        `${p.nombres} ${p.apellidos} ${p.nroDoc}`.toLowerCase().includes(this.searchTerm.toLowerCase())
      )
  );

  constructor(readonly state: AppState) {}

  select(id: string) {
    this.state.selectPatient(id);
  }

  register() {
    this.state.registerPatient({
      ...this.newPatient
    });
  }
}
