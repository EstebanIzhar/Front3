import { Component, input, computed } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';

import { Producto } from '../../models/producto';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css'
})
export class StatisticsComponent {

  productos = input.required<Producto[]>();

  totalProductos = computed(() => this.productos().length);

  disponibles = computed(() =>
    this.productos().filter(producto => producto.disponible).length
  );

  agotados = computed(() =>
    this.productos().filter(producto => !producto.disponible).length
  );

  porcentajeDisponibles = computed(() => {
    const total = this.totalProductos();

    return total > 0
      ? (this.disponibles() / total) * 100
      : 0;
  });

  porcentajeAgotados = computed(() => {
    const total = this.totalProductos();

    return total > 0
      ? (this.agotados() / total) * 100
      : 0;
  });

  valorPromedio = computed(() => {
    const lista = this.productos();

    if (lista.length === 0) {
      return 0;
    }

    const suma = lista.reduce(
      (total, producto) => total + producto.precio,
      0
    );

    return suma / lista.length;
  });

  precioMinimo = computed(() => {
    const precios = this.productos().map(producto => producto.precio);

    return precios.length > 0 ? Math.min(...precios) : 0;
  });

  precioMaximo = computed(() => {
    const precios = this.productos().map(producto => producto.precio);

    return precios.length > 0 ? Math.max(...precios) : 0;
  });

  productosPorCategoria = computed(() => {
    const productos = this.productos();
    const categorias = new Map<string, number>();

    productos.forEach(producto => {
      const categoria = producto.categoria;

      categorias.set(
        categoria,
        (categorias.get(categoria) || 0) + 1
      );
    });

    return Array.from(categorias.entries())
      .map(([nombre, cantidad]) => ({
        nombre,
        cantidad,
        porcentaje: productos.length > 0
          ? (cantidad / productos.length) * 100
          : 0
      }))
      .sort((a, b) => b.cantidad - a.cantidad);
  });

}