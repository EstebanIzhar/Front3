
import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

@Component({
  selector: 'app-registro-reactivo',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './registro-reactivo.html',
  styleUrl: './registro-reactivo.css'
})
export class RegistroReactivo {
  registroForm = new FormGroup({
    nombre: new FormControl('', [
      Validators.required
    ]),
    apellidos: new FormControl('', [
      Validators.required
    ]),
    correo: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    telefono: new FormControl('', [
      Validators.required
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ])
  });

  datosRegistrados: {
    nombre: string;
    apellidos: string;
    correo: string;
    telefono: string;
    password: string;
  } | null = null;

  enviado = false;

  registrar(): void {
    this.enviado = true;

    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    this.datosRegistrados = this.registroForm.getRawValue() as {
      nombre: string;
      apellidos: string;
      correo: string;
      telefono: string;
      password: string;
    };

    console.log('Datos registrados:', this.datosRegistrados);
  }
}
