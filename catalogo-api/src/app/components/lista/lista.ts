import { Component, OnInit, signal } from '@angular/core';

import { ApiService } from '../../services/api.service';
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

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getAll().subscribe({
      next: (respuesta) => {
        this.personajes.set(respuesta.results);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.cargando.set(false);
      }
    });
  }
}