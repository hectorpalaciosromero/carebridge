import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Medicamento } from './medicamento.model';

export interface MedicamentoOption {
    id: number;
    label: string;
}

@Injectable({ providedIn: 'root' })
export class MedicamentoService {
    private readonly url = `${environment.apiBaseUrl}/api/medicamentos`;

    constructor(private http: HttpClient) { }


    getAll(): Observable<Medicamento[]> {
        return this.http.get<Medicamento[]>(this.url);
    }


    getById(id: number): Observable<Medicamento> {
        return this.http.get<Medicamento>(`${this.url}/${id}`);
    }

    getOptions(): Observable<MedicamentoOption[]> {
        return this.http.get<{ id: number; nombre: string }[]>(`${this.url}/options`).pipe(
            map(list => list.map(o => ({ id: o.id, label: o.nombre })))
        );
    }

    searchLocal(term: string): Observable<Medicamento[]> {
        return this.getAll().pipe(
            map(list => list.filter(m =>
                m.nombre.toLowerCase().includes(term.toLowerCase())
            ))
        );
    }


    create(m: Medicamento): Observable<Medicamento> {
        return this.http.post<Medicamento>(this.url, m);
    }


    update(id: number, m: Medicamento): Observable<Medicamento> {
        return this.http.put<Medicamento>(`${this.url}/${id}`, m);
    }


    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}
