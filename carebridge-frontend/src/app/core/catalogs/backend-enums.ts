
export const ESTADO_CITA_VALUES = [
  'PROGRAMADA',
  'CANCELADA',
  'COMPLETADA'
] as const;

export type EstadoCita = typeof ESTADO_CITA_VALUES[number];

export const ESPECIALIDAD_VALUES = [
  'MEDICINA_GENERAL',
  'CARDIOLOGIA',
  'DERMATOLOGIA',
  'PEDIATRIA',
  'GINECOLOGIA',
  'ORTOPEDIA',
  'NEUROLOGIA',
  'PSIQUIATRIA',
  'OFTALMOLOGIA',
  'OTORRINOLARINGOLOGIA',
  'UROLOGIA',
  'ENDOCRINOLOGIA',
  'GASTROENTEROLOGIA'
] as const;

export type Especialidad = typeof ESPECIALIDAD_VALUES[number];

export const ESTADO_DOCTOR_VALUES = [
  'ACTIVO',
  'INACTIVO'
] as const;

export type EstadoDoctor = typeof ESTADO_DOCTOR_VALUES[number];


export const TIPO_DOCUMENTO_VALUES = [
  'DNI',
  'CE',
  'PASAPORTE'
] as const;

export type TipoDocumento = typeof TIPO_DOCUMENTO_VALUES[number];

export const GENERO_VALUES = [
  'MASCULINO',
  'FEMENINO',
  'OTRO'
] as const;

export type Genero = typeof GENERO_VALUES[number];

export const GRUPO_SANGUINEO_VALUES = [
  'A_POSITIVO',
  'A_NEGATIVO',
  'B_POSITIVO',
  'B_NEGATIVO',
  'AB_POSITIVO',
  'AB_NEGATIVO',
  'O_POSITIVO',
  'O_NEGATIVO'
] as const;

export type GrupoSanguineo = typeof GRUPO_SANGUINEO_VALUES[number];

export const ESTADO_SEGURO_VALUES = [
  'ACTIVO',
  'INACTIVO',
  'PENDIENTE_VERIFICACION',
  'SIN_SEGURO',
  'VENCIDO'
] as const;

export type EstadoSeguro = typeof ESTADO_SEGURO_VALUES[number];

export const PRESENTACION_VALUES = [
  'TABLETA',
  'CAPSULA',
  'JARABE',
  'INYECTABLE',
  'CREMA',
  'GOTAS',
  'SUPOSITORIO',
  'INHALADOR'
] as const;

export type Presentacion = typeof PRESENTACION_VALUES[number];


export function formatEnumLabel(value?: string | null): string {
  if (!value) return '';
  return value
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());
}

export function formatGrupoSanguineo(value?: string | null): string {
  if (!value) return '';
  return value
    .replace('_POSITIVO', '+')
    .replace('_NEGATIVO', '-');
}
