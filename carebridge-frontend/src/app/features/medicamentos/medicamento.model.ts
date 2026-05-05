import type { Presentacion as BackendPresentacion } from '../../core/catalogs/backend-enums';
export type Presentacion = BackendPresentacion;


export interface Medicamento {
  id?: number;
  nombre: string;
  descripcion?: string;


  principioActivo?: string;
  concentracion?: string;
  presentacion?: Presentacion;
  laboratorio?: string;


  precioUnitario?: number;
  stock?: number;
  stockMinimo?: number;
  requiereReceta?: boolean;
}
