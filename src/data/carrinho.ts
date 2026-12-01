import { Produto } from "@/services/api";

const carrinho: Record<number, { produto: Produto; quantidade: number }> = {};

export function quantidade(id: number) {
  return carrinho[id]?.quantidade ?? 0;
}

export function aumentar(produto: Produto) {
  if (quantidade(produto.id) >= produto.quantidade) return;
  carrinho[produto.id] = { produto, quantidade: quantidade(produto.id) + 1 };
}

export function diminuir(produto: Produto) {
  if (quantidade(produto.id) <= 1) {
    delete carrinho[produto.id];
  } else {
    carrinho[produto.id] = { produto, quantidade: quantidade(produto.id) - 1 };
  }
}

export function itensDoCarrinho() {
  return Object.values(carrinho);
}

export function totalDoCarrinho() {
  let total = 0;
  for (const item of itensDoCarrinho()) {
    total += item.produto.valor * item.quantidade;
  }
  return total;
}

export function limparCarrinho() {
  for (const id in carrinho) delete carrinho[id];
}