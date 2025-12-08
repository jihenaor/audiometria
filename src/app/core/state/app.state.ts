import { Injectable, computed, signal } from '@angular/core';

export type Patient = {
  id: string;
  nombres: string;
  apellidos: string;
  tipoDoc: string;
  nroDoc: string;
  edad: string;
  genero: string;
  direccion: string;
  telefono: string;
  correo: string;
  empresa: string;
  tipoExamen: string;
  ocupacion: string;
  fecha: string;
  photoDataUrl?: string;
  signatureDataUrl?: string;
};

export type User = {
  name: string;
  role: string;
};

export type AudiogramCell = {
  freq: number;
  vaOd?: number;
  vaOi?: number;
  voOd?: number;
  voOi?: number;
  vaOdCe?: number;
  vaOiCe?: number;
  voOdCe?: number;
  voOiCe?: number;
};

export type ChecklistItem = {
  id: string;
  label: string;
  category: 'antecedente' | 'exposicion';
  value: boolean | null;
};

const EMPTY_PATIENT: Patient = {
  id: '',
  nombres: '',
  apellidos: '',
  tipoDoc: 'CC',
  nroDoc: '',
  edad: '',
  genero: 'MASCULINO',
  direccion: '',
  telefono: '',
  correo: '',
  empresa: '',
  tipoExamen: '',
  ocupacion: '',
  fecha: new Date().toISOString().slice(0, 10),
  photoDataUrl: '',
  signatureDataUrl: ''
};

const MOCK_PATIENTS: Patient[] = [
  {
    id: 'p-001',
    nombres: 'HUANSN',
    apellidos: 'HH',
    tipoDoc: 'CC',
    nroDoc: '99887766',
    edad: '32',
    genero: 'MASCULINO',
    direccion: 'Calle 123 # 45 - 67',
    telefono: '3125550199',
    correo: 'paciente@demo.com',
    empresa: 'ACME Salud',
    tipoExamen: 'INGRESO',
    ocupacion: 'Operario',
    fecha: new Date().toISOString().slice(0, 10),
    photoDataUrl: '',
    signatureDataUrl: ''
  },
  {
    id: 'p-002',
    nombres: 'Maria',
    apellidos: 'Gonzalez',
    tipoDoc: 'CC',
    nroDoc: '12345678',
    edad: '29',
    genero: 'FEMENINO',
    direccion: 'Carrera 50 # 20-30',
    telefono: '3001234567',
    correo: 'maria@example.com',
    empresa: 'Sonido y Salud',
    tipoExamen: 'PERIODICO',
    ocupacion: 'Ingeniera de sonido',
    fecha: new Date().toISOString().slice(0, 10),
    photoDataUrl: '',
    signatureDataUrl: ''
  },
  {
    id: 'p-003',
    nombres: 'Carlos',
    apellidos: 'Restrepo',
    tipoDoc: 'CC',
    nroDoc: '11223344',
    edad: '41',
    genero: 'MASCULINO',
    direccion: 'Av. Central 90',
    telefono: '3115557788',
    correo: 'carlos@example.com',
    empresa: 'Industria Metal',
    tipoExamen: 'INGRESO',
    ocupacion: 'Supervisor',
    fecha: new Date().toISOString().slice(0, 10),
    photoDataUrl: '',
    signatureDataUrl: ''
  }
];

const MOCK_AUDIOGRAM = [
  { freq: 125, vaOd: 10, vaOi: 12, voOd: 8, voOi: 9 },
  { freq: 250, vaOd: 8, vaOi: 10, voOd: 7, voOi: 9 },
  { freq: 500, vaOd: 10, vaOi: 9, voOd: 8, voOi: 7 },
  { freq: 1000, vaOd: 12, vaOi: 11, voOd: 9, voOi: 9 },
  { freq: 2000, vaOd: 10, vaOi: 9, voOd: 10, voOi: 10 },
  { freq: 3000, vaOd: 8, vaOi: 9, voOd: 7, voOi: 8 },
  { freq: 4000, vaOd: 10, vaOi: 12, voOd: 9, voOi: 9 },
  { freq: 6000, vaOd: 9, vaOi: 10, voOd: 8, voOi: 8 },
  { freq: 8000, vaOd: 11, vaOi: 12, voOd: 10, voOi: 10 }
] as const;

@Injectable({ providedIn: 'root' })
export class AppState {
  readonly user = signal<User | null>(null);
  readonly patient = signal<Patient>({ ...EMPTY_PATIENT });
  readonly patientList = signal<Patient[]>(MOCK_PATIENTS);
  readonly selectedPatientId = signal<string | null>(null);

  readonly audiogram = signal<AudiogramCell[]>(MOCK_AUDIOGRAM.map((row) => ({ ...row })));

