
import { Component, input, output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { startWith } from 'rxjs';

export interface FiltrosProducto {
  texto: string;
  categoria: string;
  disponibilidad: string;
  orden: string;
}

@Component({
  selector: 'app-product-search',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-search.html',
  styleUrl: './product-search.css'
})
export class ProductSearchComponent {

  private fb = inject(FormBuilder);

  categorias = input<string[]>([]);

  filtrosChange = output<FiltrosProducto>();

  formulario = this.fb.nonNullable.group({
    texto: [''],
    categoria: [''],
    disponibilidad: ['todos'],
    orden: ['nombre']
  });

  constructor() {
    this.formulario.valueChanges.pipe(
      startWith(this.formulario.getRawValue())
    ).subscribe(() => {
      this.filtrosChange.emit(this.formulario.getRawValue());
    });
  }

  limpiarFiltros(): void {
    this.formulario.reset({
      texto: '',
      categoria: '',
      disponibilidad: 'todos',
      orden: 'nombre'
    });
  }
}
