import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Socios } from './components/socios/socios';
import { Transacciones } from './components/transacciones/transacciones';
import { Empleados } from './components/empleados/empleados';
import { Publicaciones } from './components/publicaciones/publicaciones';

@NgModule({
  declarations: [App, Socios, Transacciones, Empleados, Publicaciones],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
