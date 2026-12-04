
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export type AccionSidebar =
  | 'inicio'
  | 'productos'
  | 'registro'
  | 'estadisticas';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {

  private accionSubject = new Subject<AccionSidebar>();

  accion$ = this.accionSubject.asObservable();

  ejecutarAccion(accion: AccionSidebar): void {
    this.accionSubject.next(accion);
  }
}
