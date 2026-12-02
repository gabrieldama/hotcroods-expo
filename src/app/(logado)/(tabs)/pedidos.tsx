import { paleta } from "@/constants/paleta";
import { pegarUsuario } from "@/data/sessao";
import { formatarData, formatarPreco, listarPedidos, Pedido } from "@/services/api";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { toast } from "sonner-native";

export default function Pedidos() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const usuario = pegarUsuario();
      if (!usuario) return;
      setCarregando(true);
      listarPedidos()
        .then((lista) => setPedidos(lista.filter((p) => p.usuarioID === usuario.id).reverse()))
        .catch(() => {
          setPedidos([]);
          toast.error("Não foi possível carregar os pedidos.");
        })
        .finally(() => setCarregando(false));
    }, []),
  );

  if (!pegarUsuario()) {
    return (
      <View style={s.tela}>
        <Text>Faça login para ver seus pedidos.</Text>
      </View>
    );
  }

  return (
    <View style={s.tela}>
      <Text style={s.titulo}>Pedidos</Text>
      {carregando ? (
        <ActivityIndicator size="large" color={paleta.vermelho} />
      ) : (
        <FlatList
          data={pedidos}
          keyExtractor={(p) => String(p.id)}
          ListEmptyComponent={<Text>Você ainda não fez pedidos.</Text>}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={s.caixa}
              onPress={() =>
                router.push({ pathname: "/pedido/[id]", params: { id: String(item.id) } })
              }
            >
              <View style={s.linha}>
                <Text style={s.texto}>Pedido {String(item.id).padStart(3, "0")}</Text>
                {item.valorTotal !== null && (
                  <Text style={s.texto}>{formatarPreco(item.valorTotal)}</Text>
                )}
              </View>
              <Text style={s.data}>{formatarData(item.dataPedido)}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: paleta.fundo, padding: 20, paddingTop: 50 },
  titulo: { fontSize: 20, fontWeight: "bold", marginBottom: 24 },
  caixa: { backgroundColor: paleta.branco, borderRadius: 14, padding: 16, marginBottom: 16 },
  texto: { fontSize: 15, fontWeight: "bold" },
  linha: { flexDirection: "row", justifyContent: "space-between" },
  data: { fontSize: 12, color: paleta.textoPreco, marginTop: 4 },
});