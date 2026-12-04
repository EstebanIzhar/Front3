
import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ApiService } from '../../services/api';
import { Personaje } from '../../interfaces/personaje.interface';
import { Tarjeta } from '../tarjeta/tarjeta';

@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [Tarjeta],
  templateUrl: './lista.html',
  styleUrl: './lista.css'
})
export class Lista implements OnInit {

  personajes = signal<Personaje[]>([]);
  cargando = signal(true);
  error = signal('');

  paginaActual = signal(1);
  totalPaginas = signal(1);

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      const pagina = Math.max(
        1,
        Number(params.get('pagina')) || 1
      );

      this.paginaActual.set(pagina);
      this.cargarPersonajes(pagina);

    });

  }

  cargarPersonajes(pagina: number): void {

    this.cargando.set(true);
    this.error.set('');

    this.apiService.getAll(pagina).subscribe({

      next: respuesta => {

        this.personajes.set(respuesta.results);
        this.totalPaginas.set(respuesta.info.pages);
        this.cargando.set(false);

      },

      error: err => {

        this.error.set(err.message);
        this.cargando.set(false);

      }

    });

  }

  cambiarPagina(n: number): void {

    if (n < 1 || n > this.totalPaginas()) {
      return;
    }

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { pagina: n },
      queryParamsHandling: 'merge'
    });

  }

}
