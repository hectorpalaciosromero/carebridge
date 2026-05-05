import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CitaService } from './cita.service';
import { Cita, EstadoCita } from './cita.model';
import { AuthService } from '../../core/auth/auth.service';
import { MedicoService } from '../medicos/medico.service';
import { PacienteService } from '../pacientes/paciente.service';
import { ConfirmService } from '../../core/ui/confirm.service';
import { ToastService } from '../../core/ui/toast.service';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { SkeletonModule } from 'primeng/skeleton';
import { InputTextModule } from 'primeng/inputtext';

type EstadoSeverity = 'success' | 'info' | 'warning' | 'danger' | 'secondary' | 'contrast' | undefined;

@Component({
  selector: 'app-cita-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TableModule, TagModule, SkeletonModule, InputTextModule],
  template: `
    <div class="p-4 lg:p-6 space-y-5">

      
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="text-xl font-bold text-slate-800 flex items-center gap-2">
            <i class="pi pi-calendar text-clinical-500 text-lg"></i>
            {{ titulo() }}
          </h2>
          <p class="text-slate-500 text-sm mt-0.5">Gestión de agenda médica</p>
        </div>
        @if (auth.isPaciente()) {
          <a routerLink="/nueva-cita"
             class="inline-flex items-center gap-2 px-4 py-2 bg-clinical-500 hover:bg-clinical-600
                    text-white text-sm font-medium rounded-lg transition-colors no-underline shadow-sm">
            <i class="pi pi-plus text-xs"></i> Nueva Cita
          </a>
        }
      </div>

      
      @if (!loading() && citas().length > 0) {
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          @for (stat of stats(); track stat.label) {
            <div class="bg-white rounded-xl border border-slate-100 p-3 shadow-sm">
              <div class="text-2xl font-bold" [class]="stat.color">{{ stat.count }}</div>
              <div class="text-slate-500 text-xs mt-0.5">{{ stat.label }}</div>
            </div>
          }
        </div>
      }

      
      @if (loading()) {
        <div class="bg-white rounded-xl shadow-sm border border-slate-100 p-4 space-y-3">
          @for (i of [1,2,3,4,5]; track i) {
            <div class="flex items-center gap-4">
              <p-skeleton height="2rem" width="70px" borderRadius="6px"></p-skeleton>
              <p-skeleton height="0.875rem" width="30%"></p-skeleton>
              <p-skeleton height="0.875rem" width="20%"></p-skeleton>
              <p-skeleton height="1.5rem" width="90px" borderRadius="1rem" styleClass="ml-auto"></p-skeleton>
            </div>
          }
        </div>
      } @else if (citas().length === 0) {
        <div class="bg-white rounded-xl border-2 border-dashed border-slate-200 p-12 text-center">
          <i class="pi pi-calendar-times text-slate-300 text-5xl mb-3"></i>
          <p class="text-slate-400 font-medium">No hay citas disponibles.</p>
          @if (auth.isPaciente()) {
            <a routerLink="/nueva-cita" class="text-clinical-500 text-sm no-underline hover:underline mt-1 inline-block">
              <i class="pi pi-plus mr-1"></i>Agendar la primera
            </a>
          }
        </div>
      } @else {
        <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <p-table [value]="citas()" [paginator]="true" [rows]="10"
            [globalFilterFields]="['motivo','estado','nombreMedico']"
            [sortField]="'fecha'" [sortOrder]="-1"
            styleClass="p-datatable-sm" #dt>

            <ng-template pTemplate="caption">
              <div class="flex items-center justify-between px-2 py-1">
                <span class="text-sm text-slate-500">{{ citas().length }} cita(s)</span>
                <div class="relative">
                  <i class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                  <input pInputText #s type="text"
                    (input)="dt.filterGlobal(s.value,'contains')"
                    placeholder="Buscar cita..."
                    class="pl-8 pr-4 py-1.5 text-sm border border-slate-200 rounded-lg w-52 focus:outline-none focus:ring-2 focus:ring-clinical-300" />
                </div>
              </div>
            </ng-template>

            <ng-template pTemplate="header">
              <tr class="bg-slate-50">
                <th pSortableColumn="fecha" class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">
                  Fecha / Hora <p-sortIcon field="fecha"></p-sortIcon>
                </th>
                @if (auth.isAdmin() || auth.isPaciente()) {
                  <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">Médico</th>
                }
                @if (auth.isAdmin()) {
                  <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">Paciente ID</th>
                }
                <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">Motivo</th>
                <th pSortableColumn="estado" class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">
                  Estado <p-sortIcon field="estado"></p-sortIcon>
                </th>
                @if (auth.isAdmin()) {
                  <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Acciones</th>
                }
                @if (auth.isMedico()) {
                  <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Acciones</th>
                }
              </tr>
            </ng-template>

            <ng-template pTemplate="body" let-c>
              <tr class="border-b border-slate-50 hover:bg-slate-50/70 transition-colors">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 bg-clinical-50 rounded-lg flex items-center justify-center shrink-0">
                      <i class="pi pi-calendar text-clinical-500 text-xs"></i>
                    </div>
                    <div>
                      <div class="font-medium text-slate-800 text-sm">{{ formatFecha(c.fecha) }}</div>
                      <div class="text-slate-400 text-xs">{{ formatHora(c.hora) }}</div>
                    </div>
                  </div>
                </td>
                @if (auth.isAdmin() || auth.isPaciente()) {
                  <td class="px-4 py-3 text-sm text-slate-700">{{ c.nombreMedico || ('Médico #' + c.medicoId) }}</td>
                }
                @if (auth.isAdmin()) {
                  <td class="px-4 py-3 text-sm text-slate-500 font-mono">#{{ c.pacienteId }}</td>
                }
                <td class="px-4 py-3 text-sm text-slate-600 max-w-xs truncate">{{ c.motivo || '-' }}</td>
                <td class="px-4 py-3">
                  <p-tag [value]="c.estado" [severity]="estadoSeverity(c.estado)"></p-tag>
                </td>
                @if (auth.isAdmin()) {
                  <td class="px-4 py-3 text-right">
                    <button (click)="onDelete(c)"
                      class="px-2.5 py-1 text-red-500 hover:bg-red-50 border border-transparent hover:border-red-200
                             rounded-md text-xs font-medium cursor-pointer bg-transparent transition-colors">
                      <i class="pi pi-trash text-xs mr-1"></i>Eliminar
                    </button>
                  </td>
                }
                @if (auth.isMedico()) {
                  <td class="px-4 py-3 text-right">
                    @if (c.estado === 'PROGRAMADA') {
                      <div class="flex justify-end gap-2">
                        <button
                          (click)="onCambiarEstado(c, 'COMPLETADA')"
                          [disabled]="updatingId() === c.id"
                          class="px-2.5 py-1 text-emerald-700 hover:bg-emerald-50 border border-emerald-200 rounded-md text-xs font-medium cursor-pointer bg-transparent transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                          Completar
                        </button>
                        <button
                          (click)="onCambiarEstado(c, 'CANCELADA')"
                          [disabled]="updatingId() === c.id"
                          class="px-2.5 py-1 text-red-600 hover:bg-red-50 border border-red-200 rounded-md text-xs font-medium cursor-pointer bg-transparent transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                          Cancelar
                        </button>
                      </div>
                    } @else {
                      <span class="text-xs text-slate-400">Sin acciones</span>
                    }
                  </td>
                }
              </tr>
            </ng-template>

            <ng-template pTemplate="emptymessage">
              <tr><td colspan="6" class="text-center py-8 text-slate-400">No se encontraron citas.</td></tr>
            </ng-template>
          </p-table>
        </div>
      }
    </div>
  `
})
export class CitaListComponent implements OnInit {
  readonly auth = inject(AuthService);
  private svc = inject(CitaService);
  private medicoSvc = inject(MedicoService);
  private pacienteSvc = inject(PacienteService);
  private confirm = inject(ConfirmService);
  private toast = inject(ToastService);
  private dRef = inject(DestroyRef);

