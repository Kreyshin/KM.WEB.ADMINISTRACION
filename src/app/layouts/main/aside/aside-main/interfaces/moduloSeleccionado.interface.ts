export interface ModuloSeleccionado {
  id: number;
}


export interface ModuloConOpciones extends ModuloSeleccionado {
  opciones: { nombre: string }[];
}
