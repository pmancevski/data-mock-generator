import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { DataDesigner } from './pages/data-designer/data-designer';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'data-designer',
    component: DataDesigner
  },
  {
    path: '**',
    redirectTo: ''
  }
];