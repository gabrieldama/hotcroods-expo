const BASE = "https://hotcroods.onrender.com";

export type Produto = {
  id: number;
  nome: string;
  valor: number;
  quantidade: number;
  categoriaProduto: string;
  url: string;
  disponivel: boolean;
};

export type Usuario = {
  id: number;
  nome: string;
  email: string;
  pedidos: { id: number; produtos: Produto[] }[];
};

export type ItemPedido = { nome: string; quantidade: number };

export type Pedido = {
  id: number;
  produtos: ItemPedido[];
  usuarioID: number;
  dataPedido: string;
  valorTotal: number | null;
};

async function pegar(caminho: string) {
  const resposta = await fetch(BASE + caminho);
  if (!resposta.ok) throw new Error("Erro " + resposta.status);
  return resposta.json();
}

async function enviar(metodo: "POST" | "PUT", caminho: string, dados: object) {
  const resposta = await fetch(BASE + caminho, {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  const texto = await resposta.text();
  let json = null;
  try {
    json = texto ? JSON.parse(texto) : null;
  } catch (e) {
    json = null;
  }
  if (!resposta.ok) {
    if (json?.erro) throw new Error(json.erro);
    if (json && typeof json === "object") throw new Error(Object.values(json).join("\n"));
    throw new Error("Erro " + resposta.status);
  }
  return json;
}

export function mensagemDeErro(erro: unknown, padrao: string) {
  const mensagem = (erro as Error)?.message ?? "";
  if (!mensagem || mensagem.startsWith("Erro ")) return padrao;
  if (mensagem.includes("fetch") || mensagem.includes("Network")) {
    return "Não foi possível conectar ao servidor.";
  }
  return mensagem;
}

export function listarProdutos(categoria: string): Promise<Produto[]> {
  if (categoria === "Todos") return pegar("/produto");
  return pegar("/produto/" + categoria.toLowerCase());
}

export function login(email: string, senha: string): Promise<Usuario> {
  return enviar("POST", "/usuario/login", { email, senha });
}

export function cadastrar(nome: string, cpf: string, email: string, senha: string) {
  return enviar("POST", "/usuario", { nome, cpf, email, senha });
}

export function esqueceuSenha(email: string, novaSenha: string) {
  return enviar("PUT", "/usuario/esqueceu-senha", { email, novaSenha });
}

export function buscarUsuario(id: number): Promise<Usuario> {
  return pegar("/usuario/" + id);
}

export function atualizarUsuario(id: number, nome: string, cpf: string, email: string, senha: string) {
  return enviar("PUT", "/usuario/" + id, { nome, cpf, email, senha });
}

export function criarPedido(usuarioId: number, produtos: { nome: string; quantidade: number }[]) {
  return enviar("POST", "/pedido", { usuarioId, produtos });
}

export function listarPedidos(): Promise<Pedido[]> {
  return pegar("/pedido");
}

export function buscarPedido(id: string): Promise<Pedido> {
  return pegar("/pedido/" + id);
}

export function formatarPreco(valor: number) {
  return "R$ " + Number(valor).toFixed(2);
}

export function formatarData(data: string) {
  if (!data) return "";
  const [dia, hora] = data.split("T");
  const [ano, mes, d] = dia.split("-");
  return `${d}/${mes}/${ano} às ${hora.slice(0, 5)}`;
}