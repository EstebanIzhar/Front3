
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Producto, NuevoProducto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/productos';

  // GET: Consultar productos
  obtenerProductos(): Observable<Producto[]> {
    const url = `${this.apiUrl}?_=${Date.now()}`;
    return this.http.get<Producto[]>(url);
  }

  // POST: Agregar producto
  agregarProducto(producto: NuevoProducto): Observable<Producto> {
    return this.http.post<Producto>(this.apiUrl, producto);
  }

  // PUT: Actualizar producto completo
  actualizarProducto(id: number, producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(
      `${this.apiUrl}/${id}`,
      producto
    );
  }

  // PATCH: Actualizar solamente algunos campos
  modificarProducto(
    id: number,
    cambios: Partial<Producto>
  ): Observable<Producto> {
    return this.http.patch<Producto>(
      `${this.apiUrl}/${id}`,
      cambios
    );
  }

  // DELETE: Eliminar producto
  eliminarProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
