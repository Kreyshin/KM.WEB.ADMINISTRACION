// Respuesta genérica del API
export interface ApiResponse<T> {
  data: T;
  statusType: string;
  statusMessage: string;
}

// Respuesta del API — coincide con TipoAlmacenConsultarRE del servidor
export interface TipoAlmacenRs {
  id: number;
  nombre: string;
  descripcion: string;
  activo: boolean;
  estado: string;
}

// Filtros de consulta (GET query params)
export interface TipoAlmacenConsultarRQ {
  nombre?: string;
  activo?: boolean;
}

// Body para crear (POST)
export interface TipoAlmacenCrearRQ {
  c_Nombre: string;
  c_Descripcion?: string;
  b_Activo: boolean;
  c_Usuario_Creacion: string;
}

// Body para actualizar (PUT)
export interface TipoAlmacenActualizarRQ {
  c_Nombre: string;
  c_Descripcion?: string;
  b_Activo: boolean;
  c_Usuario_Modifiacion: string;
}
