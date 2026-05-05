import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PacienteService } from './paciente.service';
import { Paciente } from './paciente.model';
import { ConfirmService } from '../../core/ui/confirm.service';
import { ToastService } from '../../core/ui/toast.service';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { SkeletonModule } from 'primeng/skeleton';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-paciente-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TableModule, InputTextModule, SkeletonModule, ButtonModule],
  template: `
    <div class="p-4 lg:p-6 space-y-5">

      
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="text-xl font-bold text-slate-800 flex items-center gap-2">
            <i class="pi pi-users text-clinical-500 text-lg"></i>
            Pacientes Registrados
          </h2>
          <p class="text-slate-500 text-sm mt-0.5">Base de datos completa de pacientes</p>
        </div>
        <a routerLink="/pacientes/nuevo"
           class="inline-flex items-center gap-2 px-4 py-2 bg-clinical-500 hover:bg-clinical-600
                  text-white text-sm font-medium rounded-lg transition-colors no-underline shadow-sm">
          <i class="pi pi-plus text-xs"></i> Nuevo Paciente
        </a>
      </div>

      @if (loading()) {
        <div class="bg-white rounded-xl shadow-sm border border-slate-100 p-4 space-y-3">
          @for (i of [1,2,3,4,5]; track i) {
            <div class="flex items-center gap-4">
              <p-skeleton shape="circle" size="2.5rem"></p-skeleton>
              <div class="flex-1 space-y-1.5">
                <p-skeleton height="0.875rem" width="35%"></p-skeleton>
                <p-skeleton height="0.75rem" width="20%"></p-skeleton>
              </div>
              <p-skeleton height="1.75rem" width="120px" borderRadius="6px"></p-skeleton>
            </div>
          }
        </div>
      } @else {
        <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <p-table [value]="pacientes()" [paginator]="true" [rows]="10"
            [globalFilterFields]="['nombre','apellido','numeroIdentificacion','telefono']"
            styleClass="p-datatable-sm" #dt>

            <ng-template pTemplate="caption">
              <div class="flex items-center justify-between px-2 py-1">
                <span class="text-sm text-slate-500">{{ pacientes().length }} paciente(s)</span>
                <div class="relative">
                  <i class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                  <input pInputText #s type="text"
                    (input)="dt.filterGlobal(s.value,'contains')"
                    placeholder="Buscar paciente..."
                    class="pl-8 pr-4 py-1.5 text-sm border border-slate-200 rounded-lg w-52
                           focus:outline-none focus:ring-2 focus:ring-clinical-300" />
                </div>
              </div>
            </ng-template>

            <ng-template pTemplate="header">
              <tr class="bg-slate-50">
                <th pSortableColumn="nombre" class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">
                  Paciente <p-sortIcon field="nombre"></p-sortIcon>
                </th>
                <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">Doc. Identidad</th>
                <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">Teléfono</th>
                <th pSortableColumn="fechaNacimiento" class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">
                  Nacimiento <p-sortIcon field="fechaNacimiento"></p-sortIcon>
                </th>
                <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Acciones</th>
              </tr>
            </ng-template>

            <ng-template pTemplate="body" let-p>
              <tr class="border-b border-slate-50 hover:bg-slate-50/70 transition-colors">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                      <span class="text-emerald-700 text-xs font-bold">
                        {{ p.nombre?.charAt(0) ?? '' }}{{ p.apellido?.charAt(0) ?? '' }}
                      </span>
                    </div>
                    <div>
                      <div class="font-medium text-slate-800 text-sm">{{ p.nombre }} {{ p.apellido }}</div>
                      <div class="text-slate-400 text-xs">ID #{{ p.id }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3 text-sm font-mono text-slate-600">{{ p.numeroIdentificacion || '-' }}</td>
                <td class="px-4 py-3 text-sm text-slate-600">{{ p.telefono || '-' }}</td>
                <td class="px-4 py-3 text-sm text-slate-600">{{ p.fechaNacimiento || '-' }}</td>
                <td class="px-4 py-3 text-right">
                  <div class="flex items-center justify-end gap-1.5">
                    <a [routerLink]="['/pacientes', p.id, 'editar']"
                       class="px-2.5 py-1 border border-slate-200 text-slate-600 hover:border-clinical-400
                              hover:text-clinical-600 rounded-md text-xs font-medium no-underline transition-colors">
                      <i class="pi pi-pencil text-xs mr-1"></i>Editar
                    </a>
                    <button (click)="onDelete(p)"
                      class="px-2.5 py-1 text-red-500 hover:bg-red-50 hover:border-red-200 border border-transparent
                             rounded-md text-xs font-medium cursor-pointer bg-transparent transition-colors">
                      <i class="pi pi-trash text-xs mr-1"></i>Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            </ng-template>

            <ng-template pTemplate="emptymessage">
              <tr><td colspan="5" class="text-center py-8 text-slate-400">No hay pacientes registrados.</td></tr>
            </ng-template>
          </p-table>
        </div>
      }
    </div>
  `
})
export class PacienteListComponent implements OnInit {
  private readonly svc = inject(PacienteService);
  private readonly confirm = inject(ConfirmService);
  private readonly toast = inject(ToastService);
  private readonly dRef = inject(DestroyRef);

  pacientes = signal<Paciente[]>([]);
  loading = signal(true);

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    this.svc.getAll().pipe(takeUntilDestroyed(this.dRef)).subscribe({
      next: (data: Paciente[]) => { this.pacientes.set(data); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  async onDelete(p: Paciente): Promise<void> {
    const ok = await this.confirm.confirm(`¿Eliminar al paciente ${p.nombre} ${p.apellido}?`);
    if (!ok) return;
    this.svc.delete(p.id!).pipe(takeUntilDestroyed(this.dRef)).subscribe({
      next: () => { this.toast.success('Paciente eliminado.'); this.load(); }
    });
  }
}

