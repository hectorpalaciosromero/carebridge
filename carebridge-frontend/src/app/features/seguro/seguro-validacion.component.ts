import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SeguroService, ValidarSeguroResponse, ConsultarCoberturaResponse } from './seguro.service';
import { TIPO_DOCUMENTO_VALUES, formatEnumLabel } from '../../core/catalogs/backend-enums';
import { ToastService } from '../../core/ui/toast.service';

@Component({
  selector: 'app-seguro-validacion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h2>🏥 Validación de Seguro Médico</h2>
        <span class="badge badge-soap">SOAP Integration</span>
      </div>

      <div class="seguro-grid">

        
        <div class="form-card">
          <h3 class="form-section-title">🔍 Verificar Estado de Seguro</h3>
          <p class="form-hint">Consulta el estado del seguro médico de un paciente vía integración SOAP con la aseguradora.</p>

          <div class="form-row">
            <div class="form-group">
              <label for="tipoDoc">Tipo Documento</label>
              <select id="tipoDoc" [(ngModel)]="tipoDocumento" name="tipoDoc" class="form-control">
                @for (t of tipoDocValues; track t) {
                  <option [value]="t">{{ t }}</option>
                }
              </select>
            </div>
            <div class="form-group">
              <label for="numId">Número de Identificación</label>
              <input
                id="numId"
                type="text"
                [(ngModel)]="numeroId"
                name="numId"
                class="form-control"
                placeholder="Ej: 12345678"
              />
            </div>
          </div>

          <button
            class="btn btn-primary"
            (click)="validar()"
            [disabled]="validando()"
          >
            {{ validando() ? '⏳ Conectando con aseguradora...' : '🔎 Validar Seguro' }}
          </button>

          
          @if (resultadoSeguro()) {
            <div class="resultado-card" [class]="'estado-' + resultadoSeguro()!.estadoPoliza.toLowerCase()">
              <div class="resultado-header">
                <span class="estado-badge">{{ resultadoSeguro()!.estadoPoliza }}</span>
                <span class="codigo">{{ resultadoSeguro()!.codigoRespuesta }}</span>
              </div>
              <p class="resultado-mensaje">{{ resultadoSeguro()!.mensaje }}</p>

              @if (resultadoSeguro()!.aseguradora) {
                <div class="resultado-detalles">
                  <div class="detalle"><strong>Aseguradora:</strong> {{ resultadoSeguro()!.aseguradora }}</div>
                  <div class="detalle"><strong>Póliza:</strong> {{ resultadoSeguro()!.numeroPoliza }}</div>
                  <div class="detalle"><strong>Plan:</strong> {{ resultadoSeguro()!.planCobertura }}</div>
                  <div class="detalle"><strong>Vencimiento:</strong> {{ resultadoSeguro()!.fechaVencimiento }}</div>
                </div>
              }
            </div>
          }
        </div>

        
        <div class="form-card">
          <h3 class="form-section-title">📋 Consultar Cobertura</h3>
          <p class="form-hint">Verifica el porcentaje de cobertura para un procedimiento médico.</p>

          <div class="form-row">
            <div class="form-group">
              <label for="poliza">Número de Póliza</label>
              <input
                id="poliza"
                type="text"
                [(ngModel)]="poliza"
                name="poliza"
                class="form-control"
                placeholder="Ej: POL-5678-2026"
              />
            </div>
            <div class="form-group">
              <label for="procedimiento">Tipo de Procedimiento</label>
              <select id="procedimiento" [(ngModel)]="procedimiento" name="procedimiento" class="form-control">
                <option value="CON-001">Consulta General</option>
                <option value="CIR-001">Cirugía</option>
                <option value="LAB-001">Examen de Laboratorio</option>
                <option value="OTR-001">Otro</option>
              </select>
            </div>
          </div>

          <button
            class="btn btn-primary"
            (click)="consultarCobertura()"
            [disabled]="consultando()"
          >
            {{ consultando() ? '⏳ Consultando cobertura...' : '📊 Consultar Cobertura' }}
          </button>

          
          @if (resultadoCobertura()) {
            <div class="resultado-card cobertura">
              <div class="resultado-header">
                <span class="cobertura-porcentaje">{{ resultadoCobertura()!.porcentajeCobertura }}%</span>
                <span class="codigo">{{ resultadoCobertura()!.codigoRespuesta }}</span>
              </div>
              <p class="resultado-mensaje">{{ resultadoCobertura()!.mensaje }}</p>
              <div class="resultado-detalles">
                <div class="detalle"><strong>Procedimiento:</strong> {{ resultadoCobertura()!.procedimientoDescripcion }}</div>
                <div class="detalle"><strong>Monto máximo:</strong> S/. {{ resultadoCobertura()!.montoMaximo }}</div>
                <div class="detalle"><strong>Requiere autorización:</strong> {{ resultadoCobertura()!.requiereAutorizacion ? 'Sí ⚠️' : 'No ✅' }}</div>
              </div>
            </div>
          }
        </div>

      </div>

      
      <div class="info-tecnica">
        <h4>📡 Flujo de integración</h4>
        <div class="flujo">
          <span class="nodo">Angular</span>
          <span class="flecha">-> JSON -></span>
          <span class="nodo">API Gateway</span>
          <span class="flecha">-> JSON -></span>
          <span class="nodo gateway">ACL Gateway</span>
          <span class="flecha">-> SOAP/XML -></span>
          <span class="nodo legacy">Aseguradora Legacy</span>
        </div>
        <p class="flujo-detalle">
          Circuit Breaker (Resilience4j) · Redis Cache (TTL 2h) · Retry con backoff exponencial
        </p>
      </div>

    </div>
  `,
  styles: [`
    .seguro-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }
    @media (max-width: 900px) {
      .seguro-grid { grid-template-columns: 1fr; }
    }
    .badge-soap {
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.5px;
    }
    .form-section-title {
      font-size: 1rem;
      font-weight: 600;
      margin: 0 0 0.25rem 0;
      color: var(--color-primary, #4f46e5);
    }
    .resultado-card {
      margin-top: 1.25rem;
      padding: 1rem;
      border-radius: 0.75rem;
      border: 1px solid var(--color-border, #e5e7eb);
      background: var(--color-surface, #f9fafb);
    }
    .resultado-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }
    .estado-badge {
      font-weight: 700;
      font-size: 0.875rem;
      padding: 0.2rem 0.6rem;
      border-radius: 6px;
    }
    .estado-activa .estado-badge { background: #dcfce7; color: #166534; }
    .estado-vencida .estado-badge { background: #fef3c7; color: #92400e; }
    .estado-no_encontrado .estado-badge { background: #fee2e2; color: #991b1b; }
    .estado-pendiente_verificacion .estado-badge { background: #dbeafe; color: #1e40af; }
    .codigo {
      font-size: 0.75rem;
      color: var(--color-text-muted, #9ca3af);
      font-family: monospace;
    }
    .resultado-mensaje {
      font-size: 0.875rem;
      color: var(--color-text-secondary, #6b7280);
      margin-bottom: 0.75rem;
    }
    .resultado-detalles {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.5rem;
    }
    .detalle {
      font-size: 0.8125rem;
    }
    .cobertura-porcentaje {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--color-primary, #4f46e5);
    }
    .info-tecnica {
      background: var(--color-surface, #f9fafb);
      border: 1px solid var(--color-border, #e5e7eb);
      border-radius: 0.75rem;
      padding: 1.25rem;
    }
    .info-tecnica h4 { margin: 0 0 0.75rem 0; }
    .flujo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-bottom: 0.5rem;
    }
    .nodo {
      background: var(--color-primary, #4f46e5);
      color: white;
      padding: 0.3rem 0.75rem;
      border-radius: 6px;
      font-size: 0.8125rem;
      font-weight: 600;
    }
    .nodo.gateway { background: #7c3aed; }
    .nodo.legacy { background: #dc2626; }
    .flecha {
      color: var(--color-text-muted, #9ca3af);
      font-size: 0.75rem;
      font-family: monospace;
    }
    .flujo-detalle {
      font-size: 0.75rem;
      color: var(--color-text-muted, #9ca3af);
      margin: 0;
    }
  `]
})
export class SeguroValidacionComponent {

  tipoDocumento = 'DNI';
  numeroId = '';
  poliza = '';
  procedimiento = 'CON-001';

  tipoDocValues = TIPO_DOCUMENTO_VALUES;

  validando = signal(false);
  consultando = signal(false);
  resultadoSeguro = signal<ValidarSeguroResponse | null>(null);
  resultadoCobertura = signal<ConsultarCoberturaResponse | null>(null);

  constructor(
    private seguroService: SeguroService,
    private toast: ToastService,
    public router: Router
  ) {}

  validar(): void {
    if (!this.numeroId.trim()) {
      this.toast.error('Ingrese un número de identificación.');
      return;
    }

    this.validando.set(true);
    this.resultadoSeguro.set(null);

    this.seguroService.validarSeguro(this.tipoDocumento, this.numeroId).subscribe({
      next: (res) => {
        this.resultadoSeguro.set(res);
        this.validando.set(false);

        if (res.numeroPoliza) {
          this.poliza = res.numeroPoliza;
        }
      },
      error: (err) => {
        this.validando.set(false);
        this.toast.error('Error al conectar con el servicio de seguro.');
      }
    });
  }

  consultarCobertura(): void {
    if (!this.poliza.trim()) {
      this.toast.error('Ingrese un número de póliza.');
      return;
    }

    this.consultando.set(true);
    this.resultadoCobertura.set(null);

    this.seguroService.consultarCobertura(this.poliza, this.procedimiento).subscribe({
      next: (res) => {
        this.resultadoCobertura.set(res);
        this.consultando.set(false);
      },
      error: () => {
        this.consultando.set(false);
        this.toast.error('Error al consultar cobertura.');
      }
    });
  }
}

