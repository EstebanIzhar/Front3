
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCardComponent, ReactiveFormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);

  productos: Producto[] = [];
  cargando = true;
  error = '';
  mensaje = '';

  formulario = this.formBuilder.nonNullable.group({
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
    precio: [0, [Validators.required, Validators.min(0.01)]],
    categoria: ['', Validators.required],
    disponible: [true]
  });

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.cargando = true;
    this.error = '';

    this.productService.obtenerProductos().subscribe({
      next: productos => {
        this.productos = productos;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No fue posible cargar los productos.';
        this.cargando = false;
      }
    });
  }

  verDetalle(id: number): void {
    this.router.navigate(['/productos', id]);
  }

  agregarProducto(): void {
    this.mensaje = '';

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.productService.agregarProducto(
      this.formulario.getRawValue()
    ).subscribe({
      next: producto => {
        this.productos = [...this.productos, producto];

        this.formulario.reset({
          nombre: '',
          descripcion: '',
          precio: 0,
          categoria: '',
          disponible: true
        });

        this.mensaje = 'Producto registrado correctamente.';
      },
      error: () => {
        this.error = 'No fue posible registrar el producto.';
      }
    });
  }
}

