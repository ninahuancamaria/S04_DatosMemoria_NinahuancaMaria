import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule }         from './app-routing.module';
import { AppComponent }             from './app.component';
import { ListaVentasComponent }     from '../features/ventas/pages/lista-ventas/lista-ventas.component';
import { RegistroVentaComponent }   from '../features/ventas/pages/registro-venta/registro-venta.component';

@NgModule({
  declarations: [
    AppComponent,
    ListaVentasComponent,
    RegistroVentaComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
