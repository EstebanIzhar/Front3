
import { Injectable } from '@angular/core';

import {
  BehaviorSubject,
  interval,
  Subject,
  Subscription
} from 'rxjs';

export interface EventoMonitor {
  id: number;
  valor: number;
  fecha: string;
}

@Injectable({
  providedIn: 'root'
})
export class EventMonitorService {

  private contador = 0;
  private siguienteId = 1;

  private contadorSubject = new BehaviorSubject<number>(0);

  private eventosSubject = new Subject<EventoMonitor>();

  contador$ = this.contadorSubject.asObservable();

  eventos$ = this.eventosSubject.asObservable();

  private suscripcion?: Subscription;

  get activo(): boolean {
    return !!this.suscripcion && !this.suscripcion.closed;
  }

  iniciar(): void {

    // Evitar suscripciones duplicadas
    if (this.activo) {
      return;
    }

    this.suscripcion = interval(1000).subscribe(() => {

      this.contador++;

      this.contadorSubject.next(this.contador);

      const evento: EventoMonitor = {
        id: this.siguienteId++,
        valor: this.contador,
        fecha: new Date().toLocaleTimeString()
      };

      this.eventosSubject.next(evento);

    });

  }

  detener(): void {

    if (this.suscripcion) {

      this.suscripcion.unsubscribe();

      this.suscripcion = undefined;

    }

  }

  reiniciar(): void {

    this.detener();

    this.contador = 0;

    this.siguienteId = 1;

    this.contadorSubject.next(0);

  }

}
