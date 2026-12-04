
import { Component, inject, input, signal, DestroyRef } from '@angular/core';
import { Router } from '@angular/router';
import { toObservable, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap, catchError, of } from 'rxjs';

import { ApiService } from '../../services/api';
import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class Detalle {

  id = input.required<string>();

  private api = inject(ApiService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  personaje = signal<Personaje | null>(null);
  cargando = signal(true);
  error = signal('');

  constructor() {

    toObservable(this.id).pipe(

      switchMap(id => {

        this.cargando.set(true);
        this.error.set('');
        this.personaje.set(null);

        return this.api.getById(Number(id)).pipe(
          catchError(() => {
            this.error.set('No se encontró el personaje solicitado.');
            return of(null);
          })
        );

      }),

      takeUntilDestroyed(this.destroyRef)

    ).subscribe(personaje => {

      this.personaje.set(personaje);
      this.cargando.set(false);

    });
  }

  volver(): void {
    this.router.navigate(['/catalogo']);
  }
}
