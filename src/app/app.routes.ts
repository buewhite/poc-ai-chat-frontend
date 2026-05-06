import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'personas',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/user/persona-select/persona-select.component').then(m => m.PersonaSelectComponent)
  },
  {
    path: 'chat/:personaId',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/user/chat/chat.component').then(m => m.ChatComponent)
  },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./pages/admin/admin-shell/admin-shell.component').then(m => m.AdminShellComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'stats' },
      {
        path: 'config',
        loadComponent: () =>
          import('./pages/admin/config/config.component').then(m => m.ConfigComponent)
      },
      {
        path: 'personas',
        loadComponent: () =>
          import('./pages/admin/personas/personas.component').then(m => m.PersonasComponent)
      },
      {
        path: 'test-persona',
        loadComponent: () =>
          import('./pages/admin/test-persona/test-persona.component').then(m => m.TestPersonaComponent)
      },
      {
        path: 'stats',
        loadComponent: () =>
          import('./pages/admin/stats/stats.component').then(m => m.StatsComponent)
      }
    ]
  },
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '**', redirectTo: 'login' }
];
