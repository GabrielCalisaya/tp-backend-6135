import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { EmpleadosService } from '../../services/empleados';
import { Empleado } from '../../types/models';

@Component({
  selector: 'app-empleados',
  standalone: false,
  templateUrl: './empleados.html',
  styleUrl: './empleados.css',
})
export class Empleados implements OnInit {
  empleados: Empleado[] = [];
  empleadoSeleccionado: Empleado | null = null;
  idBusqueda = 1;
  cargando = true;
  error = '';

  nuevo: Empleado = {
    nombre: '',
    apellido: '',
    dni: '',
    email: '',
  };

  constructor(private service: EmpleadosService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando = true;
    this.service.getAll().subscribe({
      next: (data) => {
        this.empleados = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Error al cargar empleados.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }

  crear() {
    this.service.create(this.nuevo).subscribe({
      next: () => {
        this.nuevo = { nombre: '', apellido: '', dni: '', email: '' };
        this.cargar();
      },
      error: () => {
        this.error = 'Error al dar de alta el empleado.';
        this.cdr.detectChanges();
      },
    });
  }

  buscarUno() {
    this.service.getOne(this.idBusqueda).subscribe({
      next: (data) => {
        this.empleadoSeleccionado = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.empleadoSeleccionado = null;
        this.error = 'Empleado no encontrado.';
        this.cdr.detectChanges();
      },
    });
  }
}
