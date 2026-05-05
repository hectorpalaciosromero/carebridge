import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../../core/auth/auth.service';
import { ToastService } from '../../core/ui/toast.service';
import { PacienteService } from '../pacientes/paciente.service';
import { MedicoService } from '../medicos/medico.service';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { PasswordModule } from 'primeng/password';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    InputTextModule, ButtonModule, SkeletonModule, PasswordModule, MessageModule
  ],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-4">

      
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -right-40 w-96 h-96 bg-clinical-500/10 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div class="relative w-full max-w-md">

        
        <div class="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden">

          
          <div class="bg-gradient-to-r from-clinical-600 to-blue-700 px-8 py-8 text-center">
            <div class="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <i class="pi pi-heart-fill text-white text-2xl"></i>
            </div>
            <h1 class="text-white text-2xl font-bold tracking-tight">carebridge</h1>
            <p class="text-blue-100 text-sm mt-1">Plataforma de Gestión Médica</p>
          </div>

          
          <div class="px-8 py-7">

            @if (resolving()) {
              
              <div class="space-y-3">
                <p-skeleton height="2.5rem" styleClass="mb-2"></p-skeleton>
                <p-skeleton height="2.5rem" styleClass="mb-2"></p-skeleton>
                <p-skeleton height="2.5rem" borderRadius="8px"></p-skeleton>
                <p class="text-center text-slate-500 text-sm mt-2">
                  <i class="pi pi-spin pi-spinner mr-1"></i> Verificando perfil...
                </p>
              </div>
            } @else {

              <form [formGroup]="form" (ngSubmit)="onLogin()" novalidate>

                
                <div class="mb-4">
                  <label class="block text-sm font-semibold text-slate-700 mb-1.5">
                    Usuario
                  </label>
                  <input pInputText id="username" formControlName="username"
                    placeholder="Ingresa tu usuario"
                    class="w-full !text-sm transition-all"
                    [class.ng-invalid]="isInvalid('username')"
                    [class.ng-dirty]="form.get('username')?.dirty" />
                  @if (isInvalid('username')) {
                    <small class="text-red-500 text-xs mt-1">El usuario es requerido.</small>
                  }
                </div>

                
                <div class="mb-5">
                  <label class="block text-sm font-semibold text-slate-700 mb-1.5">
                    Contraseña
                  </label>
                  <p-password formControlName="password" inputId="password"
                    placeholder="Ingresa tu contraseña"
                    [feedback]="false" [toggleMask]="true"
                    styleClass="w-full" inputStyleClass="w-full !text-sm">
                  </p-password>
                  @if (isInvalid('password')) {
                    <small class="text-red-500 text-xs mt-1">La contraseña es requerida.</small>
                  }
                </div>

                
                @if (errorMsg()) {
                  <div class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
                    <i class="pi pi-exclamation-circle text-red-500 text-sm"></i>
                    <span class="text-red-700 text-sm">{{ errorMsg() }}</span>
                  </div>
                }

                
                <p-button type="submit" styleClass="w-full justify-center"
                  [label]="loading() ? 'Iniciando sesión...' : 'Iniciar Sesión'"
                  [loading]="loading()" [disabled]="loading()"
                  severity="info" size="large">
                </p-button>

              </form>

              <div class="mt-5 pt-5 border-t border-slate-100 text-center">
                <p class="text-slate-500 text-sm">
                  ¿Paciente nuevo?
                  <a routerLink="/register-paciente"
                     class="text-clinical-600 font-semibold hover:text-clinical-700 ml-1">
                    Regístrate aquí
                  </a>
                </p>
              </div>
            }
          </div>
        </div>

        
        <p class="text-center text-slate-400 text-xs mt-4">
          © 2026 carebridge · Sistema de Gestión Clínica
        </p>
      </div>
    </div>
  `
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly pacienteSvc = inject(PacienteService);
  private readonly medicoSvc = inject(MedicoService);
  private readonly destroyRef = inject(DestroyRef);

  loading = signal(false);
  resolving = signal(false);
  errorMsg = signal('');

  form: FormGroup = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(4)]],
  });

  isInvalid(field: string): boolean {
    const ctrl = this.form.get(field);
    return !!(ctrl?.invalid && ctrl.dirty);
  }

  onLogin(): void {
    this.form.markAllAsTouched();
    this.form.markAsDirty();
    if (this.form.invalid) return;

    this.loading.set(true);
    this.errorMsg.set('');

    const { username, password } = this.form.getRawValue() as { username: string; password: string };

    this.auth.login({ username, password })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.toast.success(`¡Bienvenido, ${this.auth.username()}!`);
          this.loading.set(false);
          this.resolving.set(true);
          this.resolveUserProfile();
        },
        error: (err: { error?: { message?: string } }) => {
          this.loading.set(false);
          const msg = err?.error?.message ?? 'Credenciales inválidas.';
          this.errorMsg.set(typeof msg === 'string' ? msg : 'Error al iniciar sesión.');
        }
      });
  }

  private resolveUserProfile(): void {
    const userId = this.auth.userId();

    if (this.auth.isPaciente() && userId) {
      this.pacienteSvc.getByUsuarioId(userId)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (p) => {
            if (p?.id) this.auth.setPacienteId(p.id);
            this.resolving.set(false);
            this.router.navigate(['/dashboard-paciente']);
          },
          error: () => { this.resolving.set(false); this.router.navigate(['/dashboard-paciente']); }
        });

    } else if (this.auth.isMedico() && userId) {
      this.medicoSvc.getAll()
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (medicos) => {
            const email = this.auth.getEmail();
            const medico = medicos.find(m => email && m.email === email);
            if (medico?.id) this.auth.setMedicoId(medico.id);
            this.resolving.set(false);
            this.router.navigate(['/dashboard-medico']);
          },
          error: () => { this.resolving.set(false); this.router.navigate(['/dashboard-medico']); }
        });

    } else {
      this.resolving.set(false);
      this.router.navigate(['/medicos']);
    }
  }
}

