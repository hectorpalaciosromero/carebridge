import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportesService, ResumenReporte } from './reportes.service';
import { CitaService } from '../citas/cita.service';
import { MedicoService } from '../medicos/medico.service';
import { PacienteService } from '../pacientes/paciente.service';
import { MedicamentoService } from '../medicamentos/medicamento.service';
import { Cita } from '../citas/cita.model';
import { Medico } from '../medicos/medico.model';
import { Paciente } from '../pacientes/paciente.model';
import { Medicamento } from '../medicamentos/medicamento.model';
import { ToastService } from '../../core/ui/toast.service';

type TabType = 'resumen' | 'citas' | 'medicos' | 'pacientes' | 'medicamentos';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h2>📊 Reportes del Sistema</h2>
        <button class="btn btn-outline btn-sm" (click)="recargar()" [disabled]="loading()">
          🔄 Actualizar
        </button>
      </div>

      @if (loading()) {
        <div class="loading">Cargando datos del sistema...</div>
      }

      
      @if (resumen()) {
        <div class="stats-grid">
          <div class="stat-card" [class.active]="tabActiva === 'citas'"
            (click)="setTab('citas')">
            <div class="stat-icon">📅</div>
            <div class="stat-body">
              <span class="stat-value">{{ resumen()!.totalCitas }}</span>
              <span class="stat-label">Total Citas</span>
            </div>
            <div class="stat-mini-badges">
              <span class="mini-badge mini-prog">{{ resumen()!.citasProgramadas }} prog.</span>
              <span class="mini-badge mini-comp">{{ resumen()!.citasCompletadas }} comp.</span>
              <span class="mini-badge mini-canc">{{ resumen()!.citasCanceladas }} canc.</span>
            </div>
          </div>

          <div class="stat-card" [class.active]="tabActiva === 'medicos'"
            (click)="setTab('medicos')">
            <div class="stat-icon">👨‍⚕️</div>
            <div class="stat-body">
              <span class="stat-value">{{ resumen()!.totalMedicos }}</span>
              <span class="stat-label">Médicos Registrados</span>
            </div>
          </div>

          <div class="stat-card" [class.active]="tabActiva === 'pacientes'"
            (click)="setTab('pacientes')">
            <div class="stat-icon">🧑</div>
            <div class="stat-body">
              <span class="stat-value">{{ resumen()!.totalPacientes }}</span>
              <span class="stat-label">Pacientes Registrados</span>
            </div>
          </div>

          <div class="stat-card" [class.active]="tabActiva === 'medicamentos'"
            (click)="setTab('medicamentos')">
            <div class="stat-icon">💊</div>
            <div class="stat-body">
              <span class="stat-value">{{ resumen()!.totalMedicamentos }}</span>
              <span class="stat-label">Medicamentos</span>
            </div>
          </div>
        </div>

        
        <div class="chart-section">
          <h3>📈 Distribución de Citas por Estado</h3>
          <div class="bar-chart">
            <div class="bar-row">
              <span class="bar-label">PROGRAMADA</span>
              <div class="bar-track">
                <div class="bar bar--prog"
                  [style.width]="barPct(resumen()!.citasProgramadas, resumen()!.totalCitas)">
                </div>
              </div>
              <span class="bar-count">{{ resumen()!.citasProgramadas }}</span>
            </div>
            <div class="bar-row">
              <span class="bar-label">COMPLETADA</span>
              <div class="bar-track">
                <div class="bar bar--comp"
                  [style.width]="barPct(resumen()!.citasCompletadas, resumen()!.totalCitas)">
                </div>
              </div>
              <span class="bar-count">{{ resumen()!.citasCompletadas }}</span>
            </div>
            <div class="bar-row">
              <span class="bar-label">CANCELADA</span>
              <div class="bar-track">
                <div class="bar bar--canc"
                  [style.width]="barPct(resumen()!.citasCanceladas, resumen()!.totalCitas)">
                </div>
              </div>
              <span class="bar-count">{{ resumen()!.citasCanceladas }}</span>
            </div>
          </div>
        </div>
      }

      
      @if (tabActiva !== 'resumen') {
        <div class="detalle-section">
          
          <div class="detalle-header">
            <h3>{{ tabTitulo() }}</h3>
            <div class="detalle-actions">
              <input type="text" [(ngModel)]="filtro" placeholder="Buscar..."
                class="form-control form-control-sm" (input)="aplicarFiltro()"/>
              <button class="btn btn-sm btn-outline" (click)="exportCSV()">
                ⬇️ CSV
              </button>
              <button class="btn btn-sm btn-danger" (click)="exportPDF()">
                🖨️ PDF
              </button>
            </div>
          </div>

          <p class="count-label">
            {{ filasFiltradas().length }} de {{ filasTotal() }} registros
          </p>

          @if (filasFiltradas().length === 0) {
            <div class="empty-state">No hay datos disponibles.</div>
          } @else {

            
            @if (tabActiva === 'citas') {
              <div class="table-responsive">
                <table class="table">
                  <thead>
                    <tr>
                      <th>ID</th><th>Fecha</th><th>Hora</th>
                      <th>Médico ID</th><th>Médico</th>
                      <th>Paciente ID</th><th>Motivo</th><th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (c of citasFiltradas(); track c.id) {
                      <tr>
                        <td>{{ c.id }}</td>
                        <td>{{ fmtFecha(c.fecha) }}</td>
                        <td>{{ fmtHora(c.hora) }}</td>
                        <td>#{{ c.medicoId }}</td>
                        <td>{{ c.nombreMedico || '-' }}</td>
                        <td>#{{ c.pacienteId }}</td>
                        <td>{{ c.motivo }}</td>
                        <td>
                          <span class="badge"
                            [class.badge-success]="c.estado === 'PROGRAMADA'"
                            [class.badge-info]="c.estado === 'COMPLETADA'"
                            [class.badge-error]="c.estado === 'CANCELADA'">
                            {{ c.estado }}
                          </span>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            }

            
            @if (tabActiva === 'medicos') {
              <div class="table-responsive">
                <table class="table">
                  <thead>
                    <tr>
                      <th>ID</th><th>Nombre</th><th>Especialidad</th>
                      <th>Email</th><th>Teléfono</th><th>Licencia</th><th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (m of medicosFiltrados(); track m.id) {
                      <tr>
                        <td>{{ m.id }}</td>
                        <td>{{ m.nombre }} {{ m.apellido }}</td>
                        <td>{{ fmtEsp(m.especialidad) }}</td>
                        <td>{{ m.email || '-' }}</td>
                        <td>{{ m.telefono || '-' }}</td>
                        <td>{{ m.numeroLicencia || '-' }}</td>
                        <td>
                          <span class="badge"
                            [class.badge-success]="m.estado === 'ACTIVO'"
                            [class.badge-error]="m.estado === 'INACTIVO'">
                            {{ m.estado || 'N/A' }}
                          </span>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            }

            
            @if (tabActiva === 'pacientes') {
              <div class="table-responsive">
                <table class="table">
                  <thead>
                    <tr>
                      <th>ID</th><th>Nombre</th><th>Identificación</th>
                      <th>Teléfono</th><th>Fecha Nac.</th><th>Dirección</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (p of pacientesFiltrados(); track p.id) {
                      <tr>
                        <td>{{ p.id }}</td>
                        <td>{{ p.nombre }} {{ p.apellido }}</td>
                        <td>{{ p.numeroIdentificacion || '-' }}</td>
                        <td>{{ p.telefono || '-' }}</td>
                        <td>{{ p.fechaNacimiento || '-' }}</td>
                        <td>{{ p.direccion || '-' }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            }

            
            @if (tabActiva === 'medicamentos') {
              <div class="table-responsive">
                <table class="table">
                  <thead>
                    <tr>
                      <th>ID</th><th>Nombre</th><th>Descripción</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (med of medicamentosFiltrados(); track med.id) {
                      <tr>
                        <td>{{ med.id }}</td>
                        <td><strong>{{ med.nombre }}</strong></td>
                        <td>{{ med.descripcion || '-' }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            }
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem;
      margin-bottom: 1.75rem;
    }
    .stat-card {
      background: var(--color-surface, #fff);
      border: 2px solid var(--color-border, #e5e7eb);
      border-radius: 0.75rem;
      padding: 1.25rem;
      cursor: pointer;
      transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
      box-shadow: 0 1px 4px rgba(0,0,0,.06);
    }
    .stat-card:hover { border-color: var(--color-primary, #4f46e5); transform: translateY(-2px); }
    .stat-card.active { border-color: var(--color-primary, #4f46e5); box-shadow: 0 0 0 3px rgba(79,70,229,.12); }
    .stat-icon { font-size: 2rem; margin-bottom: 0.5rem; }
    .stat-body { display: flex; flex-direction: column; }
    .stat-value { font-size: 2rem; font-weight: 700; line-height: 1; }
    .stat-label { font-size: 0.8rem; color: var(--color-muted, #6b7280); margin-top: 0.25rem; }
    .stat-mini-badges { display: flex; gap: 0.35rem; margin-top: 0.5rem; flex-wrap: wrap; }
    .mini-badge { font-size: 0.7rem; padding: 0.15rem 0.4rem; border-radius: 0.3rem; font-weight: 600; }
    .mini-prog { background: #dcfce7; color: #166534; }
    .mini-comp { background: #dbeafe; color: #1e40af; }
    .mini-canc { background: #fee2e2; color: #991b1b; }

    /* Gráfico de barras */
    .chart-section {
      margin-bottom: 1.75rem;
      background: var(--color-surface, #fff);
      border: 1px solid var(--color-border, #e5e7eb);
      border-radius: 0.75rem;
      padding: 1.25rem;
      box-shadow: 0 1px 4px rgba(0,0,0,.06);
    }
    .chart-section h3 { margin: 0 0 1rem; font-size: 1rem; }
    .bar-chart { display: flex; flex-direction: column; gap: 0.75rem; }
    .bar-row { display: flex; align-items: center; gap: 0.75rem; }
    .bar-label { width: 110px; font-size: 0.78rem; font-weight: 600; text-align: right; color: var(--color-muted, #6b7280); }
    .bar-track { flex: 1; background: var(--color-bg, #f3f4f6); border-radius: 0.5rem; height: 1.25rem; overflow: hidden; }
    .bar { height: 100%; border-radius: 0.5rem; min-width: 4px; transition: width 0.4s ease; }
    .bar--prog { background: #22c55e; }
    .bar--comp { background: #3b82f6; }
    .bar--canc { background: #ef4444; }
    .bar-count { width: 2rem; font-size: 0.85rem; font-weight: 700; }

    /* Sección detalle */
    .detalle-section {
      background: var(--color-surface, #fff);
      border: 1px solid var(--color-border, #e5e7eb);
      border-radius: 0.75rem;
      padding: 1.25rem;
      box-shadow: 0 1px 4px rgba(0,0,0,.06);
    }
    .detalle-header {
      display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 0.75rem; margin-bottom: 0.75rem;
    }
    .detalle-header h3 { margin: 0; font-size: 1rem; }
    .detalle-actions { display: flex; gap: 0.5rem; align-items: center; }
    .form-control-sm { padding: 0.35rem 0.65rem; font-size: 0.85rem; width: 160px; }
    .count-label { font-size: 0.8rem; color: var(--color-muted, #6b7280); margin-bottom: 0.75rem; }
  `]
})
export class ReportesComponent implements OnInit {
  loading = signal(true);
  resumen = signal<ResumenReporte | null>(null);

  private todasCitas: Cita[] = [];
  private todosMedicos: Medico[] = [];
  private todosPacientes: Paciente[] = [];
  private todosMedicamentos: Medicamento[] = [];

  tabActiva: TabType = 'resumen';
  filtro = '';

  constructor(
    private reportsService: ReportesService,
    private toast: ToastService
  ) { }

  ngOnInit(): void { this.recargar(); }

  recargar(): void {
    this.loading.set(true);

    this.reportsService.getResumen().subscribe({
      next: (resumen) => { this.resumen.set(resumen); this.loading.set(false); },
      error: () => { this.loading.set(false); this.toast.warning('Error al cargar los reportes.'); }
    });

    this.reportsService.getCitas().subscribe(d => this.todasCitas = d);
    this.reportsService.getMedicos().subscribe(d => this.todosMedicos = d);
    this.reportsService.getPacientes().subscribe(d => this.todosPacientes = d);
    this.reportsService.getMedicamentos().subscribe(d => this.todosMedicamentos = d);
  }

  setTab(tab: TabType): void {
    this.tabActiva = this.tabActiva === tab ? 'resumen' : tab;
    this.filtro = '';
  }

  tabTitulo(): string {
    const labels: Record<TabType, string> = {
      resumen: '',
      citas: '📅 Detalle de Citas',
      medicos: '👨‍⚕️ Detalle de Médicos',
      pacientes: '🧑 Detalle de Pacientes',
      medicamentos: '💊 Detalle de Medicamentos'
    };
    return labels[this.tabActiva];
  }

  aplicarFiltro(): void { /* Angular re-evalúa getters automáticamente */ }

  filasTotal(): number {
    if (this.tabActiva === 'citas') return this.todasCitas.length;
    if (this.tabActiva === 'medicos') return this.todosMedicos.length;
    if (this.tabActiva === 'pacientes') return this.todosPacientes.length;
    if (this.tabActiva === 'medicamentos') return this.todosMedicamentos.length;
    return 0;
  }

  filasFiltradas(): unknown[] {
    if (this.tabActiva === 'citas') return this.citasFiltradas();
    if (this.tabActiva === 'medicos') return this.medicosFiltrados();
    if (this.tabActiva === 'pacientes') return this.pacientesFiltrados();
    if (this.tabActiva === 'medicamentos') return this.medicamentosFiltrados();
    return [];
  }

  citasFiltradas(): Cita[] {
    const f = this.filtro.toLowerCase();
    return f
      ? this.todasCitas.filter(c =>
        `${c.id} ${c.fecha} ${c.hora} ${c.motivo} ${c.estado} ${c.nombreMedico}`.toLowerCase().includes(f)
      )
      : this.todasCitas;
  }

  medicosFiltrados(): Medico[] {
    const f = this.filtro.toLowerCase();
    return f
      ? this.todosMedicos.filter(m =>
        `${m.id} ${m.nombre} ${m.apellido} ${m.especialidad} ${m.email} ${m.numeroLicencia}`.toLowerCase().includes(f)
      )
      : this.todosMedicos;
  }

  pacientesFiltrados(): Paciente[] {
    const f = this.filtro.toLowerCase();
    return f
      ? this.todosPacientes.filter(p =>
        `${p.id} ${p.nombre} ${p.apellido} ${p.numeroIdentificacion} ${p.telefono}`.toLowerCase().includes(f)
      )
      : this.todosPacientes;
  }

  medicamentosFiltrados(): Medicamento[] {
    const f = this.filtro.toLowerCase();
    return f
      ? this.todosMedicamentos.filter(m =>
        `${m.id} ${m.nombre} ${m.descripcion}`.toLowerCase().includes(f)
      )
      : this.todosMedicamentos;
  }

  exportCSV(): void {
    const filas = this.filasFiltradas() as Record<string, unknown>[];
    if (!filas.length) return;
    const headers = Object.keys(filas[0]);
    const csv = [
      headers.join(','),
      ...filas.map(r => headers.map(h => `"${r[h] ?? ''}"`).join(','))
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reporte-${this.tabActiva}-${new Date().toISOString().substring(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.toast.success(`CSV exportado: reporte-${this.tabActiva}.csv`);
  }

  exportPDF(): void {
    const filas = this.filasFiltradas() as Record<string, unknown>[];
    if (!filas.length) { this.toast.warning('No hay datos para exportar.'); return; }

    const headers = Object.keys(filas[0]);
    const fecha = new Date().toLocaleDateString('es-CO');
    const titulo = this.tabTitulo().replace(/[^\w\s]/g, '').trim();

    const thead = `<tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>`;
    const tbody = filas.map(r =>
      `<tr>${headers.map(h => `<td>${r[h] ?? ''}</td>`).join('')}</tr>`
    ).join('');

    const html = `
      <!DOCTYPE html><html lang="es">
      <head>
        <meta charset="UTF-8">
        <title>Reporte ${titulo} - carebridge</title>
        <style>
          body { font-family: Arial, sans-serif; font-size: 11px; color: #111; padding: 24px; }
          .header { display: flex; justify-content: space-between; align-items: center;
                    border-bottom: 2px solid #4f46e5; padding-bottom: 12px; margin-bottom: 16px; }
          .logo { font-size: 18px; font-weight: 700; color: #4f46e5; }
          .meta { font-size: 10px; color: #6b7280; text-align: right; }
          h1 { font-size: 14px; margin-bottom: 12px; }
          table { width: 100%; border-collapse: collapse; }
          th { background: #4f46e5; color: white; padding: 6px 8px; text-align: left;
               font-size: 10px; text-transform: uppercase; letter-spacing: 0.05em; }
          td { padding: 5px 8px; border-bottom: 1px solid #e5e7eb; font-size: 10px; }
          tr:nth-child(even) td { background: #f9fafb; }
          .footer { margin-top: 16px; font-size: 9px; color: #9ca3af; text-align: center; }
          @media print {
            body { padding: 0; }
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">🏥 carebridge</div>
          <div class="meta">Generado: ${fecha}<br>Total registros: ${filas.length}</div>
        </div>
        <h1>${titulo}</h1>
        <table><thead>${thead}</thead><tbody>${tbody}</tbody></table>
        <div class="footer">carebridge - Sistema de Gestión de Salud</div>
        <script>window.onload = () => { window.print(); }<\/script>
      </body></html>`;

    const win = window.open('', '_blank', 'width=900,height=700');
    if (!win) { this.toast.warning('Permite ventanas emergentes para generar el PDF.'); return; }
    win.document.write(html);
    win.document.close();
    this.toast.success('Preparando PDF...');
  }


  barPct(valor: number, total: number): string {
    if (!total) return '0%';
    return `${Math.round((valor / total) * 100)}%`;
  }

  fmtFecha(f: string): string {
    if (!f) return '-';
    const [y, m, d] = f.split('-');
    return `${d}/${m}/${y}`;
  }

  fmtHora(h: string): string { return h ? h.substring(0, 5) : '-'; }

  fmtEsp(e: string): string {
    return e ? e.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase()) : '-';
  }
}

