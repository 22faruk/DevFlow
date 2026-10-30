import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: 'kanban', 
    loadComponent: () => import('./core/features/kanban/kanban').then(m => m.KanbanComponent) 
  },
  { 
    path: '**', 
    redirectTo: '' 
  }
];