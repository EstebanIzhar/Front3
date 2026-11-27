
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  private routeSubscription?: Subscription;
  private productSubscription?: Subscription;

  producto?: Producto;
  cargando = true;
  error = '';

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));

      this.productSubscription?.unsubscribe();
      this.producto = undefined;
      this.error = '';

      if (!Number.isInteger(id) || id <= 0) {
        this.error = 'El identificador del producto no es válido.';
        this.cargando = false;
        return;
      }

      this.cargarProducto(id);
    });
  }

  private cargarProducto(id: number): void {
    this.cargando = true;

    this.productSubscription = this.productService
      .obtenerProducto(id)
      .subscribe({
        next: producto => {
          if (producto) {
            this.producto = producto;
          } else {
            this.error = 'No se encontró el producto solicitado.';
          }

          this.cargando = false;
        },
        error: () => {
          this.error = 'No fue posible cargar el producto.';
          this.cargando = false;
        }
      });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
    this.productSubscription?.unsubscribe();
  }
}
