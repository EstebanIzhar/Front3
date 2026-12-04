import {
  Component,
  OnDestroy,
  OnInit,
  ChangeDetectorRef,
  inject
} from '@angular/core';
import { Router } from '@angular/router';
import {
  BehaviorSubject,
  combineLatest,
  Subject,
  takeUntil,
  map
} from 'rxjs';

import { ProductService } from '../../services/product.service';
import { SidebarService } from '../../services/sidebar.service';

import { ProductCardComponent } from '../../components/product-card/product-card';
import {
  ProductSearchComponent,
  FiltrosProducto
} from '../../components/product-search/product-search';
import { StatisticsComponent } from '../../components/statistics/statistics';
import {
  ProductFormComponent,
  DatosProducto
} from '../../components/product-form/product-form';

import { Producto } from '../../models/producto';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    ProductCardComponent,
    ProductSearchComponent,
    StatisticsComponent,
    ProductFormComponent
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent implements OnInit, OnDestroy {

  private productService = inject(ProductService);
  private sidebarService = inject(SidebarService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  private filtrosSubject = new BehaviorSubject<FiltrosProducto>({
    texto: '',
    categoria: '',
    disponibilidad: 'todos',
    orden: 'nombre'
  });

  private destruir$ = new Subject<void>();

  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  categorias: string[] = [];

  mensaje = '';
  mostrarFormulario = false;
  productoEnEdicion: Producto | null = null;

  ngOnInit(): void {
    this.cargarCategorias();
    this.conectarProductosYFiltros();
    this.escucharSidebar();
  }

  cargarCategorias(): void {
    this.productService.obtenerCategorias()
      .pipe(takeUntil(this.destruir$))
      .subscribe(categorias => {
        this.categorias = categorias;
      });
  }


conectarProductosYFiltros(): void {
  combineLatest([
    this.productService.obtenerProductos(),
    this.filtrosSubject.asObservable()
  ]).pipe(
    map(([productos, filtros]) => {

      let resultado = [...productos];

      const normalizar = (texto: string): string => {
        return texto
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .trim();
      };

      const texto = normalizar(filtros.texto);

      if (texto) {
        resultado = resultado.filter(producto =>
          normalizar(producto.nombre).includes(texto) ||
          normalizar(producto.descripcion).includes(texto) ||
          normalizar(producto.categoria).includes(texto)
        );
      }

      if (filtros.categoria) {
        resultado = resultado.filter(producto =>
          producto.categoria === filtros.categoria
        );
      }

      if (filtros.disponibilidad === 'disponible') {
        resultado = resultado.filter(producto => producto.disponible);
      }

      if (filtros.disponibilidad === 'agotado') {
        resultado = resultado.filter(producto => !producto.disponible);
      }

      if (filtros.orden === 'menor') {
        resultado.sort((a, b) => a.precio - b.precio);
      } else if (filtros.orden === 'mayor') {
        resultado.sort((a, b) => b.precio - a.precio);
      } else {
        resultado.sort((a, b) => a.nombre.localeCompare(b.nombre));
      }

      return {
        todos: productos,
        filtrados: resultado
      };
    }),
    takeUntil(this.destruir$)
  ).subscribe(resultado => {
    this.productos = resultado.todos;
    this.productosFiltrados = resultado.filtrados;
  });
}


escucharSidebar(): void {
  this.sidebarService.accion$
    .pipe(takeUntil(this.destruir$))
    .subscribe(accion => {

      switch (accion) {

        case 'inicio':
          this.mostrarFormulario = false;
          this.productoEnEdicion = null;
          window.scrollTo({ top: 0, behavior: 'smooth' });
          break;

        case 'productos':
          this.mostrarFormulario = false;
          this.productoEnEdicion = null;

          this.filtrosSubject.next({
            texto: '',
            categoria: '',
            disponibilidad: 'todos',
            orden: 'nombre'
          });

          this.desplazarA('productos');
          break;

        case 'registro':
          this.abrirNuevoProducto();
          this.desplazarA('formulario-producto');
          break;

        case 'estadisticas':
          this.mostrarFormulario = false;
          this.productoEnEdicion = null;
          this.desplazarA('estadisticas');
          break;
      }

      // Actualiza la vista después de recibir la acción.
      this.cdr.detectChanges();
    });
}

  private desplazarA(id: string): void {
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  }

  actualizarFiltros(filtros: FiltrosProducto): void {
    this.filtrosSubject.next(filtros);
  }

  verDetalle(id: number): void {
    this.router.navigate(['/productos', id]);
  }

  abrirNuevoProducto(): void {
    this.productoEnEdicion = null;
    this.mostrarFormulario = true;
    this.mensaje = '';
    
    console.log('Formulario abierto', this.mostrarFormulario);
  }

  abrirEdicion(producto: Producto): void {
    this.productoEnEdicion = producto;
    this.mostrarFormulario = true;
    this.mensaje = '';
  }

  guardarProducto(datos: DatosProducto): void {
    if (this.productoEnEdicion) {
      const actualizado: Producto = {
        id: this.productoEnEdicion.id,
        ...datos
      };

      this.productService.actualizarProducto(actualizado);
      this.mensaje = 'Producto actualizado correctamente.';
    } else {
      this.productService.agregarProducto(datos);
      this.mensaje = 'Producto registrado correctamente.';
    }

    this.cerrarFormulario();
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.productoEnEdicion = null;
  }

  eliminarProducto(id: number): void {
    const confirmar = confirm(
      '¿Estás seguro de que deseas eliminar este producto?'
    );

    if (!confirmar) {
      return;
    }

    this.productService.eliminarProducto(id);
    this.mensaje = 'Producto eliminado correctamente.';
  }

  ngOnDestroy(): void {
    this.destruir$.next();
    this.destruir$.complete();
  }
}
