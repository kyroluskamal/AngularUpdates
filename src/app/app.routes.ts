import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'product/:id',
    loadComponent: () => import('../product/product').then((m) => m.ProductComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
