import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cita, CitaRequest, EstadoCita } from './cita.model';

@Injectable({ providedIn: 'root' })
export class CitaService {
    private readonly url = `${environment.apiBaseUrl}/api/citas`;

    constructor(private http: HttpClient) { }

    getAll(): Observable<Cita[]> {
        return this.http.get<Cita[]>(this.url);
    }

    getById(id: number): Observable<Cita> {
        return this.http.get<Cita>(`${this.url}/${id}`);
    }


    getByPaciente(pacienteId: number): Observable<Cita[]> {
        return this.http.get<Cita[]>(`${this.url}/paciente/${pacienteId}`);
    }


    getByMedico(medicoId: number): Observable<Cita[]> {
        return this.http.get<Cita[]>(`${this.url}/medico/${medicoId}`);
    }

    create(req: CitaRequest): Observable<Cita> {
        return this.http.post<Cita>(this.url, req);
    }

    update(id: number, req: CitaRequest): Observable<Cita> {
        return this.http.put<Cita>(`${this.url}/${id}`, req);
    }

    updateEstado(id: number, estado: Extract<EstadoCita, 'COMPLETADA' | 'CANCELADA'>): Observable<Cita> {
        return this.http.patch<Cita>(`${this.url}/${id}/estado`, { estado });
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}
