import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Cita } from '../citas/cita.model';
import { Medico } from '../medicos/medico.model';
import { Paciente } from '../pacientes/paciente.model';
import { Medicamento } from '../medicamentos/medicamento.model';

export interface ResumenReporte {
    totalCitas: number;
    citasProgramadas: number;
    citasCompletadas: number;
    citasCanceladas: number;
    totalMedicos: number;
    totalPacientes: number;
    totalMedicamentos: number;
}

@Injectable({ providedIn: 'root' })
export class ReportesService {
    private readonly citas = `${environment.apiBaseUrl}/api/citas`;
    private readonly medicos = `${environment.apiBaseUrl}/api/medicos`;
    private readonly pacientes = `${environment.apiBaseUrl}/api/pacientes`;
    private readonly medicamentos = `${environment.apiBaseUrl}/api/medicamentos`;

    constructor(private http: HttpClient) { }

    getCitas(): Observable<Cita[]> {
        return this.http.get<Cita[]>(this.citas);
    }

    getMedicos(): Observable<Medico[]> {
        return this.http.get<Medico[]>(this.medicos);
    }

    getPacientes(): Observable<Paciente[]> {
        return this.http.get<Paciente[]>(this.pacientes);
    }

    getMedicamentos(): Observable<Medicamento[]> {
        return this.http.get<Medicamento[]>(this.medicamentos);
    }

    getResumen(): Observable<ResumenReporte> {
        return forkJoin({
            citas: this.getCitas(),
            medicos: this.getMedicos(),
            pacientes: this.getPacientes(),
            medicamentos: this.getMedicamentos()
        }).pipe(
            map(({ citas, medicos, pacientes, medicamentos }) => ({
                totalCitas: citas.length,
                citasProgramadas: citas.filter(c => c.estado === 'PROGRAMADA').length,
                citasCompletadas: citas.filter(c => c.estado === 'COMPLETADA').length,
                citasCanceladas: citas.filter(c => c.estado === 'CANCELADA').length,
                totalMedicos: medicos.length,
                totalPacientes: pacientes.length,
                totalMedicamentos: medicamentos.length
            }))
        );
    }
}
