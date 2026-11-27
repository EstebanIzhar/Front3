
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCardComponent } from './product-card.component';
import { Producto } from '../../models/producto';

describe('ProductCardComponent', () => {
  let fixture: ComponentFixture<ProductCardComponent>;

  const productoPrueba: Producto = {
    id: 1,
    nombre: 'Teclado mecánico',
    descripcion: 'Teclado para computadora',
    precio: 850,
    categoria: 'Accesorios',
    disponible: true
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCardComponent);
    fixture.componentRef.setInput('producto', productoPrueba);
    fixture.detectChanges();
  });

  it('debe mostrar el nombre del producto', () => {
    const elemento: HTMLElement = fixture.nativeElement;

    expect(elemento.textContent).toContain('Teclado mecánico');
  });

  it('debe emitir el identificador al presionar el botón', () => {
    const componente = fixture.componentInstance;
    const emitir = spyOn(componente.verDetalle, 'emit');

    const boton: HTMLButtonElement =
      fixture.nativeElement.querySelector('button');

    boton.click();

    expect(emitir).toHaveBeenCalledWith(1);
  });
});
