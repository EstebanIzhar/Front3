
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';

import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private productosIniciales: Producto[] = [
    {
      id: 1,
      nombre: 'Teclado mecánico RGB',
      descripcion: 'Teclado mecánico con switches azules y conexión USB.',
      precio: 850,
      categoria: 'Accesorios',
      disponible: true
    },
    {
      id: 2,
      nombre: 'Mouse inalámbrico',
      descripcion: 'Mouse ergonómico con sensor óptico de alta precisión.',
      precio: 450,
      categoria: 'Accesorios',
      disponible: true
    },
    {
      id: 3,
      nombre: 'Monitor 24 pulgadas',
      descripcion: 'Monitor Full HD con panel IPS y frecuencia de 144 Hz.',
      precio: 2800,
      categoria: 'Monitores',
      disponible: true
    },
    {
      id: 4,
      nombre: 'Audífonos Bluetooth',
      descripcion: 'Audífonos inalámbricos con micrófono integrado.',
      precio: 650,
      categoria: 'Audio',
      disponible: false
    },
    {
      id: 5,
      nombre: 'Webcam Full HD',
      descripcion: 'Cámara web 1080p para videollamadas y streaming.',
      precio: 720,
      categoria: 'Accesorios',
      disponible: true
    },
    {
      id: 6,
      nombre: 'SSD 1 TB',
      descripcion: 'Unidad de almacenamiento de estado sólido.',
      precio: 1450,
      categoria: 'Almacenamiento',
      disponible: true
    },
    {
      id: 7,
      nombre: 'Memoria RAM 16 GB',
      descripcion: 'Memoria DDR4 de 16 GB para computadora de escritorio.',
      precio: 950,
      categoria: 'Componentes',
      disponible: true
    },
    {
      id: 8,
      nombre: 'Tarjeta gráfica',
      descripcion: 'Tarjeta gráfica dedicada para videojuegos y diseño.',
      precio: 6200,
      categoria: 'Componentes',
      disponible: false
    }
  ];

  private productosSubject = new BehaviorSubject<Producto[]>(
    this.productosIniciales
  );

  productos$: Observable<Producto[]> =
    this.productosSubject.asObservable();

  obtenerProductos(): Observable<Producto[]> {
    return this.productos$;
  }

  obtenerProducto(id: number): Observable<Producto | undefined> {
    return this.productos$.pipe(
      map(productos =>
        productos.find(producto => producto.id === id)
      )
    );
  }

  agregarProducto(
    datos: Omit<Producto, 'id'>
  ): Producto {

    const productosActuales = this.productosSubject.value;

    const nuevoProducto: Producto = {
      id: productosActuales.length > 0
        ? Math.max(...productosActuales.map(p => p.id)) + 1
        : 1,
      ...datos
    };

    this.productosSubject.next([
      ...productosActuales,
      nuevoProducto
    ]);

    return nuevoProducto;
  }

  actualizarProducto(productoActualizado: Producto): void {

    const productosActuales = this.productosSubject.value;

    const productosActualizados = productosActuales.map(producto =>
      producto.id === productoActualizado.id
        ? productoActualizado
        : producto
    );

    this.productosSubject.next(productosActualizados);
  }

  eliminarProducto(id: number): void {

    const productosActualizados = this.productosSubject.value.filter(
      producto => producto.id !== id
    );

    this.productosSubject.next(productosActualizados);
  }

  obtenerCategorias(): Observable<string[]> {
    return this.productos$.pipe(
      map(productos =>
        [...new Set(productos.map(producto => producto.categoria))]
      )
    );
  }
}
