import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Socios } from './components/socios/socios';
import { Transacciones } from './components/transacciones/transacciones';
import { Empleados } from './components/empleados/empleados';
import { Publicaciones } from './components/publicaciones/publicaciones';

const routes: Routes = [
  { path: '', redirectTo: 'socios', pathMatch: 'full' },
  { path: 'socios', component: Socios },
  { path: 'transacciones', component: Transacciones },
  { path: 'empleados', component: Empleados },
  { path: 'publicaciones', component: Publicaciones },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
