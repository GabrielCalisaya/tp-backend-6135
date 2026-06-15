import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { PublicacionesService } from '../../services/publicaciones';
import { EmpleadosService } from '../../services/empleados';
import { Empleado, Publicacion } from '../../types/models';

@Component({
  selector: 'app-publicaciones',
  standalone: false,
  templateUrl: './publicaciones.html',
  styleUrl: './publicaciones.css',
})
export class Publicaciones implements OnInit {
  publicaciones: Publicacion[] = [];
  empleados: Empleado[] = [];
  cargando = true;
  error = '';
  tituloBusqueda = '';
  vigenteBusqueda: boolean | null = null;

  nueva: Publicacion = {
    titulo: '',
    contenido: '',
    imagenAsociada: '',
    fechaPublicacion: new Date().toISOString().slice(0, 10),
    vigente: true,
    empleadoId: 0,
  };

  constructor(
    private publicacionesService: PublicacionesService,
    private empleadosService: EmpleadosService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.empleadosService.getAll().subscribe({
      next: (data) => {
        this.empleados = data;
        if (data.length > 0 && data[0].id) {
          this.nueva.empleadoId = data[0].id;
        }
        this.cdr.detectChanges();
      },
    });
    this.cargar();
  }

  cargar() {
    this.cargando = true;
    this.publicacionesService.getAll().subscribe({
      next: (data) => {
        this.publicaciones = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Error al cargar publicaciones.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }

  crear() {
    this.publicacionesService.create(this.nueva).subscribe({
      next: () => {
        this.nueva = {
          titulo: '',
          contenido: '',
          imagenAsociada: '',
          fechaPublicacion: new Date().toISOString().slice(0, 10),
          vigente: true,
          empleadoId: this.empleados[0]?.id || 0,
        };
        this.cargar();
      },
      error: () => {
        this.error = 'Error al crear la publicacion.';
        this.cdr.detectChanges();
      },
    });
  }

  buscar() {
    this.cargando = true;
    this.publicacionesService.buscar(this.tituloBusqueda, this.vigenteBusqueda).subscribe({
      next: (data) => {
        this.publicaciones = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Error en la busqueda.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }

  toggleVigente(p: Publicacion) {
    if (!p.id) return;
    this.publicacionesService.update(p.id, { vigente: !p.vigente }).subscribe({
      next: () => this.cargar(),
    });
  }

  eliminar(id: number | undefined) {
    if (!id) return;
    this.publicacionesService.delete(id).subscribe({
      next: () => this.cargar(),
    });
  }
}
