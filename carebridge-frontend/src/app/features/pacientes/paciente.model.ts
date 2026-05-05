import type {
  TipoDocumento as BackendTipoDocumento,
  Genero as BackendGenero,
  GrupoSanguineo as BackendGrupoSanguineo,
  EstadoSeguro as BackendEstadoSeguro
} from '../../core/catalogs/backend-enums';

export type TipoDocumento = BackendTipoDocumento;
export type Genero = BackendGenero;
export type GrupoSanguineo = BackendGrupoSanguineo;
export type EstadoSeguro = BackendEstadoSeguro;


export interface Paciente {
  id?: number;
  nombre: string;
  apellido: string;


  tipoDocumento?: TipoDocumento;
  numeroIdentificacion?: string;


  fechaNacimiento?: string;
  genero?: Genero;
  grupoSanguineo?: GrupoSanguineo;


  telefono?: string;
  email?: string;
  direccion?: string;


  contactoEmergenciaNombre?: string;
  contactoEmergenciaTelefono?: string;

  estadoSeguro?: EstadoSeguro;
  aseguradora?: string;
  numeroPoliza?: string;
  fechaVencimientoPoliza?: string;
  planCobertura?: string;


  usuarioId?: number;
  alergiaIds?: number[];
}
