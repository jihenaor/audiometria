import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TextFieldComponent } from '../../atoms/text-field/text-field.component';
import { SelectFieldComponent } from '../../atoms/select-field/select-field.component';
import { FieldGridComponent } from '../../molecules/field-grid/field-grid.component';
import { AppState } from '../../core/state/app.state';

@Component({
  selector: 'app-patient-info',
  standalone: true,
  imports: [CommonModule, TextFieldComponent, SelectFieldComponent, FieldGridComponent],
  template: `
    <app-field-grid [columns]="'repeat(4, minmax(0, 1fr))'">
      <app-text-field
        label="* Nombres"
        [required]="true"
        [model]="state.patient().nombres"
        (modelChange)="state.updatePatient('nombres', $event)"
      />
      <app-text-field
        label="* Apellidos"
        [required]="true"
        [model]="state.patient().apellidos"
        (modelChange)="state.updatePatient('apellidos', $event)"
      />
      <app-select-field
        label="* Tipo Doc."
        [required]="true"
        [options]="docOptions"
        [model]="state.patient().tipoDoc"
        (modelChange)="state.updatePatient('tipoDoc', $event)"
      />
      <app-text-field
        label="* Nro"
        [required]="true"
        [model]="state.patient().nroDoc"
        (modelChange)="state.updatePatient('nroDoc', $event)"
      />
      <app-text-field
        label="* Edad"
        type="number"
        [required]="true"
        [model]="state.patient().edad"
        (modelChange)="state.updatePatient('edad', $event)"
      />
      <app-select-field
        label="* Género"
        [required]="true"
        [options]="genderOptions"
        [model]="state.patient().genero"
        (modelChange)="state.updatePatient('genero', $event)"
      />
      <app-text-field
        label="* Dirección"
        [model]="state.patient().direccion"
        (modelChange)="state.updatePatient('direccion', $event)"
      />
      <app-text-field
        label="* Teléfono"
        [model]="state.patient().telefono"
        (modelChange)="state.updatePatient('telefono', $event)"
      />
      <app-text-field
        label="Correo"
        type="email"
        [model]="state.patient().correo"
        (modelChange)="state.updatePatient('correo', $event)"
      />
      <app-text-field
        label="Empresa"
        [model]="state.patient().empresa"
        (modelChange)="state.updatePatient('empresa', $event)"
      />
      <app-text-field
        label="* Tipo de Examen"
        [model]="state.patient().tipoExamen"
        (modelChange)="state.updatePatient('tipoExamen', $event)"
      />
      <app-text-field
        label="* Ocupación"
        [model]="state.patient().ocupacion"
        (modelChange)="state.updatePatient('ocupacion', $event)"
      />
      <app-text-field
        label="Fecha"
        type="date"
        [model]="state.patient().fecha"
        (modelChange)="state.updatePatient('fecha', $event)"
      />
    </app-field-grid>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `
  ]
})
export class PatientInfoComponent {
  docOptions = [
    { label: 'CC', value: 'CC' },
    { label: 'CE', value: 'CE' },
    { label: 'NIT', value: 'NIT' }
  ];
  genderOptions = [
    { label: 'MASCULINO', value: 'MASCULINO' },
    { label: 'FEMENINO', value: 'FEMENINO' },
    { label: 'OTRO', value: 'OTRO' }
  ];

  constructor(readonly state: AppState) {}
}
