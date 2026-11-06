
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import {
  EventMonitorService,
  EventoMonitor
} from './services/event-monitor.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private destroyRef = inject(DestroyRef);

  contador = 0;
  monitoreoActivo = false;

  eventos: EventoMonitor[] = [];

  constructor(
    private monitorService: EventMonitorService
  ) {

    this.monitorService.contador$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(valor => {
        this.contador = valor;
      });

    this.monitorService.eventos$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(evento => {

        this.eventos.unshift(evento);

        this.eventos = this.eventos.slice(0, 10);

      });

  }

  iniciarMonitoreo(): void {

    this.monitorService.iniciar();

    this.monitoreoActivo = this.monitorService.activo;

  }

  detenerMonitoreo(): void {

    this.monitorService.detener();

    this.monitoreoActivo = false;

  }

  reiniciarMonitoreo(): void {

    this.monitorService.reiniciar();

    this.monitoreoActivo = false;
    this.eventos = [];
    this.contador = 0;

  }

}
