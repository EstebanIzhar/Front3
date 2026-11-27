import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  producto = input.required<Producto>();

  verDetalle = output<number>();

  mostrarDetalle(): void {
    this.verDetalle.emit(this.producto().id);
  }
}

