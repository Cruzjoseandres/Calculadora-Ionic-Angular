import { Routes } from '@angular/router';
import { CalculadoraComponent } from './calculadora/calculadora.component';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'calculadora',
    loadComponent: () => import('./calculadora/calculadora.component').then( m => m.CalculadoraComponent)
  }
];
