import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CitaService } from './cita.service';
import { CitaRequest } from './cita.model';
import { MedicoService } from '../medicos/medico.service';
import { Medico } from '../medicos/medico.model';
import { PacienteService } from '../pacientes/paciente.service';
import { AuthService } from '../../core/auth/auth.service';
import { ToastService } from '../../core/ui/toast.service';
import { ESPECIALIDAD_VALUES, formatEnumLabel } from '../../core/catalogs/backend-enums';

/** Mapeo DiaSemana (Java enum) -> numero JS (getDay): 0=Dom */
const DIA_NUM: Record<string, number> = {
  DOMINGO: 0, LUNES: 1, MARTES: 2, MIERCOLES: 3,
  JUEVES: 4, VIERNES: 5, SABADO: 6
};
const DIA_ES: Record<string, string> = {
  LUNES: 'Lunes', MARTES: 'Martes', MIERCOLES: 'Miércoles',
  JUEVES: 'Jueves', VIERNES: 'Viernes', SABADO: 'Sábado', DOMINGO: 'Domingo'
};

interface Slot { fecha: string; hora: string; label: string; }

@Component({
  selector: 'app-cita-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h2><i class="pi pi-calendar-plus"></i> Solicitar Nueva Cita</h2>
        <button class="btn btn-outline" (click)="router.navigate(['/mis-citas'])">
          <i class="pi pi-arrow-left"></i> Volver
        </button>
      </div>

      <div class="form-card">
        <form (ngSubmit)="onSave()">

          <div class="form-step">
            <div class="step-label">
              <span class="step-num">1</span>
              Elige la especialidad
            </div>
            <select [(ngModel)]="especialidadSel" name="especialidad" class="form-control"
              (ngModelChange)="onEspecialidadChange($event)">
              <option value="">- Selecciona una especialidad -</option>
              @for (e of especialidades; track e) {
                <option [value]="e">{{ fmtEsp(e) }}</option>
              }
            </select>
          </div>

          @if (especialidadSel) {
            <div class="form-step">
              <div class="step-label">
                <span class="step-num">2</span>
                Elige tu médico
              </div>
              @if (medicosFiltrados.length === 0) {
                <div class="alert alert-info">
                  <i class="pi pi-info-circle"></i>
                  No hay médicos disponibles para esta especialidad.
                </div>
              } @else {
                <div class="medico-cards">
                  @for (m of medicosFiltrados; track m.id) {
                    <div class="medico-card" [class.selected]="medicoSel?.id === m.id"
                      (click)="onMedicoSelect(m)">
                      <div class="medico-icon">
                        <i class="pi pi-user-plus"></i>
                      </div>
                      <div class="medico-info">
                        <strong>{{ m.nombre }} {{ m.apellido }}</strong>
                        <span class="text-muted">{{ fmtEsp(m.especialidad) }}</span>
                        @if (m.tarifaConsulta) {
                          <span class="tarifa">
                            <i class="pi pi-dollar-sign"></i>
                            {{ m.tarifaConsulta | number:'1.0-0' }} / consulta
                          </span>
                        }
                        @if (m.horarios?.length) {
                          <span class="horario-hint text-muted">
                            <i class="pi pi-clock"></i>
                            {{ m.horarios!.length }} horario(s) registrado(s)
                          </span>
                        } @else {
                          <span class="text-warn">
                            <i class="pi pi-exclamation-triangle"></i>
                            Sin horarios registrados
                          </span>
                        }
                      </div>
                      @if (medicoSel?.id === m.id) {
                        <span class="check">
                          <i class="pi pi-check-circle" style="color:var(--success);font-size:1.25rem;"></i>
                        </span>
                      }
                    </div>
                  }
                </div>
              }
            </div>
          }

          @if (medicoSel) {
            <div class="form-step">
              <div class="step-label">
                <span class="step-num">3</span>
                Elige un horario - próximos 14 días
              </div>

              @if (slots.length === 0) {
                <div class="alert alert-info">
                  <i class="pi pi-info-circle"></i>
                  Este médico aún no tiene horarios registrados. Contacta al administrador.
                </div>
              } @else {
                @for (grupo of slotsPorDia; track grupo.fecha) {
                  <div class="horario-grupo">
                    <div class="dia-label">{{ grupo.diaLabel }}</div>
                    <div class="slots-grid">
                      @for (s of grupo.slots; track s.hora) {
                        <button type="button" class="slot-btn"
                          [class.slot-sel]="slotSel?.fecha === s.fecha && slotSel?.hora === s.hora"
                          (click)="onSlotSelect(s)">
                          {{ s.hora }}
                        </button>
                      }
                    </div>
                  </div>
                }

                @if (slotSel) {
                  <div class="slot-info">
                    <i class="pi pi-map-marker"></i>
                    Seleccionado: <strong>{{ slotSel.label }}</strong>
                  </div>
                }
              }
            </div>
          }

          @if (slotSel) {
            <div class="form-step">
              <div class="step-label">
                <span class="step-num">4</span>
                Motivo de la consulta
              </div>
              <textarea [(ngModel)]="motivo" name="motivo" required
                class="form-control" rows="3"
                placeholder="Describe brevemente el motivo de tu consulta...">
              </textarea>
            </div>
          }

          @if (error()) {
            <div class="alert alert-error">
              <i class="pi pi-exclamation-triangle"></i>
              {{ error() }}
            </div>
          }

          @if (slotSel && medicoSel) {
            <div class="form-actions">
              <button type="button" class="btn btn-outline"
                (click)="router.navigate(['/mis-citas'])">
                <i class="pi pi-times"></i> Cancelar
              </button>
              <button type="submit" class="btn btn-primary" [disabled]="loading()">
                @if (loading()) {
                  <span class="spinner"></span> Agendando...
                } @else {
                  <i class="pi pi-check"></i> Confirmar Cita
                }
              </button>
            </div>
          }

        </form>
      </div>
    </div>
  `
})
export class CitaFormComponent implements OnInit {

  loading = signal(false);
  error = signal('');

  private todosMedicos: Medico[] = [];

  especialidadSel = '';
  medicosFiltrados: Medico[] = [];
  medicoSel: Medico | null = null;
  slots: Slot[] = [];
  slotsPorDia: { fecha: string; diaLabel: string; slots: Slot[] }[] = [];
  slotSel: Slot | null = null;
  motivo = '';

  especialidades = [...ESPECIALIDAD_VALUES];

  constructor(
    private citaService: CitaService,
    private medicoService: MedicoService,
    private pacienteService: PacienteService,
    public auth: AuthService,
    public router: Router,
    private toast: ToastService
  ) { }

  ngOnInit(): void {
    this.medicoService.getAll().subscribe({
      next: (medicos) => { this.todosMedicos = medicos; },
      error: () => this.error.set('No se pudieron cargar los médicos. Verifica la conexión.')
    });
  }

  onEspecialidadChange(esp: string): void {
    this.medicosFiltrados = esp
      ? this.todosMedicos.filter(m =>
        m.especialidad === esp &&
        (m.estado ?? 'ACTIVO') === 'ACTIVO' &&
        m.disponible !== false
      )
      : [];
    this.medicoSel = null;
    this.slots = [];
    this.slotsPorDia = [];
    this.slotSel = null;
  }

  onMedicoSelect(m: Medico): void {
    this.medicoSel = m;
    this.slotSel = null;
    this.generarSlots(m);
  }

  onSlotSelect(s: Slot): void {
    this.slotSel = s;
  }

  onSave(): void {
    this.error.set('');
    if (!this.medicoSel) { this.error.set('Selecciona un médico.'); return; }
    if (!this.slotSel) { this.error.set('Selecciona un horario.'); return; }
    if (!this.motivo?.trim()) { this.error.set('El motivo es requerido.'); return; }

    this.loading.set(true);

    const pacienteId = this.auth.getPacienteId();

    if (pacienteId) {
      this.enviarCita(pacienteId);
    } else {
      const userId = this.auth.userId();
      if (!userId) {
        this.loading.set(false);
        this.error.set('Sesión inválida. Por favor vuelve a iniciar sesión.');
        return;
      }
      this.pacienteService.getByUsuarioId(userId).subscribe({
        next: (p) => {
          if (!p?.id) {
            this.loading.set(false);
            this.error.set('No se encontró tu perfil de paciente. Contacta al administrador.');
            return;
          }
          this.auth.setPacienteId(p.id);
          this.enviarCita(p.id);
        },
        error: () => {
          this.loading.set(false);
          this.error.set('No se encontró tu perfil de paciente. Contacta al administrador.');
        }
      });
    }
  }

  private enviarCita(pacienteId: number): void {
    const request: CitaRequest = {
      pacienteId,
      medicoId: this.medicoSel!.id!,
      fecha: this.slotSel!.fecha,
      hora: this.slotSel!.hora,
      motivo: this.motivo.trim()
    };

    this.citaService.create(request).subscribe({
      next: () => {
        this.toast.success('¡Cita agendada exitosamente!');
        this.router.navigate(['/mis-citas']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.message ?? 'Error al agendar la cita. Intenta de nuevo.');
      }
    });
  }

  private generarSlots(medico: Medico): void {
    const result: Slot[] = [];

    if (!medico.horarios?.length) {
      this.slots = [];
      this.slotsPorDia = [];
      return;
    }

    const hoy = new Date();

    for (let d = 1; d <= 14; d++) {
      const fecha = new Date(hoy);
      fecha.setDate(hoy.getDate() + d);
      const numDia = fecha.getDay();

      const horario = medico.horarios.find(
        h => DIA_NUM[h.dia?.toUpperCase()] === numDia
      );
      if (!horario) continue;

      const inicio = this.parseHora(horario.horaInicio);
      const fin = this.parseHora(horario.horaFin);
      if (inicio === null || fin === null) continue;

      const fechaStr = this.toDateStr(fecha);
      const diaStr = DIA_ES[horario.dia?.toUpperCase()] ?? horario.dia;
      const fechaLabel = this.toDateLabel(fecha);

      for (let h = inicio; h <= fin; h++) {
        const horaStr = `${String(h).padStart(2, '0')}:00`;
        result.push({
          fecha: fechaStr,
          hora: horaStr,
          label: `${diaStr} ${fechaLabel} - ${horaStr}`
        });
      }
    }

    this.slots = result;

    const mapa = new Map<string, { fecha: string; diaLabel: string; slots: Slot[] }>();
    for (const slot of result) {
      if (!mapa.has(slot.fecha)) {
        mapa.set(slot.fecha, {
          fecha: slot.fecha,
          diaLabel: slot.label.split(' - ')[0],
          slots: []
        });
      }
      mapa.get(slot.fecha)!.slots.push(slot);
    }
    this.slotsPorDia = [...mapa.values()];
  }

  private parseHora(hora: string): number | null {
    if (!hora) return null;
    const h = parseInt(hora.split(':')[0], 10);
    return isNaN(h) ? null : h;
  }

  private toDateStr(d: Date): string {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${dd}`;
  }

  private toDateLabel(d: Date): string {
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  fmtEsp(esp: string): string {
    return formatEnumLabel(esp);
  }
}
