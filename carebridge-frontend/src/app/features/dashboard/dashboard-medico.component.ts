import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { CitaService } from '../citas/cita.service';
import { MedicoService } from '../medicos/medico.service';
import { Cita, EstadoCita } from '../citas/cita.model';

@Component({
  selector: 'app-dashboard-medico',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-container" style="animation: fadeInUp .4s cubic-bezier(.4,0,.2,1);">

      
      <div class="dashboard-hero dashboard-hero--medico">
        <div class="dashboard-hero-content">
          <div class="flex items-center gap-3 mb-1">
            <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <i class="pi pi-user-plus text-white text-sm"></i>
            </div>
            <p class="text-white/70 text-sm font-medium m-0">Panel del Médico</p>
          </div>
          <h1>Dr. {{ username() }}</h1>
          <p class="subtitle">carebridge - Agenda Médica · {{ hoy() }}</p>
        </div>
        <a routerLink="/mis-citas" class="btn btn-white btn-lg">
          <i class="pi pi-calendar"></i>
          Ver mi agenda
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
            <span class="stat-label">Completadas</span>
          </div>
        </div>
        <div class="stat-card stat-card--warning">
          <div class="stat-icon-wrap stat-icon-wrap--warning">
            <i class="pi pi-users"></i>
          </div>
          <div class="stat-body">
            <span class="stat-value">{{ pacientesUnicos() }}</span>
            <span class="stat-label">Pacientes Atendidos</span>
          </div>
        </div>
      </div>

      
      <div class="dashboard-section">
        <div class="section-header">
          <h2><i class="pi pi-calendar-clock"></i> Agenda de Hoy</h2>
          <a routerLink="/mis-citas" class="btn btn-outline btn-sm">
            Agenda completa <i class="pi pi-arrow-right text-xs"></i>
          </a>
        </div>

        @if (cargando()) {
          <div class="loading">
            <div class="spinner" style="border-top-color:var(--clinical); border-color:var(--border); width:32px;height:32px;border-width:3px;"></div>
            <span>Cargando agenda...</span>
          </div>
        } @else if (citasHoy().length === 0) {
          <div class="empty-state">
            <i class="pi pi-check-circle" style="color:var(--success);opacity:.6;"></i>
            <p>No tienes citas programadas para hoy.</p>
            <span class="text-sm text-muted">¡Disfruta tu día libre!</span>
          </div>
        } @else {
          <div class="table-responsive">
            <table class="table">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Paciente ID</th>
                  <th>Motivo</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                @for (c of citasHoy(); track c.id) {
                  <tr>
                    <td>
                      <div class="flex items-center gap-2">
                        <div class="w-8 h-8 rounded-lg flex items-center justify-center"
                             style="background:var(--info-bg);">
                          <i class="pi pi-clock" style="color:var(--info); font-size:.75rem;"></i>
                        </div>
                        <strong>{{ formatHora(c.hora) }}</strong>
                      </div>
                    </td>
                    <td>
                      <span class="badge badge-default">
                        <i class="pi pi-user"></i> #{{ c.pacienteId }}
                      </span>
                    </td>
                    <td>{{ c.motivo }}</td>
                    <td>
                      <span class="badge"
                        [class.badge-success]="c.estado === 'PROGRAMADA'"
                        [class.badge-info]="c.estado === 'COMPLETADA'"
                        [class.badge-error]="c.estado === 'CANCELADA'">
                        {{ c.estado }}
                      </span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>

      
      <div class="dashboard-section">
        <div class="section-header">
          <h2><i class="pi pi-list"></i> Próximas Citas</h2>
        </div>
        @if (proximas().length === 0 && !cargando()) {
          <div class="empty-state">
            <i class="pi pi-calendar-times"></i>
            <p>Sin citas próximas pendientes.</p>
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
                    <i class="pi pi-user"></i>
                    <span>Paciente #{{ c.pacienteId }}</span>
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
          <a routerLink="/mis-citas" class="quick-link-card">
            <i class="pi pi-calendar"></i>
            <span>Mis Citas</span>
          </a>
          <a routerLink="/mis-notificaciones" class="quick-link-card">
            <i class="pi pi-bell"></i>
            <span>Notificaciones</span>
          </a>
        </div>
      </div>

    </div>
  `
})
export class DashboardMedicoComponent implements OnInit {
  cargando = signal(true);
  private todasCitas = signal<Cita[]>([]);
  username = signal('');

  constructor(
    private auth: AuthService,
    private citaService: CitaService,
    private medicoService: MedicoService
  ) { }

  ngOnInit(): void {
    this.username.set(this.auth.username() ?? 'Médico');
    const medicoId = this.auth.getMedicoId();
    if (medicoId) {
      this.cargarCitas(medicoId);
    } else {
      const userId = this.auth.userId();
      if (!userId) { this.cargando.set(false); return; }
      this.medicoService.getAll().subscribe({
        next: (medicos) => {
          const email = this.auth.getEmail();
          const medico = medicos.find(m => email && m.email === email);
          if (medico?.id) {
            this.auth.setMedicoId(medico.id);
            this.cargarCitas(medico.id);
          } else {
            this.cargando.set(false);
          }
        },
        error: () => this.cargando.set(false)
      });
    }
  }

  private cargarCitas(medicoId: number): void {
    this.citaService.getByMedico(medicoId).subscribe({
      next: (data) => { this.todasCitas.set(data); this.cargando.set(false); },
      error: () => this.cargando.set(false)
    });
  }

  hoy(): string {
    return new Date().toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  private todayStr(): string {
    return new Date().toISOString().substring(0, 10);
  }

  citasHoy(): Cita[] {
    return this.todasCitas()
      .filter(c => c.fecha === this.todayStr())
      .sort((a, b) => a.hora.localeCompare(b.hora));
  }

  proximas(): Cita[] {
    return this.todasCitas()
      .filter(c => c.estado === 'PROGRAMADA' && c.fecha > this.todayStr())
      .sort((a, b) => a.fecha.localeCompare(b.fecha))
      .slice(0, 4);
  }

  totalCitas() { return this.todasCitas().length; }
  citasProgramadas() { return this.byEstado('PROGRAMADA'); }
  citasCompletadas() { return this.byEstado('COMPLETADA'); }
  pacientesUnicos() {
    return new Set(this.todasCitas().map(c => c.pacienteId)).size;
  }

  formatFecha(fecha: string): string {
    if (!fecha) return '-';
    const [y, m, d] = fecha.split('-');
    return `${d}/${m}/${y}`;
  }

  formatHora(hora: string): string {
    return hora ? hora.substring(0, 5) : '-';
  }

  private byEstado(estado: EstadoCita): number {
    return this.todasCitas().filter(c => c.estado === estado).length;
  }
}

