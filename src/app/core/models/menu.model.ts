// shared/models/menu.model.ts

export interface Modulo {
  id: number;
  idModulo: number;
  nombre: string;
  rutaIcono: string;
}

export interface Seccion {
  idModulo: number;
  idSeccion: number;
  nombre: string;
}

export interface Opcion {
  id: number;
  idModulo: number;
  idSeccion: number;
  idOpcion: number;
  nombre: string;
  rutaIcono: string | null;
  url: string | null;
}

export interface MenuData {
  modulos: Modulo[];
  secciones: Seccion[];
  opciones: Opcion[];
}

export interface MenuResponse {
  data: MenuData;
  statusType: string;
  statusMessage: string;
}

export interface SeccionConOpciones {
  seccion: Seccion;
  opciones: Opcion[];
}

export interface MenuTree {
  modulo: Modulo;
  secciones: SeccionConOpciones[];
}