  citas = signal<Cita[]>([]);
  loading = signal(true);
  updatingId = signal<number | null>(null);

  titulo = computed(() => this.auth.isAdmin() ? 'Todas las Citas' : 'Mis Citas');

  stats = computed(() => {
    const all = this.citas();
    return [
      { label: 'Total', count: all.length, color: 'text-slate-700' },
      { label: 'Programadas', count: all.filter(c => c.estado === 'PROGRAMADA').length, color: 'text-clinical-600' },
      { label: 'Completadas', count: all.filter(c => c.estado === 'COMPLETADA').length, color: 'text-emerald-600' },
      { label: 'Canceladas', count: all.filter(c => c.estado === 'CANCELADA').length, color: 'text-red-500' },
    ];
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    if (this.auth.isAdmin()) {
      this.svc.getAll().pipe(takeUntilDestroyed(this.dRef)).subscribe({
        next: (d: Cita[]) => { this.citas.set(d); this.loading.set(false); },
        error: () => this.loading.set(false)
      });
    } else if (this.auth.isMedico()) {
      const medicoId = this.auth.getMedicoId();
      if (medicoId) { this.cargarMedico(medicoId); }
      else { this.resolverMedicoId(); }
    } else if (this.auth.isPaciente()) {
      const pacienteId = this.auth.getPacienteId();
      if (pacienteId) { this.cargarPaciente(pacienteId); }
      else { this.resolverPacienteId(); }
    }
  }

  private resolverMedicoId(): void {
    const uid = this.auth.userId();
    this.medicoSvc.getAll().pipe(takeUntilDestroyed(this.dRef)).subscribe({
      next: (ms) => {
        const email = this.auth.getEmail()?.trim().toLowerCase();
        const m = ms.find(x =>
          (email && x.email?.trim().toLowerCase() === email) ||
          (uid && x.userId == uid)
        );
        if (!m?.id) {
          this.toast.warning(`No se encontró tu perfil de médico (Buscando email: ${email ?? 'N/A'} o userId: ${uid ?? 'N/A'} en ${ms.length} médicos).`);
          this.loading.set(false);
          return;
        }
        this.auth.setMedicoId(m.id);
        this.cargarMedico(m.id);
      },
      error: () => this.loading.set(false)
    });
  }

  private resolverPacienteId(): void {
    const uid = this.auth.userId();
    if (!uid) { this.loading.set(false); return; }
    this.pacienteSvc.getByUsuarioId(uid).pipe(takeUntilDestroyed(this.dRef)).subscribe({
      next: (p) => {
        if (!p?.id) { this.toast.warning('No se encontró tu perfil de paciente.'); this.loading.set(false); return; }
        this.auth.setPacienteId(p.id);
        this.cargarPaciente(p.id);
      },
      error: () => this.loading.set(false)
    });
  }

  private cargarMedico(id: number): void {
    this.svc.getByMedico(id).pipe(takeUntilDestroyed(this.dRef)).subscribe({
      next: (d: Cita[]) => { this.citas.set(d); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  private cargarPaciente(id: number): void {
    this.svc.getByPaciente(id).pipe(takeUntilDestroyed(this.dRef)).subscribe({
      next: (d: Cita[]) => { this.citas.set(d); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  async onDelete(c: Cita): Promise<void> {
    const ok = await this.confirm.confirm(`¿Eliminar la cita del ${this.formatFecha(c.fecha)}?`);
    if (!ok) return;
    this.svc.delete(c.id!).pipe(takeUntilDestroyed(this.dRef)).subscribe({
      next: () => { this.toast.success('Cita eliminada.'); this.load(); }
    });
  }

  async onCambiarEstado(c: Cita, estado: Extract<EstadoCita, 'COMPLETADA' | 'CANCELADA'>): Promise<void> {
    if (!c.id) return;
    const accion = estado === 'COMPLETADA' ? 'completar' : 'cancelar';
    const ok = await this.confirm.confirm(`¿Deseas ${accion} la cita del ${this.formatFecha(c.fecha)}?`);
    if (!ok) return;

    this.updatingId.set(c.id);
    this.svc.updateEstado(c.id, estado).pipe(takeUntilDestroyed(this.dRef)).subscribe({
      next: () => {
        this.toast.success(`Cita ${estado.toLowerCase()}.`);
        this.load();
        this.updatingId.set(null);
      },
      error: (err) => {
        const msg = err?.error?.message || 'No se pudo actualizar el estado de la cita.';
        this.toast.warning(msg);
        this.updatingId.set(null);
      }
    });
  }

  estadoSeverity(estado: string): EstadoSeverity {
    const map: Record<string, EstadoSeverity> = {
      PROGRAMADA: 'info',
      COMPLETADA: 'success',
      CANCELADA: 'danger',
    };
    return map[estado] ?? 'secondary';
  }

  formatFecha(fecha: string): string {
    if (!fecha) return '-';
    const [y, m, d] = fecha.split('-');
    return `${d}/${m}/${y}`;
  }

  formatHora = (h: string): string => h ? h.substring(0, 5) : '-';
}

