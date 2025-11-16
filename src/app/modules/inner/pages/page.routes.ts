import { Routes } from '@angular/router';
import { hasRoleGuard } from '../../../core/guards/has-role.guard'; // Roles based guard


export default [
  {
    path: '',
    loadComponent: () => import('./dashboard/dashboard'),
  },
  // Veterinary Clinic Routes
  {
    path: 'pets',
    loadComponent: () => import('./pets/pets-list'),
  },
  {
    path: 'pets/register',
    canActivate: [hasRoleGuard(['vet-staff', 'admin'])],
    loadComponent: () => import('./pets/pet-register'),
  },
  {
    path: 'pets/:id',
    loadComponent: () => import('./pets/pet-detail'),
  },
  {
    path: 'appointments',
    loadComponent: () => import('./appointments/appointments-calendar'),
  },
  {
    path: 'appointments/new',
    loadComponent: () => import('./appointments/appointment-new'),
  },
  {
    path: 'medical-history/:petId',
    loadComponent: () => import('./medical-history/medical-history'),
  },
  // Legacy routes (keep for compatibility)
  {
    path: 'orders',
    canActivate: [hasRoleGuard(['sales', 'admin'])],
    loadComponent: () => import('./orders/orders'),
  },
  {
    path: 'reports',
    canActivate: [hasRoleGuard(['manager', 'admin'])],
    loadComponent: () => import('./reports/reports'),
  },
  {
    path: 'admin',
    canActivate: [hasRoleGuard(['admin'])],
    loadComponent: () => import('./admin/admin'),
  },
] as Routes;

