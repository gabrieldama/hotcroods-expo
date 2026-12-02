import { Cabecalho } from "@/components/Cabecalho";
import { paleta } from "@/constants/paleta";
import { buscarPedido, formatarData, formatarPreco, listarProdutos, Pedido, Produto } from "@/services/api";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { toast } from "sonner-native";

export default function MeuPedido() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    Promise.all([buscarPedido(id), listarProdutos("Todos")])
      .then(([p, lista]) => {
        setPedido(p);
        setProdutos(lista);
      })
      .catch(() => {
        setPedido(null);
        toast.error("Não foi possível carregar o pedido.");
      })
      .finally(() => setCarregando(false));
  }, [id]);

  function precoDe(nome: string) {
    return produtos.find((p) => p.nome === nome)?.valor ?? 0;
  }

  if (carregando) {
    return (
      <View style={s.tela}>
        <ActivityIndicator size="large" color={paleta.vermelho} />
      </View>
    );
  }

  if (!pedido) {
    return (
      <View style={s.tela}>
        <Cabecalho titulo="Meu pedido" />
        <Text>Pedido não encontrado.</Text>
      </View>
    );
  }

  let total = pedido.valorTotal ?? 0;
  if (pedido.valorTotal === null) {
    for (const item of pedido.produtos) total += precoDe(item.nome) * item.quantidade;
  }

  return (
    <View style={s.tela}>
      <Cabecalho titulo="Meu pedido" />
      <Text style={s.data}>Feito em {formatarData(pedido.dataPedido)}</Text>

      <View style={s.lista}>
        {pedido.produtos.map((item, i) => (
          <View key={i} style={s.item}>
            <Text style={s.nome}>
              {item.quantidade}x {item.nome}
            </Text>
            <Text style={s.preco}>{formatarPreco(precoDe(item.nome) * item.quantidade)}</Text>
          </View>
        ))}
      </View>

      <View style={s.totalCaixa}>
        <Text style={s.totalRotulo}>Total</Text>
        <Text style={s.totalValor}>{formatarPreco(total)}</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: paleta.fundo, padding: 20, paddingTop: 50 },
  lista: { backgroundColor: paleta.branco, borderRadius: 14, padding: 20, gap: 16 },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: paleta.vermelho,
    borderRadius: 11,
    padding: 16,
  },
  nome: { fontSize: 16, fontWeight: "600", color: paleta.branco },
  preco: { color: paleta.branco },
  totalCaixa: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: paleta.branco,
    borderRadius: 14,
    padding: 20,
    marginTop: "auto",
    marginBottom: 20,
  },
  data: { fontSize: 14, color: paleta.textoPreco, marginTop: -12, marginBottom: 16 },
  totalRotulo: { fontSize: 15, color: paleta.textoPreco },
  totalValor: { fontSize: 24, color: paleta.textoPreco },
});