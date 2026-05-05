import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificacionService } from './notificacion.service';
import { NotificacionLocal, NotificacionRequest } from './notificacion.model';
import { AuthService } from '../../core/auth/auth.service';
import { ToastService } from '../../core/ui/toast.service';
import { PacienteService } from '../pacientes/paciente.service';
import { MedicoService } from '../medicos/medico.service';

const TIPOS = ['EMAIL', 'SMS', 'PUSH'] as const;

@Component({
  selector: 'app-notificacion-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">

      
      @if (auth.isAdmin()) {
        <div class="page-header">
          <h2>🔔 Enviar Notificaciones</h2>
        </div>

        
        <div class="notif-card">
          <h3 class="notif-section-title">✉️ Nueva Notificación</h3>

          <div class="form-row">
            <div class="form-group">
              <label>Destinatario (email) *</label>
              <input type="email" [(ngModel)]="form.destinatario" name="dest"
                class="form-control" placeholder="paciente@email.com" />
            </div>
            <div class="form-group">
              <label>Tipo *</label>
              <select [(ngModel)]="form.tipo" name="tipo" class="form-control">
                @for (t of tipos; track t) {
                  <option [value]="t">{{ t }}</option>
                }
              </select>
            </div>
          </div>

          <div class="form-group">
            <label>Mensaje *</label>
            <textarea [(ngModel)]="form.mensaje" name="msg" class="form-control" rows="3"
              placeholder="Escribe el mensaje de la notificación..."></textarea>
          </div>

          @if (formError()) {
            <div class="alert alert-error">{{ formError() }}</div>
          }

          <div class="form-actions">
            <button class="btn btn-primary" (click)="enviar()" [disabled]="enviando()">
              {{ enviando() ? 'Enviando...' : '📤 Enviar Notificación' }}
            </button>
          </div>
        </div>

        
        <div class="notif-card">
          <h3 class="notif-section-title">📢 Envío Masivo a Pacientes</h3>
          <div class="form-group">
            <label>Mensaje *</label>
            <textarea [(ngModel)]="mensajeMasivo" class="form-control" rows="2"
              placeholder="Mensaje para todos los pacientes..."></textarea>
          </div>
          <div class="form-group">
            <label>Tipo</label>
            <select [(ngModel)]="tipoMasivo" class="form-control">
              @for (t of tipos; track t) { <option [value]="t">{{ t }}</option> }
            </select>
          </div>
          <div class="form-actions">
            <button class="btn btn-warning" (click)="enviarMasivo()" [disabled]="enviando()">
              {{ enviando() ? 'Enviando...' : '📣 Enviar a todos los pacientes' }}
            </button>
          </div>
          @if (masivoProg() !== null) {
            <div class="progreso-bar-wrap">
              <div class="progreso-bar" [style.width]="masivoPct()"></div>
              <span class="progreso-label">{{ masivoProg() }}/{{ masivoTotal() }}</span>
            </div>
          }
        </div>

        
        <div class="notif-card">
          <div class="notif-card-header">
            <h3 class="notif-section-title">📋 Historial de Envíos</h3>
            <button class="btn btn-sm btn-outline" (click)="limpiarHistorial()">🗑️ Limpiar</button>
          </div>
          @if (historial().length === 0) {
            <div class="empty-state">No hay notificaciones enviadas aún.</div>
          } @else {
            <div class="table-responsive">
              <table class="table">
                <thead>
                  <tr><th>Fecha</th><th>Destinatario</th><th>Tipo</th><th>Mensaje</th><th>Estado</th></tr>
                </thead>
                <tbody>
                  @for (n of historial(); track n.id) {
                    <tr>
                      <td class="text-muted" style="white-space:nowrap">{{ fmtFecha(n.fecha) }}</td>
                      <td>{{ n.destinatario }}</td>
                      <td><span class="tipo-badge tipo-{{ n.tipo }}">{{ n.tipo }}</span></td>
                      <td class="msg-cell">{{ n.mensaje }}</td>
                      <td>
                        <span class="badge" [class.badge-success]="n.estado === 'ENVIADA'"
                          [class.badge-error]="n.estado === 'ERROR'">{{ n.estado }}</span>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        </div>
      }

      
      @if (!auth.isAdmin()) {
        <div class="page-header">
          <h2>🔔 Mis Notificaciones</h2>
        </div>

        <div class="notif-info-banner">
          <span class="notif-info-icon">ℹ️</span>
          <p>Las notificaciones son enviadas por el administrador del sistema. Se muestran
            aquí las notificaciones recibidas en esta sesión.</p>
        </div>

        @if (historial().length === 0) {
          <div class="empty-state">No tienes notificaciones recibidas.</div>
        } @else {
          <div class="notif-list">
            @for (n of historial(); track n.id) {
              <div class="notif-item">
                <div class="notif-item-icon tipo-icon-{{ n.tipo }}">
                  {{ tipoIcon(n.tipo) }}
                </div>
                <div class="notif-item-body">
                  <div class="notif-item-msg">{{ n.mensaje }}</div>
                  <div class="notif-item-meta">
                    <span class="tipo-badge tipo-{{ n.tipo }}">{{ n.tipo }}</span>
                    <span class="text-muted">{{ fmtFecha(n.fecha) }}</span>
                  </div>
                </div>
              </div>
            }
          </div>
        }
      }

    </div>
  `,
  styles: [`
    .notif-card {
      background: var(--color-surface, #fff);
      border: 1px solid var(--color-border, #e5e7eb);
      border-radius: 0.75rem;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 1px 4px rgba(0,0,0,.06);
    }
    .notif-card-header { display: flex; justify-content: space-between; align-items: center; }
    .notif-section-title { margin: 0 0 1rem; font-size: 1rem; font-weight: 600; }
    .form-row { display: grid; grid-template-columns: 1fr 180px; gap: 1rem; }

    /* Tipos de notificación */
    .tipo-badge {
      display: inline-block; padding: 0.2rem 0.5rem;
      border-radius: 0.35rem; font-size: 0.72rem; font-weight: 700;
      letter-spacing: 0.04em;
    }
    .tipo-EMAIL { background: #dbeafe; color: #1e40af; }
    .tipo-SMS   { background: #fef9c3; color: #854d0e; }
    .tipo-PUSH  { background: #f3e8ff; color: #6b21a8; }

    .msg-cell { max-width: 320px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .text-muted { color: var(--color-muted, #6b7280); font-size: 0.8rem; }

    /* Progreso masivo */
    .progreso-bar-wrap {
      margin-top: 0.75rem; background: var(--color-bg, #f3f4f6);
      border-radius: 0.5rem; height: 1.25rem; overflow: hidden; position: relative;
    }
    .progreso-bar {
      height: 100%; background: var(--color-primary, #4f46e5);
      transition: width 0.3s ease; border-radius: 0.5rem;
    }
    .progreso-label {
      position: absolute; right: 0.5rem; top: 50%; transform: translateY(-50%);
      font-size: 0.72rem; font-weight: 700; color: white;
    }

    /* Vista paciente/médico */
    .notif-info-banner {
      display: flex; align-items: flex-start; gap: 0.75rem;
      background: #eff6ff; border: 1px solid #bfdbfe;
      border-radius: 0.75rem; padding: 1rem; margin-bottom: 1.5rem;
    }
    .notif-info-icon { font-size: 1.25rem; flex-shrink: 0; }
    .notif-info-banner p { margin: 0; font-size: 0.9rem; color: #1e40af; }

    .notif-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .notif-item {
      display: flex; align-items: flex-start; gap: 1rem;
      background: var(--color-surface, #fff);
      border: 1px solid var(--color-border, #e5e7eb);
      border-radius: 0.75rem; padding: 1rem;
      box-shadow: 0 1px 3px rgba(0,0,0,.05);
    }
    .notif-item-icon {
      font-size: 1.5rem; width: 2.5rem; height: 2.5rem;
      display: flex; align-items: center; justify-content: center;
      border-radius: 50%; flex-shrink: 0; background: #f3f4f6;
    }
    .notif-item-body { flex: 1; }
    .notif-item-msg { font-size: 0.95rem; margin-bottom: 0.4rem; }
    .notif-item-meta { display: flex; align-items: center; gap: 0.5rem; }
  `]
})
export class NotificacionListComponent implements OnInit {
  enviando = signal(false);
  formError = signal('');
  historial = signal<NotificacionLocal[]>([]);

  form: NotificacionRequest = { destinatario: '', mensaje: '', tipo: 'EMAIL' };
  tipos = [...TIPOS];

  mensajeMasivo = '';
  tipoMasivo = 'EMAIL';
  masivoProg = signal<number | null>(null);
  masivoTotal = signal(0);

  private emailsPacientes: string[] = [];

  constructor(
    public auth: AuthService,
    private service: NotificacionService,
    private pacienteService: PacienteService,
    private medicoService: MedicoService,
    private toast: ToastService
  ) { }

  ngOnInit(): void {
    this.historial.set(this.service.getHistorialLocal());

    if (this.auth.isAdmin()) {
      this.pacienteService.getAll().subscribe({
        next: (pac) => {
          this.emailsPacientes = pac.map(p => p.nombre + ' ' + p.apellido);
        }
      });
    }
  }

  enviar(): void {
    this.formError.set('');
    if (!this.form.destinatario?.trim()) { this.formError.set('El destinatario es requerido.'); return; }
    if (!this.form.mensaje?.trim()) { this.formError.set('El mensaje es requerido.'); return; }

    this.enviando.set(true);
    this.service.enviar(this.form).subscribe({
      next: () => {
        this.toast.success('Notificación enviada correctamente.');
        this.form = { destinatario: '', mensaje: '', tipo: 'EMAIL' };
        this.historial.set(this.service.getHistorialLocal());
        this.enviando.set(false);
      },
      error: (err) => {
        this.enviando.set(false);
        const msg = err?.error ?? 'Error al enviar la notificación.';
        this.formError.set(typeof msg === 'string' ? msg : 'Error al enviar.');
        this.historial.set(this.service.getHistorialLocal()); // Actualiza el state store en caso de error
      }
    });
  }

  async enviarMasivo(): Promise<void> {
    if (!this.mensajeMasivo?.trim()) { this.toast.warning('Escribe un mensaje antes de enviar.'); return; }
    if (!this.emailsPacientes.length) { this.toast.warning('No hay pacientes registrados.'); return; }

    this.enviando.set(true);
    this.masivoProg.set(0);
    this.masivoTotal.set(this.emailsPacientes.length);

    for (const dest of this.emailsPacientes) {
      const req: NotificacionRequest = { destinatario: dest, mensaje: this.mensajeMasivo, tipo: this.tipoMasivo };
      await new Promise<void>(resolve => {
        this.service.enviar(req).subscribe({ next: () => resolve(), error: () => resolve() });
      });
      this.masivoProg.update(v => (v ?? 0) + 1);
    }

    this.toast.success(`Envío masivo completado: ${this.emailsPacientes.length} notificaciones.`);
    this.mensajeMasivo = '';
    this.historial.set(this.service.getHistorialLocal());
    this.enviando.set(false);
    setTimeout(() => this.masivoProg.set(null), 3000);
  }

  limpiarHistorial(): void {
    this.service.limpiarHistorial();
    this.historial.set([]);
    this.toast.info('Historial limpiado.');
  }

  masivoPct(): string {
    const p = this.masivoProg(), t = this.masivoTotal();
    return t ? `${Math.round(((p ?? 0) / t) * 100)}%` : '0%';
  }

  tipoIcon(tipo: string): string {
    return tipo === 'EMAIL' ? '✉️' : tipo === 'SMS' ? '💬' : '🔔';
  }

  fmtFecha(iso: string): string {
    const d = new Date(iso);
    return d.toLocaleDateString('es-CO', { day: '2-digit', month: '2-digit', year: 'numeric' })
      + ' ' + d.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  }
}

