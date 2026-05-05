import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';



export interface ValidarSeguroResponse {
  codigoRespuesta: string;
  mensaje: string;
  estadoPoliza: string;
  aseguradora: string;
  numeroPoliza: string;
  fechaVencimiento: string;
  planCobertura: string;
  nombreAsegurado: string;
}

export interface ConsultarCoberturaResponse {
  codigoRespuesta: string;
  mensaje: string;
  porcentajeCobertura: number;
  montoMaximo: number;
  requiereAutorizacion: boolean;
  procedimientoDescripcion: string;
}


@Injectable({ providedIn: 'root' })
export class SeguroService {

  private readonly url = `${environment.apiBaseUrl}/api/seguro`;

  constructor(private http: HttpClient) {}


  validarSeguro(tipoDocumento: string, numeroIdentificacion: string): Observable<ValidarSeguroResponse> {
    return this.http.post<ValidarSeguroResponse>(`${this.url}/validar`, {
      tipoDocumento,
      numeroIdentificacion
    });
  }


  consultarCobertura(numeroPoliza: string, codigoProcedimiento: string): Observable<ConsultarCoberturaResponse> {
    return this.http.post<ConsultarCoberturaResponse>(`${this.url}/cobertura`, {
      numeroPoliza,
      codigoProcedimiento
    });
  }
}
