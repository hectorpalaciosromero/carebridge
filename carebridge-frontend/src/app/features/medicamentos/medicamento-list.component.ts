import { Component, DestroyRef, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MedicamentoService } from './medicamento.service';
import { Medicamento } from './medicamento.model';
import { ConfirmService } from '../../core/ui/confirm.service';
import { ToastService } from '../../core/ui/toast.service';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-medicamento-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TableModule, InputTextModule, SkeletonModule],
  template: `
    <div class="p-4 lg:p-6 space-y-5">

      
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 class="text-xl font-bold text-slate-800 flex items-center gap-2">
            <i class="pi pi-heart text-pink-500 text-lg"></i>
            Medicamentos
          </h2>
          <p class="text-slate-500 text-sm mt-0.5">Inventario y catálogo de medicamentos</p>
        </div>
        <a routerLink="/medicamentos/nuevo"
           class="inline-flex items-center gap-2 px-4 py-2 bg-clinical-500 hover:bg-clinical-600
                  text-white text-sm font-medium rounded-lg transition-colors no-underline shadow-sm">
          <i class="pi pi-plus text-xs"></i> Nuevo Medicamento
        </a>
      </div>

      @if (loading()) {
        <div class="bg-white rounded-xl shadow-sm border border-slate-100 p-4 space-y-3">
          @for (i of [1,2,3,4]; track i) {
            <div class="flex items-center gap-4">
              <p-skeleton height="2rem" width="2rem" borderRadius="6px"></p-skeleton>
              <p-skeleton height="0.875rem" [width]="i % 2 === 0 ? '50%' : '35%'"></p-skeleton>
              <p-skeleton height="0.75rem" width="20%" styleClass="ml-auto"></p-skeleton>
            </div>
          }
        </div>
      } @else {
        <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <p-table [value]="medicamentos()" [paginator]="true" [rows]="10"
            [globalFilterFields]="['nombre','descripcion']"
            styleClass="p-datatable-sm" #dt>

            <ng-template pTemplate="caption">
              <div class="flex items-center justify-between px-2 py-1">
                <span class="text-sm text-slate-500">{{ medicamentos().length }} medicamento(s)</span>
                <div class="relative">
                  <i class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                  <input pInputText #s type="text"
                    (input)="dt.filterGlobal(s.value,'contains')"
                    placeholder="Buscar medicamento..."
                    class="pl-8 pr-4 py-1.5 text-sm border border-slate-200 rounded-lg w-52 focus:outline-none focus:ring-2 focus:ring-clinical-300" />
                </div>
              </div>
            </ng-template>

            <ng-template pTemplate="header">
              <tr class="bg-slate-50">
                <th pSortableColumn="nombre" class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">
                  Nombre <p-sortIcon field="nombre"></p-sortIcon>
                </th>
                <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">Descripción</th>
                <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">Fabricante</th>
                <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-left">Stock</th>
                <th class="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Acciones</th>
              </tr>
            </ng-template>

            <ng-template pTemplate="body" let-m>
              <tr class="border-b border-slate-50 hover:bg-slate-50/70 transition-colors">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 bg-pink-50 rounded-lg flex items-center justify-center shrink-0">
                      <i class="pi pi-heart text-pink-500 text-xs"></i>
                    </div>
                    <div>
                      <div class="font-semibold text-slate-800 text-sm">{{ m.nombre }}</div>
                      <div class="text-slate-400 text-xs">ID #{{ m.id }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3 text-sm text-slate-600 max-w-xs truncate">
                  {{ m.descripcion || '-' }}
                </td>
                <td class="px-4 py-3 text-sm text-slate-600">{{ m.fabricante || '-' }}</td>
                <td class="px-4 py-3">
                  @if (m.stock !== undefined && m.stock !== null) {
                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                      [class]="m.stock > 10 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'">
                      {{ m.stock }} uds.
                    </span>
                  } @else { <span class="text-slate-400 text-sm">-</span> }
                </td>
                <td class="px-4 py-3 text-right">
                  <div class="flex items-center justify-end gap-1.5">
                    <a [routerLink]="['/medicamentos', m.id, 'editar']"
                       class="px-2.5 py-1 border border-slate-200 text-slate-600 hover:border-clinical-400
                              hover:text-clinical-600 rounded-md text-xs font-medium no-underline transition-colors">
                      <i class="pi pi-pencil text-xs mr-1"></i>Editar
                    </a>
                    <button (click)="onDelete(m)"
                      class="px-2.5 py-1 text-red-500 hover:bg-red-50 border border-transparent hover:border-red-200
                             rounded-md text-xs font-medium cursor-pointer bg-transparent transition-colors">
                      <i class="pi pi-trash text-xs mr-1"></i>Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            </ng-template>

            <ng-template pTemplate="emptymessage">
              <tr><td colspan="5" class="text-center py-8 text-slate-400">No hay medicamentos registrados.</td></tr>
            </ng-template>
          </p-table>
        </div>
      }
    </div>
  `
})
export class MedicamentoListComponent implements OnInit {
  private readonly svc = inject(MedicamentoService);
  private readonly confirm = inject(ConfirmService);
  private readonly toast = inject(ToastService);
  private readonly dRef = inject(DestroyRef);

  medicamentos = signal<Medicamento[]>([]);
  loading = signal(true);

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading.set(true);
    this.svc.getAll().pipe(takeUntilDestroyed(this.dRef)).subscribe({
      next: (data: Medicamento[]) => { this.medicamentos.set(data); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  async onDelete(m: Medicamento): Promise<void> {
    const ok = await this.confirm.confirm(`¿Eliminar "${m.nombre}"?`);
    if (!ok) return;
    this.svc.delete(m.id!).pipe(takeUntilDestroyed(this.dRef)).subscribe({
      next: () => { this.toast.success('Medicamento eliminado.'); this.load(); }
    });
  }
}

