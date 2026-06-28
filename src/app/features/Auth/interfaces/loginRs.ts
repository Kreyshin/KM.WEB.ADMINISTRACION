export interface LoginRs {
  usuario: Usuario;
  token: string;
  refreshToken: string;
}

export interface Usuario {
  idUsuario : number;
  idRol : number;
  usuario : string;
  nombre : string;
}
