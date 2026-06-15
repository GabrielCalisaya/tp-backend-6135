import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { TransaccionesService } from '../../services/transacciones';
import { Transaccion } from '../../types/models';

@Component({
  selector: 'app-transacciones',
  standalone: false,
  templateUrl: './transacciones.html',
  styleUrl: './transacciones.css',
})
export class Transacciones implements OnInit {
  transacciones: Transaccion[] = [];
  cargando = true;
  error = '';
  emailBusqueda = '';
  origenBusqueda = 'es';
  destinoBusqueda = 'en';

  nueva: Transaccion = {
    idiomaOrigen: 'es',
    textoOrigen: '',
    idiomaDestino: 'en',
    textoDestino: '',
    emailCliente: '',
  };

  constructor(private service: TransaccionesService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarTodas();
  }

  cargarTodas() {
    this.cargando = true;
    this.error = '';
    this.service.getAll().subscribe({
      next: (data) => {
        this.transacciones = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Error al cargar transacciones.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }

  crear() {
    this.service.create(this.nueva).subscribe({
      next: () => {
        this.nueva = {
          idiomaOrigen: 'es',
          textoOrigen: '',
          idiomaDestino: 'en',
          textoDestino: '',
          emailCliente: '',
        };
        this.cargarTodas();
      },
      error: () => {
        this.error = 'Error al registrar la transaccion.';
        this.cdr.detectChanges();
      },
    });
  }

  buscarPorEmail() {
    if (!this.emailBusqueda) return;
    this.cargando = true;
    this.service.getByEmail(this.emailBusqueda).subscribe({
      next: (data) => {
        this.transacciones = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Error en la busqueda por email.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }

  buscarPorIdiomas() {
    this.cargando = true;
    this.service.getByIdiomas(this.origenBusqueda, this.destinoBusqueda).subscribe({
      next: (data) => {
        this.transacciones = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Error en la busqueda por idiomas.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }
}
