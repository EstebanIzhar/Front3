
import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCardComponent {

  producto = input.required<Producto>();

  verDetalle = output<number>();
  eliminar = output<number>();
  editar = output<Producto>();

  mostrarDetalle(): void {
    this.verDetalle.emit(this.producto().id);
  }

  editarProducto(): void {
    this.editar.emit(this.producto());
  }

  eliminarProducto(): void {
    this.eliminar.emit(this.producto().id);
  }
}
