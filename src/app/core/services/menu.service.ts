// features/seguridad/services/menu.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import {
  MenuData,
  MenuResponse,
  MenuTree,
  SeccionConOpciones,
} from '../models/menu.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private http = inject(HttpClient);
  private apiUrl = environment.API_SEGURIDAD;

  getMenu(usuarioId: number, sistemaId: number): Observable<MenuTree[]> {
    return this.http
      .post<MenuResponse>(`${this.apiUrl}Acceso/ObtenerMenu`, {
        IdUsuario: usuarioId,
        IdSistema:sistemaId,
      })
      .pipe(map((res) => this.buildTree(res.data)));
  }

  /**
   * Convierte la respuesta plana { modulos[], secciones[], opciones[] }
   * en un árbol anidado listo para el sidebar.
   */
  private buildTree(data: MenuData): MenuTree[] {
    return data.modulos.map((modulo) => {
      const seccionesDelModulo = data.secciones.filter(
        (s) => s.idModulo === modulo.id,
      );

      const secciones: SeccionConOpciones[] = seccionesDelModulo.map(
        (seccion) => ({
          seccion,
          opciones: data.opciones.filter(
            (o) =>
              o.idModulo === modulo.id && o.idSeccion === seccion.idSeccion,
          ),
        }),
      );

      return { modulo, secciones };
    });
  }
}
