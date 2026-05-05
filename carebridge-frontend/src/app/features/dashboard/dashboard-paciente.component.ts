import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { CitaService } from '../citas/cita.service';
import { Cita, EstadoCita } from '../citas/cita.model';

@Component({
    selector: 'app-dashboard-paciente',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="page-container">

      
      <div class="dashboard-hero dashboard-hero--paciente">
        <div class="dashboard-hero-content">
          <div class="flex items-center gap-3 mb-1">
            <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <i class="pi pi-user text-white text-sm"></i>
            </div>
            <p class="text-white/70 text-sm font-medium m-0">Portal del Paciente</p>
          </div>
          <h1>Hola, {{ username() }}&nbsp;👋</h1>
          <p class="subtitle">Tu salud, gestionada fácil y segura</p>
        </div>
        <a routerLink="/nueva-cita" class="btn btn-white btn-lg">
          <i class="pi pi-plus-circle"></i>
          Solicitar Cita
        </a>
      </div>

      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon-wrap stat-icon-wrap--default">
            <i class="pi pi-calendar"></i>
          </div>
          <div class="stat-body">
            <span class="stat-value">{{ totalCitas() }}</span>
            <span class="stat-label">Total de Citas</span>
          </div>
        </div>
        <div class="stat-card stat-card--success">
          <div class="stat-icon-wrap stat-icon-wrap--success">
            <i class="pi pi-check-circle"></i>
          </div>
          <div class="stat-body">
            <span class="stat-value">{{ citasProgramadas() }}</span>
            <span class="stat-label">Programadas</span>
          </div>
        </div>
        <div class="stat-card stat-card--info">
          <div class="stat-icon-wrap stat-icon-wrap--info">
            <i class="pi pi-verified"></i>
          </div>
          <div class="stat-body">
            <span class="stat-value">{{ citasCompletadas() }}</span>
            <span class="stat-label">Consultas Realizadas</span>
          </div>
        </div>
        <div class="stat-card stat-card--danger">
          <div class="stat-icon-wrap stat-icon-wrap--danger">
            <i class="pi pi-times-circle"></i>
          </div>
          <div class="stat-body">
            <span class="stat-value">{{ citasCanceladas() }}</span>
            <span class="stat-label">Canceladas</span>
          </div>
        </div>
      </div>

      
      <div class="dashboard-section">
        <div class="section-header">
          <h2><i class="pi pi-calendar-clock"></i> Próximas Citas</h2>
          <a routerLink="/mis-citas" class="btn btn-outline btn-sm">
            Ver todas <i class="pi pi-arrow-right text-xs"></i>
          </a>
        </div>

        @if (cargando()) {
          <div class="loading">
            <div class="spinner" style="border-top-color: var(--primary); border-color: var(--border); width:32px; height:32px; border-width:3px;"></div>
            <span>Cargando citas...</span>
          </div>
        } @else if (proximas().length === 0) {
          <div class="empty-state">
            <i class="pi pi-calendar-times"></i>
            <p>No tienes citas programadas próximamente.</p>
            <a routerLink="/nueva-cita" class="btn btn-primary btn-sm">
              <i class="pi pi-plus"></i> Solicitar mi primera cita
            </a>
          </div>
        } @else {
          <div class="citas-grid">
            @for (c of proximas(); track c.id) {
              <div class="cita-card">
                <div class="cita-card-header">
                  <span class="badge badge-success">
                    <i class="pi pi-check"></i> PROGRAMADA
                  </span>
                  <span class="cita-fecha">{{ formatFecha(c.fecha) }}</span>
                </div>
                <div class="cita-card-body">
                  <div class="cita-detail">
                    <i class="pi pi-clock"></i>
                    <strong>{{ formatHora(c.hora) }}</strong>
                  </div>
                  <div class="cita-detail">
                    <i class="pi pi-user-plus"></i>
                    <span>{{ c.nombreMedico || 'Dr. asignado' }}</span>
                  </div>
                  <div class="cita-detail">
                    <i class="pi pi-file-edit"></i>
                    <span>{{ c.motivo }}</span>
                  </div>
                </div>
              </div>
            }
          </div>
        }
      </div>

      
      <div class="dashboard-section">
        <div class="section-header">
          <h2><i class="pi pi-bolt"></i> Accesos Rápidos</h2>
        </div>
        <div class="quick-links">
          <a routerLink="/nueva-cita" class="quick-link-card">
            <i class="pi pi-calendar-plus"></i>
            <span>Solicitar Cita</span>
          </a>
          <a routerLink="/mis-citas" class="quick-link-card">
            <i class="pi pi-list"></i>
            <span>Mis Citas</span>
          </a>
          <a routerLink="/mis-notificaciones" class="quick-link-card">
            <i class="pi pi-bell"></i>
            <span>Notificaciones</span>
          </a>
        </div>
      </div>

    </div>
  `,
    styles: [`
    .page-container { animation: fadeInUp .4s cubic-bezier(.4,0,.2,1); }
  `]
})
export class DashboardPacienteComponent implements OnInit {
    cargando = signal(true);
    private todasCitas = signal<Cita[]>([]);
    username = signal('');

    constructor(
        private auth: AuthService,
        private citaService: CitaService
    ) { }

    ngOnInit(): void {
        this.username.set(this.auth.username() ?? 'Paciente');
        const pacienteId = this.auth.getPacienteId();
        if (pacienteId) {
            this.citaService.getByPaciente(pacienteId).subscribe({
                next: (data) => { this.todasCitas.set(data); this.cargando.set(false); },
                error: () => this.cargando.set(false)
            });
        } else {
            this.cargando.set(false);
        }
    }

    totalCitas() { return this.todasCitas().length; }
    citasProgramadas() { return this.byEstado('PROGRAMADA'); }
    citasCompletadas() { return this.byEstado('COMPLETADA'); }
    citasCanceladas() { return this.byEstado('CANCELADA'); }

    proximas(): Cita[] {
        return this.todasCitas()
            .filter(c => c.estado === 'PROGRAMADA')
            .sort((a, b) => a.fecha.localeCompare(b.fecha))
            .slice(0, 3);
    }

    formatFecha(fecha: string): string {
        if (!fecha) return '-';
        const [y, m, d] = fecha.split('-');
        return `${d}/${m}/${y}`;
    }

    formatHora(hora: string): string {
        if (!hora) return '';
        return hora.substring(0, 5);
    }

    private byEstado(estado: EstadoCita): number {
        return this.todasCitas().filter(c => c.estado === estado).length;
    }
}

