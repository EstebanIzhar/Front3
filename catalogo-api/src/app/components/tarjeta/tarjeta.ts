import { Component, input } from '@angular/core';

import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class Tarjeta {

  personaje = input.required<Personaje>();

}