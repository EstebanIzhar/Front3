
import { Component, inject } from '@angular/core';
import { SidebarService, AccionSidebar } from '../../services/sidebar.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent {

  private sidebarService = inject(SidebarService);

  opcionActiva: AccionSidebar = 'inicio';

  seleccionarOpcion(accion: AccionSidebar): void {
    this.opcionActiva = accion;
    this.sidebarService.ejecutarAccion(accion);
  }
}
