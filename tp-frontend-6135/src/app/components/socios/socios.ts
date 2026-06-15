import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { SociosService } from '../../services/socios';
import { Socio } from '../../types/models';

@Component({
  selector: 'app-socios',
  standalone: false,
  templateUrl: './socios.html',
  styleUrl: './socios.css',
})
export class Socios implements OnInit {
  socios: Socio[] = [];
  cargando = true;
  error = '';
  mensaje = '';
  soloActivos = false;

  nuevo: Socio = {
    nombre: '',
    apellido: '',
    foto: '',
    dni: '',
    numeroSocio: 0,
    activo: true,
  };

  constructor(private service: SociosService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando = true;
    this.error = '';
    const peticion = this.soloActivos ? this.service.getActivos() : this.service.getAll();

    peticion.subscribe({
      next: (data) => {
        this.socios = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'No se pudieron cargar los socios. Verificá que el backend esté corriendo.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }

  crear() {
    this.service.create(this.nuevo).subscribe({
      next: () => {
        this.mensaje = 'Socio dado de alta correctamente.';
        this.nuevo = {
          nombre: '',
          apellido: '',
          foto: '',
          dni: '',
          numeroSocio: 0,
          activo: true,
        };
        this.cargar();
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Error al dar de alta el socio.';
        this.cdr.detectChanges();
      },
    });
  }

  toggleActivo(socio: Socio) {
    if (!socio.id) return;
    this.service.update(socio.id, { activo: !socio.activo }).subscribe({
      next: () => this.cargar(),
      error: () => {
        this.error = 'Error al modificar el socio.';
        this.cdr.detectChanges();
      },
    });
  }

  eliminar(id: number | undefined) {
    if (!id) return;
    this.service.delete(id).subscribe({
      next: () => {
        this.mensaje = 'Socio eliminado.';
        this.cargar();
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Error al eliminar el socio.';
        this.cdr.detectChanges();
      },
    });
  }
}