  readonly checklist = signal<ChecklistItem[]>([
    { id: 'proteccionAuditiva', label: 'Proteccion Auditiva', category: 'antecedente', value: null },
    { id: 'sarampion', label: 'Sarampion', category: 'antecedente', value: null },
    { id: 'paperas', label: 'Paperas', category: 'antecedente', value: null },
    { id: 'sifilis', label: 'Sifilis', category: 'antecedente', value: null },
    { id: 'tbc', label: 'T.B.C', category: 'antecedente', value: null },
    { id: 'polio', label: 'Polio', category: 'antecedente', value: null },
    { id: 'traumaCraneo', label: 'Trauma de Craneo', category: 'antecedente', value: null },
    { id: 'hipertension', label: 'Hipertension Art.', category: 'antecedente', value: null },
    { id: 'diabetes', label: 'Diabetes', category: 'antecedente', value: null },
    { id: 'drogas', label: 'Drogas Ototoxicas', category: 'antecedente', value: null },
    { id: 'mareo', label: 'Mareo', category: 'antecedente', value: null },
    { id: 'amigdalitis', label: 'Amigdalitis', category: 'antecedente', value: null },
    { id: 'otitis', label: 'Otitis', category: 'antecedente', value: null },
    { id: 'otalgia', label: 'Otalgia', category: 'antecedente', value: null },
    { id: 'alergias', label: 'Alergias', category: 'antecedente', value: null },
    { id: 'otorrea', label: 'Otorrhea', category: 'antecedente', value: null },
    { id: 'acufanos', label: 'Acufanos', category: 'antecedente', value: null },
    { id: 'vertigos', label: 'Vertigos', category: 'antecedente', value: null },
    { id: 'hipoacusia', label: 'Hipoacusia', category: 'antecedente', value: null },
    { id: 'sorderaFamiliar', label: 'Sordera familiar', category: 'antecedente', value: null },
    { id: 'cirugiasOido', label: 'Cirugias de Oido', category: 'antecedente', value: null },
    { id: 'tiroCaza', label: 'Tiro o Caza', category: 'exposicion', value: null },
    { id: 'tejido', label: 'Tejo', category: 'exposicion', value: null },
    { id: 'discoteca', label: 'Discoteca', category: 'exposicion', value: null },
    { id: 'audifonos', label: 'Uso de Audifonos', category: 'exposicion', value: null },
    { id: 'ruidoAmbiental', label: 'Ruido Ambiental', category: 'exposicion', value: null },
    { id: 'servicioMilitar', label: 'Servicio Militar', category: 'exposicion', value: null },
    { id: 'ruidoMoto', label: 'Uso de Moto', category: 'exposicion', value: null },
    { id: 'ruidosos', label: 'Espectaculos Ruidosos', category: 'exposicion', value: null }
  ]);

  readonly antecedenteChecklist = computed(() => this.checklist().filter((c) => c.category === 'antecedente'));
  readonly exposicionChecklist = computed(() => this.checklist().filter((c) => c.category === 'exposicion'));
  readonly selectedPatient = computed(() =>
    this.patientList().find((p) => p.id === this.selectedPatientId()) ?? null
  );

  login(username: string) {
    this.user.set({ name: username, role: 'Fonoaudiologa' });
  }

  logout() {
    this.user.set(null);
    this.clearSelection();
  }

  clearSelection() {
    this.selectedPatientId.set(null);
    this.patient.set({ ...EMPTY_PATIENT });
  }

  selectPatient(id: string) {
    this.selectedPatientId.set(id);
    const found = this.patientList().find((p) => p.id === id);
    this.patient.set(found ? { ...found } : { ...EMPTY_PATIENT });
  }

  registerPatient(partial: Partial<Patient>) {
    const newPatient: Patient = {
      ...EMPTY_PATIENT,
      ...partial,
      id: partial.id ?? `p-${Date.now().toString(36)}`,
      fecha: partial.fecha ?? new Date().toISOString().slice(0, 10)
    };
    this.patientList.update((list) => [...list, newPatient]);
    this.selectPatient(newPatient.id);
  }

  updatePatient<K extends keyof Patient>(field: K, value: Patient[K]) {
    this.patient.update((curr) => ({ ...curr, [field]: value }));
  }

  updateChecklist(id: string, value: boolean) {
    this.checklist.update((items) =>
      items.map((item) => (item.id === id ? { ...item, value } : item))
    );
  }

  updateAudiogramCell(freq: number, key: keyof Omit<AudiogramCell, 'freq'>, value: number | undefined) {
    this.audiogram.update((rows) =>
      rows.map((row) => (row.freq === freq ? { ...row, [key]: value } : row))
    );
  }

  loadMockData() {
    const idToUse = this.selectedPatientId() ?? 'p-001';
    this.selectPatient(idToUse);
    this.audiogram.set(MOCK_AUDIOGRAM.map((row) => ({ ...row })));
    this.checklist.update((items) =>
      items.map((item, idx) => ({
        ...item,
        value: idx % 3 === 0 ? true : idx % 3 === 1 ? false : null
      }))
    );
  }
}
