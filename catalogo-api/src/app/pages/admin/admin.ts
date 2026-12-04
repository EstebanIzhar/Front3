
import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {

  hayCambios = false;

  contenido = '';

  detectarCambios(): void {
    this.hayCambios = true;
  }

  guardar(): void {
    this.hayCambios = false;
    alert('Cambios guardados correctamente.');
  }
}
