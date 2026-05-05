import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { NotificacionRequest, NotificacionLocal } from './notificacion.model';

const HISTORIAL_KEY = 'cb_notificaciones_historial';

@Injectable({ providedIn: 'root' })
export class NotificacionService {
    private readonly url = `${environment.apiBaseUrl}/api/notificaciones`;

    constructor(private http: HttpClient) { }


    enviar(req: NotificacionRequest): Observable<string> {
        return this.http.post(
            `${this.url}/enviar`, req, { responseType: 'text' }
        ).pipe(
            tap(() => this.guardarLocal({ ...req, fecha: new Date().toISOString(), estado: 'ENVIADA', id: crypto.randomUUID() })),
            catchError(err => {
                this.guardarLocal({ ...req, fecha: new Date().toISOString(), estado: 'ERROR', id: crypto.randomUUID() });
                return throwError(() => err);
            })
        );
    }


    getHistorialLocal(): NotificacionLocal[] {
        try {
            const raw = localStorage.getItem(HISTORIAL_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch { return []; }
    }

    limpiarHistorial(): void {
        localStorage.removeItem(HISTORIAL_KEY);
    }

    private guardarLocal(n: NotificacionLocal): void {
        const lista = this.getHistorialLocal();
        lista.unshift(n);
        if (lista.length > 50) lista.splice(50);
        localStorage.setItem(HISTORIAL_KEY, JSON.stringify(lista));
    }
}
