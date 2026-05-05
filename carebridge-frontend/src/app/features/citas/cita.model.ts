
import type { EstadoCita as BackendEstadoCita } from '../../core/catalogs/backend-enums';
export type EstadoCita = BackendEstadoCita;

export interface Cita {
    id?: number;
    fecha: string;          // ISO-8601 (yyyy-MM-dd)
    hora: string;           // ISO-8601 (HH:mm:ss)
    pacienteId: number;
    medicoId: number;
    nombreMedico?: string;  // Hidratado solo en operaciones de lectura (GET)
    motivo: string;
    estado?: EstadoCita;

    diagnostico?: string;
    receta?: string;
    notas?: string;

    costoConsulta?: number;
    coberturaPorcentaje?: number;
    estadoSeguroAlMomento?: string;
}

export interface CitaRequest {
    fecha: string;       // ISO-8601 (yyyy-MM-dd)
    hora: string;        // ISO-8601 (HH:mm)
    pacienteId: number;
    medicoId: number;
    motivo: string;
}
