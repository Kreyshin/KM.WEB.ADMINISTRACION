import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
import { TipoAlmacen } from '../pages/tipo-almacen-page/tipo-almacen-page.component';
import {
  ApiResponse,
  TipoAlmacenActualizarRQ,
  TipoAlmacenConsultarRQ,
  TipoAlmacenCrearRQ,
  TipoAlmacenRs,
} from '../interfaces/tipo-almacen.interfaces';

@Injectable({ providedIn: 'root' })
export class TipoAlmacenService {
  private readonly baseUrl = `${environment.KM_API_GI}/TipoAlmacen`;

  constructor(private http: HttpClient) {}

  private getUsuario(): string {
    if (environment.tokenEstatico) return 'SISTEMA_DEV';
    try {
      return JSON.parse(localStorage.getItem('user') || '{}')?.usuario || 'SISTEMA';
    } catch {
      return 'SISTEMA';
    }
  }

  private mapRs(rs: TipoAlmacenRs): TipoAlmacen {
    return {
      id: rs.id,
      nombre: rs.nombre,
      descripcion: rs.descripcion || undefined,
      activo: rs.activo,
      estado: rs.estado,
    };
  }

  consultar(filtro: TipoAlmacenConsultarRQ = {}): Observable<TipoAlmacen[]> {
    let params = new HttpParams();
    if (filtro.nombre) params = params.set('nombre', filtro.nombre);
    if (filtro.activo !== undefined && filtro.activo !== null)
      params = params.set('activo', String(filtro.activo));

    return this.http
      .get<ApiResponse<TipoAlmacenRs[]>>(this.baseUrl, { params })
      .pipe(map((res) => (res.data ?? []).map((r) => this.mapRs(r))));
  }

  buscarPorId(id: number): Observable<TipoAlmacen> {
    return this.http
      .get<ApiResponse<TipoAlmacenRs>>(`${this.baseUrl}/${id}`)
      .pipe(map((res) => this.mapRs(res.data)));
  }

  crear(data: Pick<TipoAlmacen, 'nombre' | 'descripcion' | 'activo'>): Observable<ApiResponse<TipoAlmacenRs>> {
    const body: TipoAlmacenCrearRQ = {
      c_Nombre: data.nombre,
      c_Descripcion: data.descripcion,
      b_Activo: data.activo,
      c_Usuario_Creacion: this.getUsuario(),
    };
    return this.http.post<ApiResponse<TipoAlmacenRs>>(this.baseUrl, body);
  }

  actualizar(id: number, data: Pick<TipoAlmacen, 'nombre' | 'descripcion' | 'activo'>): Observable<ApiResponse<TipoAlmacenRs>> {
    const body: TipoAlmacenActualizarRQ = {
      c_Nombre: data.nombre,
      c_Descripcion: data.descripcion,
      b_Activo: data.activo,
      c_Usuario_Modifiacion: this.getUsuario(),
    };
    return this.http.put<ApiResponse<TipoAlmacenRs>>(`${this.baseUrl}/${id}`, body);
  }

  eliminar(id: number): Observable<ApiResponse<unknown>> {
    return this.http.delete<ApiResponse<unknown>>(`${this.baseUrl}/${id}`);
  }
}
