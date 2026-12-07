import { Botao } from "@/components/Botao";
import { paleta } from "@/constants/paleta";
import { router } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

export default function BoasVindas() {
  return (
    <View style={s.tela}>
      <View style={s.centro}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={s.logo}
          resizeMode="contain"
        />
      </View>

      <Text style={s.titulo}>Seja bem-vindo</Text>
      <Text style={s.texto}>
        Bem-vindo à Cantina Crud's! Aqui, a tradição das clássicas lanchonetes
        dos anos 50 ganha vida em forma de sabor.
      </Text>

      <Botao texto="Entrar" onPress={() => router.push("/login")} />
    </View>
  );
}

const s = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: paleta.fundo,
    padding: 20,
    paddingBottom: 40,
  },
  centro: { flex: 1, justifyContent: "center" },
  logo: {
    width: "100%",
    maxWidth: 340,
    maxHeight: "100%",
    aspectRatio: 1,
    alignSelf: "center",
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: paleta.escuro,
    marginBottom: 8,
  },
  texto: {
    fontSize: 13,
    lineHeight: 18,
    color: paleta.cinza,
    marginBottom: 24,
  },
});
