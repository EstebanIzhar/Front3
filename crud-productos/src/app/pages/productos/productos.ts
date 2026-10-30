
import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductoService } from '../../services/producto';
import { Producto, NuevoProducto } from '../../models/producto';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {

  private productoService = inject(ProductoService);

  // Variables reactivas
  productos = signal<Producto[]>([]);
  cargando = signal(false);
  mensajeError = signal('');
  mensajeExito = signal('');

  // Control de edición
  modoEdicion = false;
  productoId: number | null = null;

  // Datos del formulario
  nuevoProducto: NuevoProducto = {
    nombre: '',
    categoria: '',
    precio: 0,
    stock: 0
  };

  ngOnInit(): void {
    this.obtenerProductos();
  }

  // GET: Consultar productos
  obtenerProductos(): void {
    this.cargando.set(true);
    this.mensajeError.set('');

    this.productoService.obtenerProductos().subscribe({
      next: (datos: Producto[]) => {
        this.productos.set(datos);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error('Error al consultar productos:', error);
        this.mensajeError.set('Error al consultar la API.');
        this.cargando.set(false);
      }
    });
  }

  // POST: Agregar producto
  agregarProducto(): void {
    this.mensajeError.set('');
    this.mensajeExito.set('');

    this.productoService.agregarProducto(this.nuevoProducto).subscribe({
      next: (producto: Producto) => {
        this.productos.update(lista => [...lista, producto]);

        this.mensajeExito.set('Producto agregado correctamente.');
        this.limpiarFormulario();
      },
      error: (error) => {
        console.error('Error al agregar producto:', error);
        this.mensajeError.set('No se pudo agregar el producto.');
      }
    });
  }

  // Seleccionar producto para editar
  seleccionarProducto(producto: Producto): void {
    this.modoEdicion = true;
    this.productoId = producto.id;

    this.nuevoProducto = {
      nombre: producto.nombre,
      categoria: producto.categoria,
      precio: producto.precio,
      stock: producto.stock
    };

    this.mensajeExito.set('');
    this.mensajeError.set('');
  }

  // PUT: Actualizar producto completo
  actualizarProducto(): void {
    if (this.productoId === null) {
      return;
    }

    const productoActualizado: Producto = {
      id: this.productoId,
      ...this.nuevoProducto
    };

    this.productoService.actualizarProducto(
      this.productoId,
      productoActualizado
    ).subscribe({
      next: (producto: Producto) => {
        this.productos.update(lista =>
          lista.map(item =>
            item.id === producto.id ? producto : item
          )
        );

        this.mensajeExito.set('Producto actualizado correctamente.');
        this.limpiarFormulario();
      },
      error: (error) => {
        console.error('Error al actualizar producto:', error);
        this.mensajeError.set('No se pudo actualizar el producto.');
      }
    });
  }

  // PATCH: Actualizar solamente el precio
  actualizarPrecioParcial(id: number): void {
    const nuevoPrecio = prompt('Introduce el nuevo precio:');

    if (nuevoPrecio === null || nuevoPrecio.trim() === '') {
      return;
    }

    const precio = Number(nuevoPrecio);

    if (!Number.isFinite(precio) || precio <= 0) {
      this.mensajeError.set('Introduce un precio válido mayor que cero.');
      this.mensajeExito.set('');
      return;
    }

    this.productoService.modificarProducto(id, { precio }).subscribe({
      next: (producto: Producto) => {
        this.productos.update(lista =>
          lista.map(item =>
            item.id === producto.id ? producto : item
          )
        );

        this.mensajeExito.set('Precio actualizado mediante PATCH.');
        this.mensajeError.set('');
      },
      error: (error) => {
        console.error('Error al modificar el precio:', error);
        this.mensajeError.set('No se pudo actualizar el precio.');
      }
    });
  }

  // DELETE: Eliminar producto
  eliminarProducto(id: number): void {
    const confirmar = confirm(
      '¿Estás seguro de que deseas eliminar este producto?'
    );

    if (!confirmar) {
      return;
    }

    this.mensajeError.set('');
    this.mensajeExito.set('');

    this.productoService.eliminarProducto(id).subscribe({
      next: () => {
        this.productos.update(lista =>
          lista.filter(producto => producto.id !== id)
        );

        this.mensajeExito.set('Producto eliminado correctamente.');
      },
      error: (error) => {
        console.error('Error al eliminar producto:', error);
        this.mensajeError.set('No se pudo eliminar el producto.');
      }
    });
  }

  // Cancelar edición
  cancelarEdicion(): void {
    this.limpiarFormulario();
  }

  // Limpiar formulario
  limpiarFormulario(): void {
    this.nuevoProducto = {
      nombre: '',
      categoria: '',
      precio: 0,
      stock: 0
    };

    this.modoEdicion = false;
    this.productoId = null;
  }
}
