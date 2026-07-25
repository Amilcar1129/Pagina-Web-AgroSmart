import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AdminPanelComponent } from './components/admin-panel/admin-panel';

export const routes: Routes = [
  { path: 'admin', component: AdminPanelComponent },
  { path: '', component: HomeComponent },

  // Si quieres rutas para secciones individuales (opcional)
  { path: 'proyecto', redirectTo: '/#proyecto' },
  { path: 'estadisticas', redirectTo: '/#estadisticas' },
  { path: 'galeria', redirectTo: '/#galeria' },
  { path: 'alianzas', redirectTo: '/#alianzas' },
  { path: 'contacto', redirectTo: '/#contacto' },
  { path: '**', redirectTo: '' }
];