import { Especialidad, EstadoDoctor } from '../../core/catalogs/backend-enums';

export interface Horario {
  id?: number;
  dia: string;
  horaInicio: string;
  horaFin: string;
}

export interface Medico {
  id?: number;
  nombre: string;
  apellido: string;
  numeroLicencia?: string;
  telefono?: string;
  email?: string;
  especialidad: Especialidad | '';
  estado?: EstadoDoctor;
  disponible?: boolean;
  tarifaConsulta?: number;
  horarios?: Horario[];

  userId?: number;

  usuario?: {
    id?: number;
    username?: string;
    password?: string;
  };
}
