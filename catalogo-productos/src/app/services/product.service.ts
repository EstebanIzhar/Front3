
import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Teclado mecánico',
      descripcion: 'Teclado para computadora con interruptores mecánicos.',
      precio: 850,
      categoria: 'Accesorios',
      disponible: true
    },
    {
      id: 2,
      nombre: 'Mouse inalámbrico',
      descripcion: 'Mouse inalámbrico con diseño ergonómico.',
      precio: 450,
      categoria: 'Accesorios',
      disponible: true
    },
    {
      id: 3,
      nombre: 'Monitor de 24 pulgadas',
      descripcion: 'Monitor Full HD para trabajo y entretenimiento.',
      precio: 2800,
      categoria: 'Monitores',
      disponible: true
    },
    {
      id: 4,
      nombre: 'Audífonos',
      descripcion: 'Audífonos inalámbricos.',
      precio: 650,
      categoria: 'Audio',
      disponible: false
    }
  ];

  obtenerProductos(): Observable<Producto[]> {
    return of([...this.productos]).pipe(delay(500));
  }

  obtenerProducto(id: number): Observable<Producto | undefined> {
    return of(this.productos.find(producto => producto.id === id))
      .pipe(delay(300));
  }

  agregarProducto(producto: Omit<Producto, 'id'>): Observable<Producto> {
    const nuevoProducto: Producto = {
      ...producto,
      id: Math.max(0, ...this.productos.map(p => p.id)) + 1
    };

    this.productos.push(nuevoProducto);

    return of({ ...nuevoProducto });
  }

  simularError(): Observable<Producto[]> {
    return throwError(
      () => new Error('No fue posible cargar los productos.')
    );
  }
}

