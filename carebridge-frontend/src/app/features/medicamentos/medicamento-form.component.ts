import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MedicamentoService } from './medicamento.service';
import { Medicamento } from './medicamento.model';
import { ToastService } from '../../core/ui/toast.service';
import { PRESENTACION_VALUES, formatEnumLabel } from '../../core/catalogs/backend-enums';

@Component({
  selector: 'app-medicamento-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h2>{{ isEdit ? '✏️ Editar' : '➕ Nuevo' }} Medicamento</h2>
        <button class="btn btn-outline" (click)="router.navigate(['/medicamentos'])"><- Volver</button>
      </div>

      <div class="form-card">
        <form (ngSubmit)="onSave()">

          
          <h3 class="form-section-title">💊 Datos del Medicamento</h3>

          <div class="form-row">
            <div class="form-group">
              <label for="nombre">Nombre *</label>
              <input
                id="nombre"
                type="text"
                [(ngModel)]="med.nombre"
                name="nombre"
                required
                class="form-control"
                placeholder="Ej: Ibuprofeno"
              />
              <small class="form-hint">Debe ser único en el sistema.</small>
            </div>
            <div class="form-group">
              <label for="principioActivo">Principio Activo</label>
              <input
                id="principioActivo"
                type="text"
                [(ngModel)]="med.principioActivo"
                name="principioActivo"
                class="form-control"
                placeholder="Ej: Ibuprofeno"
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="concentracion">Concentración</label>
              <input
                id="concentracion"
                type="text"
                [(ngModel)]="med.concentracion"
                name="concentracion"
                class="form-control"
                placeholder="Ej: 400mg, 10mg/5ml"
              />
            </div>
            <div class="form-group">
              <label for="presentacion">Presentación</label>
              <select
                id="presentacion"
                [(ngModel)]="med.presentacion"
                name="presentacion"
                class="form-control"
              >
                <option value="">-- Seleccionar --</option>
                @for (p of presentacionValues; track p) {
                  <option [value]="p">{{ formatLabel(p) }}</option>
                }
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="laboratorio">Laboratorio</label>
              <input
                id="laboratorio"
                type="text"
                [(ngModel)]="med.laboratorio"
                name="laboratorio"
                class="form-control"
                placeholder="Ej: Bayer, Roche"
              />
            </div>
          </div>

          
          <div class="form-group">
            <label for="descripcion">Descripción</label>
            <textarea
              id="descripcion"
              [(ngModel)]="med.descripcion"
              name="descripcion"
              class="form-control"
              rows="3"
              placeholder="Indicaciones, composición, uso terapéutico..."
            ></textarea>
          </div>

          
          <hr class="form-divider" />
          <h3 class="form-section-title">📦 Inventario y Precios</h3>

          <div class="form-row">
            <div class="form-group">
              <label for="precioUnitario">Precio Unitario (S/.)</label>
              <input
                id="precioUnitario"
                type="number"
                step="0.01"
                min="0"
                [(ngModel)]="med.precioUnitario"
                name="precioUnitario"
                class="form-control"
                placeholder="0.00"
              />
            </div>
            <div class="form-group">
              <label for="stock">Stock Actual</label>
              <input
                id="stock"
                type="number"
                min="0"
                [(ngModel)]="med.stock"
                name="stock"
                class="form-control"
                placeholder="0"
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="stockMinimo">Stock Mínimo (alerta)</label>
              <input
                id="stockMinimo"
                type="number"
                min="0"
                [(ngModel)]="med.stockMinimo"
                name="stockMinimo"
                class="form-control"
                placeholder="10"
              />
              <small class="form-hint">Se genera alerta al llegar a este nivel.</small>
            </div>
            <div class="form-group form-check-group">
              <label class="form-check-label">
                <input
                  type="checkbox"
                  [(ngModel)]="med.requiereReceta"
                  name="requiereReceta"
                  class="form-check"
                />
                Requiere receta médica
              </label>
            </div>
          </div>

          @if (error()) {
            <div class="alert alert-error">{{ error() }}</div>
          }

          <div class="form-actions">
            <button type="button" class="btn btn-outline" (click)="router.navigate(['/medicamentos'])">
              Cancelar
            </button>
            <button type="submit" class="btn btn-primary" [disabled]="loading()">
              {{ loading() ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Guardar') }}
            </button>
          </div>

        </form>
      </div>
    </div>
  `,
  styles: [`
    .form-section-title {
      font-size: 1rem;
      font-weight: 600;
      margin: 0 0 1rem 0;
      color: var(--color-primary, #4f46e5);
    }
    .form-divider {
      border: none;
      border-top: 1px solid var(--color-border, #e5e7eb);
      margin: 1.5rem 0;
    }
    .form-check-group {
      display: flex;
      align-items: center;
      padding-top: 1.5rem;
    }
    .form-check {
      width: auto;
      margin-right: 0.5rem;
    }
    .form-check-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      font-weight: 500;
    }
  `]
})
export class MedicamentoFormComponent implements OnInit {
  med: Medicamento = { nombre: '' };
  isEdit = false;
  loading = signal(false);
  error = signal('');

  presentacionValues = PRESENTACION_VALUES;
  formatLabel = formatEnumLabel;

  constructor(
    private service: MedicamentoService,
    private route: ActivatedRoute,
    public router: Router,
    private toast: ToastService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.service.getById(+id).subscribe({
        next: (m) => (this.med = m),
        error: () => this.router.navigate(['/medicamentos'])
      });
    }
  }

  onSave(): void {
    this.error.set('');
    if (!this.med.nombre?.trim()) {
      this.error.set('El nombre del medicamento es requerido.');
      return;
    }

    this.loading.set(true);

    const req = this.isEdit
      ? this.service.update(this.med.id!, this.med)
      : this.service.create(this.med);

    req.subscribe({
      next: () => {
        this.toast.success(
          this.isEdit ? 'Medicamento actualizado.' : 'Medicamento creado exitosamente.'
        );
        this.router.navigate(['/medicamentos']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.message ?? 'Error al guardar el medicamento.');
      }
    });
  }
}

