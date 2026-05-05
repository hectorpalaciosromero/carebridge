import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PacienteService } from './paciente.service';
import { Paciente } from './paciente.model';
import { SignupPacienteRequest } from './signup-paciente.model';
import { ToastService } from '../../core/ui/toast.service';
import {
  TIPO_DOCUMENTO_VALUES,
  GENERO_VALUES,
  GRUPO_SANGUINEO_VALUES,
  ESTADO_SEGURO_VALUES,
  formatEnumLabel,
  formatGrupoSanguineo
} from '../../core/catalogs/backend-enums';

@Component({
  selector: 'app-paciente-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h2>{{ isEdit ? '✏️ Editar' : '➕ Nuevo' }} Paciente</h2>
        <button class="btn btn-outline" (click)="router.navigate(['/pacientes'])"><- Volver</button>
      </div>

      <div class="form-card">
        <form (ngSubmit)="onSave()">

          
          @if (!isEdit) {
            <h3 class="form-section-title">🔐 Credenciales de Acceso</h3>

            <div class="form-row">
              <div class="form-group">
                <label for="username">Usuario *</label>
                <input
                  id="username"
                  type="text"
                  [(ngModel)]="signup.username"
                  name="username"
                  required
                  minlength="3"
                  maxlength="20"
                  class="form-control"
                  placeholder="ej: juan.perez"
                />
              </div>
              <div class="form-group">
                <label for="signupEmail">Correo electrónico *</label>
                <input
                  id="signupEmail"
                  type="email"
                  [(ngModel)]="signup.email"
                  name="signupEmail"
                  required
                  class="form-control"
                  placeholder="ej: juan@example.com"
                />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="password">Contraseña *</label>
                <input
                  id="password"
                  type="password"
                  [(ngModel)]="signup.password"
                  name="password"
                  required
                  minlength="6"
                  maxlength="40"
                  class="form-control"
                  placeholder="Mínimo 6 caracteres"
                />
              </div>
            </div>

            <hr class="form-divider" />
          }

          
          <h3 class="form-section-title">👤 Datos Personales</h3>

          <div class="form-row">
            <div class="form-group">
              <label for="nombre">Nombre *</label>
              <input
                id="nombre"
                type="text"
                [(ngModel)]="paciente.nombre"
                name="nombre"
                required
                class="form-control"
              />
            </div>
            <div class="form-group">
              <label for="apellido">Apellido</label>
              <input
                id="apellido"
                type="text"
                [(ngModel)]="paciente.apellido"
                name="apellido"
                class="form-control"
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="tipoDocumento">Tipo Documento</label>
              <select
                id="tipoDocumento"
                [(ngModel)]="paciente.tipoDocumento"
                name="tipoDocumento"
                class="form-control"
              >
                <option value="">-- Seleccionar --</option>
                @for (t of tipoDocumentoValues; track t) {
                  <option [value]="t">{{ t }}</option>
                }
              </select>
            </div>
            <div class="form-group">
              <label for="numeroIdentificacion">Número de Identificación</label>
              <input
                id="numeroIdentificacion"
                type="text"
                [(ngModel)]="paciente.numeroIdentificacion"
                name="numeroIdentificacion"
                class="form-control"
                placeholder="Ej: 12345678"
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="fechaNacimiento">Fecha de Nacimiento</label>
              <input
                id="fechaNacimiento"
                type="date"
                [(ngModel)]="paciente.fechaNacimiento"
                name="fechaNacimiento"
                class="form-control"
              />
            </div>
            <div class="form-group">
              <label for="genero">Género</label>
              <select
                id="genero"
                [(ngModel)]="paciente.genero"
                name="genero"
                class="form-control"
              >
                <option value="">-- Seleccionar --</option>
                @for (g of generoValues; track g) {
                  <option [value]="g">{{ formatLabel(g) }}</option>
                }
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="grupoSanguineo">Grupo Sanguíneo</label>
              <select
                id="grupoSanguineo"
                [(ngModel)]="paciente.grupoSanguineo"
                name="grupoSanguineo"
                class="form-control"
              >
                <option value="">-- Seleccionar --</option>
                @for (gs of grupoSanguineoValues; track gs) {
                  <option [value]="gs">{{ formatGrupo(gs) }}</option>
                }
              </select>
            </div>
          </div>

          
          <hr class="form-divider" />
          <h3 class="form-section-title">📞 Contacto</h3>

          <div class="form-row">
            <div class="form-group">
              <label for="telefono">Teléfono</label>
              <input
                id="telefono"
                type="tel"
                [(ngModel)]="paciente.telefono"
                name="telefono"
                class="form-control"
              />
            </div>
            <div class="form-group">
              <label for="email">Correo electrónico</label>
              <input
                id="email"
                type="email"
                [(ngModel)]="paciente.email"
                name="email"
                class="form-control"
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group full-width">
              <label for="direccion">Dirección</label>
              <input
                id="direccion"
                type="text"
                [(ngModel)]="paciente.direccion"
                name="direccion"
                class="form-control"
              />
            </div>
          </div>

          
          <hr class="form-divider" />
          <h3 class="form-section-title">🚨 Contacto de Emergencia</h3>

          <div class="form-row">
            <div class="form-group">
              <label for="contactoEmergenciaNombre">Nombre</label>
              <input
                id="contactoEmergenciaNombre"
                type="text"
                [(ngModel)]="paciente.contactoEmergenciaNombre"
                name="contactoEmergenciaNombre"
                class="form-control"
                placeholder="Nombre del contacto"
              />
            </div>
            <div class="form-group">
              <label for="contactoEmergenciaTelefono">Teléfono</label>
              <input
                id="contactoEmergenciaTelefono"
                type="tel"
                [(ngModel)]="paciente.contactoEmergenciaTelefono"
                name="contactoEmergenciaTelefono"
                class="form-control"
                placeholder="Teléfono del contacto"
              />
            </div>
          </div>

          
          @if (isEdit) {
            <hr class="form-divider" />
            <h3 class="form-section-title">🏥 Seguro Médico</h3>
            <small class="form-hint" style="display:block; margin-bottom:1rem;">
              Estos datos se actualizan automáticamente vía la integración SOAP con la aseguradora.
            </small>

            <div class="form-row">
              <div class="form-group">
                <label for="estadoSeguro">Estado del Seguro</label>
                <select
                  id="estadoSeguro"
                  [(ngModel)]="paciente.estadoSeguro"
                  name="estadoSeguro"
                  class="form-control"
                  disabled
                >
                  <option value="">-- Sin verificar --</option>
                  @for (es of estadoSeguroValues; track es) {
                    <option [value]="es">{{ formatLabel(es) }}</option>
                  }
                </select>
              </div>
              <div class="form-group">
                <label for="aseguradora">Aseguradora</label>
                <input
                  id="aseguradora"
                  type="text"
                  [(ngModel)]="paciente.aseguradora"
                  name="aseguradora"
                  class="form-control"
                  readonly
                />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="numeroPoliza">Número de Póliza</label>
                <input
                  id="numeroPoliza"
                  type="text"
                  [(ngModel)]="paciente.numeroPoliza"
                  name="numeroPoliza"
                  class="form-control"
                  readonly
                />
              </div>
              <div class="form-group">
                <label for="planCobertura">Plan de Cobertura</label>
                <input
                  id="planCobertura"
                  type="text"
                  [(ngModel)]="paciente.planCobertura"
                  name="planCobertura"
                  class="form-control"
                  readonly
                />
              </div>
            </div>
          }

          @if (error()) {
            <div class="alert alert-error">{{ error() }}</div>
          }

          <div class="form-actions">
            <button
              type="button"
              class="btn btn-outline"
              (click)="router.navigate(['/pacientes'])"
            >
              Cancelar
            </button>
            <button type="submit" class="btn btn-primary" [disabled]="loading()">
              {{ loading() ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Registrar Paciente') }}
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
    .full-width { grid-column: 1 / -1; }
  `]
})
export class PacienteFormComponent implements OnInit {

  paciente: Paciente = { nombre: '', apellido: '' };

  signup: SignupPacienteRequest = { username: '', email: '', password: '' };

  isEdit = false;
  loading = signal(false);
  error = signal('');

  tipoDocumentoValues = TIPO_DOCUMENTO_VALUES;
  generoValues = GENERO_VALUES;
  grupoSanguineoValues = GRUPO_SANGUINEO_VALUES;
  estadoSeguroValues = ESTADO_SEGURO_VALUES;

  formatLabel = formatEnumLabel;
  formatGrupo = formatGrupoSanguineo;

  constructor(
    private service: PacienteService,
    private route: ActivatedRoute,
    public router: Router,
    private toast: ToastService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.service.getById(+id).subscribe({ next: (p) => (this.paciente = p) });
    }
  }

  onSave(): void {
    this.error.set('');

    if (!this.paciente.nombre?.trim()) {
      this.error.set('El nombre es requerido.');
      return;
    }

    this.loading.set(true);

    if (this.isEdit) {
      this.service.update(this.paciente.id!, this.paciente).subscribe({
        next: () => {
          this.toast.success('Paciente actualizado.');
          this.router.navigate(['/pacientes']);
        },
        error: (err) => {
          this.loading.set(false);
          this.error.set(err?.error?.message ?? 'Error al actualizar el paciente.');
        }
      });

    } else {
      if (!this.signup.username?.trim() || !this.signup.email?.trim() || !this.signup.password?.trim()) {
        this.error.set('Usuario, correo y contraseña son obligatorios.');
        this.loading.set(false);
        return;
      }

      const request: SignupPacienteRequest = {
        username: this.signup.username.trim(),
        email: this.signup.email.trim(),
        password: this.signup.password,
        nombre: this.paciente.nombre,
        apellido: this.paciente.apellido,
        numeroIdentificacion: this.paciente.numeroIdentificacion,
        fechaNacimiento: this.paciente.fechaNacimiento,
        telefono: this.paciente.telefono,
        direccion: this.paciente.direccion,
      };

      this.service.registerPacienteAdmin(request).subscribe({
        next: () => {
          this.toast.success('Paciente registrado con acceso al sistema.');
          this.loading.set(false);
          this.router.navigate(['/pacientes']);
        },
        error: (err) => {
          this.loading.set(false);
          this.error.set(err?.error?.message ?? 'Error al registrar el paciente.');
        }
      });
    }
  }
}

