import { Usuario } from "@/services/api";

let usuarioLogado: Usuario | null = null;

export function salvarUsuario(usuario: Usuario | null) {
  usuarioLogado = usuario;
}

export function pegarUsuario() {
  return usuarioLogado;
}