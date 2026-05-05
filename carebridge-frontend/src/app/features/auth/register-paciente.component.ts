import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ToastService } from '../../core/ui/toast.service';

@Component({
  selector: 'app-register-paciente',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card auth-card--wide">

        
        <div class="auth-logo">
          <div style="display:inline-flex;align-items:center;justify-content:center;
                      width:4rem;height:4rem;border-radius:1rem;margin-bottom:1rem;
                      background:linear-gradient(135deg,#2563eb,#4f46e5);box-shadow:0 8px 24px rgba(37,99,235,.4);">
            <i class="pi pi-heart-fill text-white" style="font-size:1.75rem;"></i>
          </div>
          <h1>carebridge</h1>
          <p>Crea tu cuenta de paciente</p>
        </div>

        <form (ngSubmit)="onRegister(f)" #f="ngForm" novalidate>

          <div class="form-row">
            <div class="form-group">
              <label for="username">
                <i class="pi pi-at" style="margin-right:.3rem;"></i>Usuario *
              </label>
              <input id="username" type="text" name="username"
                     [(ngModel)]="form.username" required minlength="3"
                     #username="ngModel"
                     class="form-control"
                     placeholder="nombre_usuario"
                     [class.ng-invalid]="username.invalid && (username.dirty || username.touched)"
                     autocomplete="username" />
              @if (username.invalid && (username.dirty || username.touched)) {
                <span class="field-error">
                  <i class="pi pi-exclamation-circle"></i>
                  Mínimo 3 caracteres
                </span>
              }
            </div>
            <div class="form-group">
              <label for="email">
                <i class="pi pi-envelope" style="margin-right:.3rem;"></i>Email *
              </label>
              <input id="email" type="email" name="email"
                     [(ngModel)]="form.email" required email
                     #emailField="ngModel"
                     class="form-control"
                     placeholder="email@ejemplo.com"
                     [class.ng-invalid]="emailField.invalid && (emailField.dirty || emailField.touched)"
                     autocomplete="email" />
              @if (emailField.invalid && (emailField.dirty || emailField.touched)) {
                <span class="field-error">
                  <i class="pi pi-exclamation-circle"></i>
                  Ingresa un email válido
                </span>
              }
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="password">
                <i class="pi pi-lock" style="margin-right:.3rem;"></i>Contraseña *
              </label>
              <div style="position:relative;">
                <input id="password" [type]="showPwd() ? 'text' : 'password'"
                       name="password" [(ngModel)]="form.password"
                       required minlength="6"
                       #password="ngModel"
                       class="form-control"
                       placeholder="Mínimo 6 caracteres"
                       [class.ng-invalid]="password.invalid && (password.dirty || password.touched)"
                       style="padding-right:2.75rem;"
                       autocomplete="new-password" />
                <button type="button" (click)="showPwd.set(!showPwd())"
                        style="position:absolute;right:.75rem;top:50%;transform:translateY(-50%);
                               background:none;border:none;cursor:pointer;color:var(--muted);padding:0;">
                  <i [class]="showPwd() ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
                </button>
              </div>
              @if (password.invalid && (password.dirty || password.touched)) {
                <span class="field-error">
                  <i class="pi pi-exclamation-circle"></i>
                  Mínimo 6 caracteres
                </span>
              }
            </div>
            <div class="form-group">
              <label for="nombre">
                <i class="pi pi-user" style="margin-right:.3rem;"></i>Nombre *
              </label>
              <input id="nombre" type="text" name="nombre"
                     [(ngModel)]="form.nombre" required
                     #nombre="ngModel"
                     class="form-control"
                     placeholder="Tu nombre"
                     [class.ng-invalid]="nombre.invalid && (nombre.dirty || nombre.touched)"
                     autocomplete="given-name" />
              @if (nombre.invalid && (nombre.dirty || nombre.touched)) {
                <span class="field-error">
                  <i class="pi pi-exclamation-circle"></i>
                  El nombre es requerido
                </span>
              }
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="apellido">
                <i class="pi pi-user" style="margin-right:.3rem;"></i>Apellido
              </label>
              <input id="apellido" type="text" name="apellido"
                     [(ngModel)]="form.apellido"
                     class="form-control" placeholder="Tu apellido"
                     autocomplete="family-name" />
            </div>
            <div class="form-group">
              <label for="numId">
                <i class="pi pi-id-card" style="margin-right:.3rem;"></i>Doc. Identidad
              </label>
              <input id="numId" type="text" name="numeroIdentificacion"
                     [(ngModel)]="form.numeroIdentificacion"
                     class="form-control" placeholder="DNI o Pasaporte" />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="telefono">
                <i class="pi pi-phone" style="margin-right:.3rem;"></i>Teléfono
              </label>
              <input id="telefono" type="tel" name="telefono"
                     [(ngModel)]="form.telefono"
                     class="form-control" placeholder="+1 234 567 8900"
                     autocomplete="tel" />
            </div>
            <div class="form-group">
              <label for="fechaNac">
                <i class="pi pi-calendar" style="margin-right:.3rem;"></i>Fecha de Nacimiento
              </label>
              <input id="fechaNac" type="date" name="fechaNacimiento"
                     [(ngModel)]="form.fechaNacimiento"
                     class="form-control" />
            </div>
          </div>

          
          <div class="form-group">
            <label for="direccion">
              <i class="pi pi-map-marker" style="margin-right:.3rem;"></i>Dirección
            </label>
            <input id="direccion" type="text" name="direccion"
                   [(ngModel)]="form.direccion"
                   class="form-control" placeholder="Tu dirección"
                   autocomplete="street-address" />
          </div>

          
          @if (error()) {
            <div class="alert alert-error">
              <i class="pi pi-exclamation-triangle"></i>
              {{ error() }}
            </div>
          }
          @if (success()) {
            <div class="alert alert-success">
              <i class="pi pi-check-circle"></i>
              {{ success() }}
            </div>
          }

          
          <button type="submit" class="btn btn-primary btn-block btn-lg" [disabled]="loading()">
            @if (loading()) {
              <span class="spinner"></span> Registrando...
            } @else {
              <i class="pi pi-user-plus"></i> Crear Cuenta
            }
          </button>
        </form>

        <div class="auth-footer">
          <p>¿Ya tienes cuenta? <a routerLink="/login">Inicia sesión</a></p>
        </div>
      </div>
    </div>
  `
})
export class RegisterPacienteComponent {
  form = {
    username: '', email: '', password: '', nombre: '',
    apellido: '', numeroIdentificacion: '', telefono: '', fechaNacimiento: '', direccion: ''
  };
  loading = signal(false);
  error = signal('');
  success = signal('');
  showPwd = signal(false);

  constructor(
    private http: HttpClient,
    private router: Router,
    private toast: ToastService
  ) { }

  onRegister(f: NgForm): void {
    if (f.invalid) {
      f.control.markAllAsTouched();
      this.error.set('Por favor completa correctamente los campos requeridos (*).');
      return;
    }
    this.loading.set(true);
    this.error.set('');
    this.success.set('');

    this.http.post(`${environment.apiBaseUrl}/api/auth/register-paciente`, this.form).subscribe({
      next: () => {
        this.success.set('¡Cuenta creada exitosamente! Ahora puedes iniciar sesión.');
        this.loading.set(false);
        this.toast.success('Registro exitoso. Inicia sesión.');
        setTimeout(() => this.router.navigate(['/login']), 2200);
      },
      error: (err) => {
        this.loading.set(false);
        const msg = err?.error?.message ?? 'Error al registrar. Intenta de nuevo.';
        this.error.set(typeof msg === 'string' ? msg : JSON.stringify(msg));
      }
    });
  }
}

