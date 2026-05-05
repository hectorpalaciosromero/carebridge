import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../core/auth/auth.service';

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="sticky top-0 z-50 border-b border-white/5"
         style="background: linear-gradient(90deg, #0f172a 0%, #1e2d4a 50%, #0f172a 100%); box-shadow: 0 2px 12px rgba(0,0,0,.35);">
      <div class="px-4 lg:px-6 h-14 flex items-center gap-3">

        
        <a [routerLink]="dashboardLink()"
           class="flex items-center gap-2.5 no-underline shrink-0 group mr-1">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center shadow-md
                      group-hover:scale-110 transition-transform duration-200"
               style="background: linear-gradient(135deg,#2563eb,#4f46e5);">
            <i class="pi pi-heart-fill text-white text-sm"></i>
          </div>
          <span class="text-white font-bold text-base hidden sm:block"
                style="font-family:'Outfit',sans-serif; letter-spacing:0.02em;">
            carebridge
          </span>
        </a>

        
        <div class="w-px h-6 bg-white/10 hidden md:block"></div>

        
        <ul class="flex items-center gap-0.5 flex-1 list-none m-0 p-0 overflow-x-auto scrollbar-hide">
          @for (item of navItems(); track item.route) {
            <li class="shrink-0">
              <a [routerLink]="item.route" routerLinkActive="is-active"
                 class="nav-lnk flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                        text-sm font-medium no-underline whitespace-nowrap relative group">
                <i [class]="item.icon + ' text-xs'"></i>
                <span>{{ item.label }}</span>
              </a>
            </li>
          }
        </ul>

        
        <div class="flex items-center gap-2 ml-auto shrink-0">
          <span class="hidden md:inline text-slate-400 text-sm font-medium">
            {{ auth.username() }}
          </span>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wider hidden sm:inline"
                [ngClass]="roleBadgeClass()">
            {{ roleBadge() }}
          </span>
          <button
            (click)="auth.logout()"
            class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                   text-slate-400 hover:text-red-300
                   text-sm transition-all duration-150 cursor-pointer bg-transparent border border-transparent
                   hover:border-red-500/30 font-medium">
            <i class="pi pi-sign-out text-xs"></i>
            <span class="hidden sm:inline">Salir</span>
          </button>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .nav-lnk { color: #94a3b8; transition: all .15s ease; }
    .nav-lnk:hover { background: rgba(255,255,255,.07); color: #fff; }
    .is-active {
      background: rgba(37,99,235,.2) !important;
      color: #93c5fd !important;
      border: 1px solid rgba(37,99,235,.25) !important;
    }
    .scrollbar-hide::-webkit-scrollbar { display: none; }
    .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
  `]
})
export class NavbarComponent {
  auth = inject(AuthService);

  roleBadge = computed(() => {
    if (this.auth.isAdmin()) return 'ADMIN';
    if (this.auth.isMedico()) return 'MÉDICO';
    if (this.auth.isPaciente()) return 'PACIENTE';
    return '';
  });

  roleBadgeClass = computed(() => {
    if (this.auth.isAdmin()) return 'bg-violet-500/25 text-violet-300 border border-violet-500/30';
    if (this.auth.isMedico()) return 'bg-cyan-500/25 text-cyan-300 border border-cyan-500/30';
    if (this.auth.isPaciente()) return 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/30';
    return '';
  });

  dashboardLink = computed(() => {
    if (this.auth.isPaciente()) return '/dashboard-paciente';
    if (this.auth.isMedico()) return '/dashboard-medico';
    return '/medicos';
  });

  navItems = computed((): NavItem[] => {
    if (this.auth.isAdmin()) return [
      { label: 'Médicos',        route: '/medicos',          icon: 'pi pi-user-plus' },
      { label: 'Pacientes',      route: '/pacientes',        icon: 'pi pi-users' },
      { label: 'Medicamentos',   route: '/medicamentos',     icon: 'pi pi-box' },
      { label: 'Citas',          route: '/citas',            icon: 'pi pi-calendar' },
      { label: 'Reportes',       route: '/reportes',         icon: 'pi pi-chart-bar' },
      { label: 'Notificaciones', route: '/notificaciones',   icon: 'pi pi-bell' },
      { label: 'Seguro',         route: '/seguro',            icon: 'pi pi-shield' },
    ];
    if (this.auth.isMedico()) return [
      { label: 'Dashboard',      route: '/dashboard-medico',     icon: 'pi pi-home' },
      { label: 'Mis Citas',      route: '/mis-citas',            icon: 'pi pi-calendar' },
      { label: 'Notificaciones', route: '/mis-notificaciones',   icon: 'pi pi-bell' },
    ];
    if (this.auth.isPaciente()) return [
      { label: 'Dashboard',      route: '/dashboard-paciente',   icon: 'pi pi-home' },
      { label: 'Mis Citas',      route: '/mis-citas',            icon: 'pi pi-calendar' },
      { label: 'Nueva Cita',     route: '/nueva-cita',           icon: 'pi pi-plus-circle' },
      { label: 'Notificaciones', route: '/mis-notificaciones',   icon: 'pi pi-bell' },
    ];
    return [];
  });
}

