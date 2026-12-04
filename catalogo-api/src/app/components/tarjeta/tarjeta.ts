
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class Tarjeta {

  personaje = input.required<Personaje>();

}
