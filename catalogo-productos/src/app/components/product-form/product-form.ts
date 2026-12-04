
import {
  Component,
  effect,
  input,
  output,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Producto } from '../../models/producto';

export type DatosProducto = Omit<Producto, 'id'>;

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductFormComponent {

  private fb = inject(FormBuilder);

  producto = input<Producto | null>(null);

  guardar = output<DatosProducto>();
  cancelar = output<void>();

  formulario = this.fb.nonNullable.group({
    nombre: [
      '',
      [
        Validators.required,
        Validators.pattern(/\S/)
      ]
    ],
    descripcion: [
      '',
      [
        Validators.required,
        Validators.pattern(/\S/)
      ]
    ],
    precio: [
      0,
      [
        Validators.required,
        Validators.min(0.01)
      ]
    ],
    categoria: [
      '',
      [
        Validators.required,
        Validators.pattern(/\S/)
      ]
    ],
    disponible: [true]
  });

  constructor() {
    effect(() => {
      const productoActual = this.producto();

      if (productoActual) {
        this.formulario.patchValue({
          nombre: productoActual.nombre,
          descripcion: productoActual.descripcion,
          precio: productoActual.precio,
          categoria: productoActual.categoria,
          disponible: productoActual.disponible
        });
      } else {
        this.formulario.reset({
          nombre: '',
          descripcion: '',
          precio: 0,
          categoria: '',
          disponible: true
        });
      }
    });
  }

  private normalizarTexto(texto: string): string {
    const limpio = texto.trim().replace(/\s+/g, ' ');

    if (!limpio) {
      return '';
    }

    return limpio.charAt(0).toLocaleUpperCase('es-MX')
      + limpio.slice(1);
  }

  private normalizarDescripcion(texto: string): string {
    const limpio = texto.trim().replace(/[ \t]+/g, ' ');

    if (!limpio) {
      return '';
    }

    return limpio.charAt(0).toLocaleUpperCase('es-MX')
      + limpio.slice(1);
  }

  guardarProducto(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos = this.formulario.getRawValue();

    const productoNormalizado: DatosProducto = {
      nombre: this.normalizarTexto(datos.nombre),
      descripcion: this.normalizarDescripcion(datos.descripcion),
      precio: datos.precio,
      categoria: this.normalizarTexto(datos.categoria),
      disponible: datos.disponible
    };

    if (
      !productoNormalizado.nombre ||
      !productoNormalizado.descripcion ||
      !productoNormalizado.categoria ||
      !Number.isFinite(productoNormalizado.precio) ||
      productoNormalizado.precio <= 0
    ) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.guardar.emit(productoNormalizado);
  }

  cancelarFormulario(): void {
    this.cancelar.emit();
  }
}
