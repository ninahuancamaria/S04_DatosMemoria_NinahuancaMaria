import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaVentasComponent }    from '../features/ventas/pages/lista-ventas/lista-ventas.component';
import { RegistroVentaComponent }  from '../features/ventas/pages/registro-venta/registro-venta.component';

const routes: Routes = [
  { path: '',          redirectTo: 'ventas', pathMatch: 'full' },
  { path: 'ventas',         component: ListaVentasComponent },
  { path: 'ventas/nuevo',   component: RegistroVentaComponent },
  { path: '**',        redirectTo: 'ventas' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
