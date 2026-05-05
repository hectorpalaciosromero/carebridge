import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { roleGuard } from './core/auth/role.guard';
import { ShellComponent } from './layout/shell.component';
import { AuthService } from './core/auth/auth.service';


const redirectByRoleGuard = () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (auth.isAdmin())    return router.createUrlTree(['/medicos']);
    if (auth.isMedico())   return router.createUrlTree(['/dashboard-medico']);
    if (auth.isPaciente()) return router.createUrlTree(['/dashboard-paciente']);
    return router.createUrlTree(['/login']);
};

export const routes: Routes = [
    { path: 'login', loadComponent: () => import('./features/auth/login.component').then(m => m.LoginComponent) },
    { path: 'register-paciente', loadComponent: () => import('./features/auth/register-paciente.component').then(m => m.RegisterPacienteComponent) },
    {
        path: '',
        component: ShellComponent,
        canActivate: [authGuard],
        children: [

            {
                path: 'dashboard-paciente',
                loadComponent: () => import('./features/dashboard/dashboard-paciente.component').then(m => m.DashboardPacienteComponent),
                canActivate: [roleGuard],
                data: { roles: ['ROLE_PACIENTE'] }
            },
            {
                path: 'dashboard-medico',
                loadComponent: () => import('./features/dashboard/dashboard-medico.component').then(m => m.DashboardMedicoComponent),
                canActivate: [roleGuard],
                data: { roles: ['ROLE_MEDICO'] }
            },


            { path: 'medicos', loadComponent: () => import('./features/medicos/medico-list.component').then(m => m.MedicoListComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },
            { path: 'medicos/nuevo', loadComponent: () => import('./features/medicos/medico-form.component').then(m => m.MedicoFormComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },
            { path: 'medicos/:id/editar', loadComponent: () => import('./features/medicos/medico-form.component').then(m => m.MedicoFormComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },


            { path: 'pacientes', loadComponent: () => import('./features/pacientes/paciente-list.component').then(m => m.PacienteListComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },
            { path: 'pacientes/nuevo', loadComponent: () => import('./features/pacientes/paciente-form.component').then(m => m.PacienteFormComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },
            { path: 'pacientes/:id/editar', loadComponent: () => import('./features/pacientes/paciente-form.component').then(m => m.PacienteFormComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },


            { path: 'medicamentos', loadComponent: () => import('./features/medicamentos/medicamento-list.component').then(m => m.MedicamentoListComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },
            { path: 'medicamentos/nuevo', loadComponent: () => import('./features/medicamentos/medicamento-form.component').then(m => m.MedicamentoFormComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },
            { path: 'medicamentos/:id/editar', loadComponent: () => import('./features/medicamentos/medicamento-form.component').then(m => m.MedicamentoFormComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },


            { path: 'citas', loadComponent: () => import('./features/citas/cita-list.component').then(m => m.CitaListComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },


            { path: 'mis-citas', loadComponent: () => import('./features/citas/cita-list.component').then(m => m.CitaListComponent), canActivate: [roleGuard], data: { roles: ['ROLE_MEDICO', 'ROLE_PACIENTE'] } },
            { path: 'nueva-cita', loadComponent: () => import('./features/citas/cita-form.component').then(m => m.CitaFormComponent), canActivate: [roleGuard], data: { roles: ['ROLE_PACIENTE'] } },


            { path: 'reportes', loadComponent: () => import('./features/reportes/reportes.component').then(m => m.ReportesComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },


            { path: 'notificaciones', loadComponent: () => import('./features/notificaciones/notificacion-list.component').then(m => m.NotificacionListComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },
            { path: 'mis-notificaciones', loadComponent: () => import('./features/notificaciones/notificacion-list.component').then(m => m.NotificacionListComponent), canActivate: [roleGuard], data: { roles: ['ROLE_MEDICO', 'ROLE_PACIENTE'] } },


            { path: 'seguro', loadComponent: () => import('./features/seguro/seguro-validacion.component').then(m => m.SeguroValidacionComponent), canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN'] } },


            { path: '', canActivate: [redirectByRoleGuard], component: ShellComponent },
        ]
    },
    { path: '**', redirectTo: '/login' }
];
