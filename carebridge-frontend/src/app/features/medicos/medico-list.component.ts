import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MedicoService } from './medico.service';
import { Medico } from './medico.model';
import { ConfirmService } from '../../core/ui/confirm.service';
import { ToastService } from '../../core/ui/toast.service';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { SkeletonModule } from 'primeng/skeleton';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

@Component({
  selector: 'app-medico-list',
  standalone: true,
  imports: [
    CommonModule, RouterLink, FormsModule,
    TableModule, ButtonModule, TagModule,
    InputTextModule, SkeletonModule, ConfirmDialogModule
  ],
  template: `
    <div class="p-4 lg:p-6 space-y-5">

      
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="text-xl font-bold text-slate-800 flex items-center gap-2">
            <i class="pi pi-user-plus text-clinical-500 text-lg"></i>
            Médicos Registrados
          </h2>
          <p class="text-slate-500 text-sm mt-0.5">Directorio completo del personal médico</p>
        </div>
        <a routerLink="/medicos/nuevo"
           class="inline-flex items-center gap-2 px-4 py-2 bg-clinical-500 hover:bg-clinical-600
                  text-white text-sm font-medium rounded-lg transition-colors no-underline shadow-sm">
          <i class="pi pi-plus text-xs"></i>
          Nuevo Médico
        </a>
      </div>

      
      @if (loading()) {
        <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div class="p-4 space-y-3">
            @for (i of [1,2,3,4,5]; track i) {
              <div class="flex items-center gap-4">
                <p-skeleton shape="circle" size="2.5rem"></p-skeleton>
                <div class="flex-1 space-y-1.5">
                  <p-skeleton height="0.875rem" width="40%"></p-skeleton>
                  <p-skeleton height="0.75rem" width="25%"></p-skeleton>
                </div>
                <p-skeleton height="1.5rem" width="80px" borderRadius="1rem"></p-skeleton>
                <p-skeleton height="1.75rem" width="120px" borderRadius="6px"></p-skeleton>
              </div>
            }
          </div>
        </div>
      } @else if (medicos().length === 0) {
        <div class="bg-white rounded-xl border-2 border-dashed border-slate-200 p-12 text-center">
          <i class="pi pi-user-minus text-slate-300 text-5xl mb-3"></i>
          <p class="text-slate-400 font-medium">No hay médicos registrados.</p>
          <a routerLink="/medicos/nuevo" class="text-clinical-500 text-sm no-underline hover:underline mt-1 inline-block">
            <i class="pi pi-plus mr-1"></i>Registrar el primero
          </a>
        </div>
      } @else {
        
        <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <p-table
            [value]="medicos()"
            [paginator]="true"
            [rows]="10"
            [rowsPerPageOptions]="[5,10,25]"
            [globalFilterFields]="['nombre','apellido','especialidad','email','numeroLicencia']"
            [tableStyle]="{'min-width':'60rem'}"
            styleClass="p-datatable-sm"
            #dt>

            
            <ng-template pTemplate="caption">
              <div class="flex items-center justify-between px-2 py-1">
                <span class="text-sm text-slate-500">
                  {{ medicos().length }} médico{{ medicos().length !== 1 ? 's' : '' }} registrado{{ medicos().length !== 1 ? 's' : '' }}
                </span>
                <div class="relative">
                  <i class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                  <input pInputText #search type="text"
                    (input)="dt.filterGlobal(search.value, 'contains')"
                    placeholder="Buscar médico..."
                    class="pl-8 pr-4 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-clinical-300 w-52" />
                </div>
              </div>
            </ng-template>

            
            <ng-template pTemplate="header">
              <tr class="bg-slate-50 border-b border-slate-200">
                <th pSortableColumn="nombre" class="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Médico <p-sortIcon field="nombre"></p-sortIcon>
                </th>
                <th pSortableColumn="especialidad" class="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Especialidad <p-sortIcon field="especialidad"></p-sortIcon>
                </th>
                <th class="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Licencia</th>
                <th class="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Horarios</th>
                <th class="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contacto</th>
                <th class="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </ng-template>

            
            <ng-template pTemplate="body" let-m>
              <tr class="border-b border-slate-50 hover:bg-slate-50/70 transition-colors">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-2.5">
                    <div class="w-9 h-9 rounded-full bg-clinical-100 flex items-center justify-center shrink-0">
                      <span class="text-clinical-700 text-sm font-bold">{{ initials(m) }}</span>
                    </div>
                    <div>
                      <div class="font-medium text-slate-800 text-sm">{{ m.nombre }} {{ m.apellido }}</div>
                      <div class="text-slate-400 text-xs">ID #{{ m.id }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3">
                  <p-tag [value]="fmtEsp(m.especialidad)" severity="info" styleClass="text-xs"></p-tag>
                </td>
                <td class="px-4 py-3 text-sm font-mono text-slate-600">
                  {{ m.numeroLicencia || '-' }}
                </td>
                <td class="px-4 py-3">
                  <span class="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full text-xs font-medium">
                    <i class="pi pi-clock text-xs"></i>
                    {{ m.horarios?.length || 0 }} turnos
                  </span>
                </td>
                <td class="px-4 py-3 text-sm text-slate-600">
                  <div>{{ m.email || '-' }}</div>
                  <div class="text-xs text-slate-400">{{ m.telefono || '' }}</div>
                </td>
                <td class="px-4 py-3 text-right">
                  <div class="flex items-center justify-end gap-1.5">
                    <a [routerLink]="['/medicos', m.id, 'editar']"
                       class="inline-flex items-center gap-1 px-2.5 py-1 border border-slate-200
                              text-slate-600 hover:border-clinical-400 hover:text-clinical-600
                              rounded-md text-xs font-medium transition-colors no-underline">
                      <i class="pi pi-pencil text-xs"></i> Editar
                    </a>
                    <button (click)="onDelete(m)"
                      class="inline-flex items-center gap-1 px-2.5 py-1 border border-transparent
                             text-red-500 hover:bg-red-50 hover:border-red-200
                             rounded-md text-xs font-medium transition-colors cursor-pointer bg-transparent">
                      <i class="pi pi-trash text-xs"></i> Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            </ng-template>

            <ng-template pTemplate="emptymessage">
              <tr><td colspan="6" class="text-center py-8 text-slate-400">No se encontraron resultados.</td></tr>
            </ng-template>
          </p-table>
        </div>
      }
    </div>
  `
})
export class MedicoListComponent implements OnInit {
  private readonly svc = inject(MedicoService);
  private readonly confirm = inject(ConfirmService);
  private readonly toast = inject(ToastService);
  private readonly dRef = inject(DestroyRef);

  medicos = signal<Medico[]>([]);
  loading = signal(true);

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    this.svc.getAll()
      .pipe(takeUntilDestroyed(this.dRef))
      .subscribe({
        next: (data: Medico[]) => { this.medicos.set(data); this.loading.set(false); },
        error: () => this.loading.set(false)
      });
  }

  async onDelete(m: Medico): Promise<void> {
    const ok = await this.confirm.confirm(`¿Eliminar al médico ${m.nombre} ${m.apellido}?`);
    if (!ok) return;
    this.svc.delete(m.id!).pipe(takeUntilDestroyed(this.dRef)).subscribe({
      next: () => { this.toast.success('Médico eliminado.'); this.load(); }
    });
  }

  initials = (m: Medico): string =>
    `${m.nombre?.charAt(0) ?? ''}${m.apellido?.charAt(0) ?? ''}`.toUpperCase();

  fmtEsp = (e: string): string =>
    e ? e.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase()) : '-';
}

