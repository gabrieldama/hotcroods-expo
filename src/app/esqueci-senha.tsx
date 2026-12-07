import { Botao } from "@/components/Botao";
import { Campo } from "@/components/Campo";
import { estilosAuth as s } from "@/components/estilosAuth";
import { esqueceuSenha, mensagemDeErro } from "@/services/api";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, Text } from "react-native";
import { toast } from "sonner-native";

export default function EsqueciSenha() {
  const [email, setEmail] = useState("");
  const [novaSenha, setNovaSenha] = useState("");

  async function salvar() {
    if (!email || !novaSenha) {
      toast.warning("Preencha e-mail e nova senha.");
      return;
    }
    try {
      await esqueceuSenha(email, novaSenha);
      toast.success("Senha alterada.");
      router.back();
    } catch (erro) {
      toast.error(mensagemDeErro(erro, "E-mail não encontrado."));
    }
  }

  return (
    <ScrollView contentContainerStyle={s.tela}>
      <Image
        source={require("../../assets/images/logo-auth.png")}
        style={s.logo}
        resizeMode="contain"
      />
      <Text style={s.titulo}>Esqueceu{"\n"}Senha</Text>

      <Campo
        rotulo="Email"
        placeholder="Digite seu E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <Campo
        rotulo="Nova Senha"
        placeholder="Digite sua nova Senha"
        value={novaSenha}
        onChangeText={setNovaSenha}
        secureTextEntry
      />

      <Botao texto="Salvar" onPress={salvar} />

      <Text style={s.rodape}>
        Não tem conta?{" "}
        <Link href="/cadastro" style={s.link}>
          Crie uma aqui!
        </Link>
      </Text>
    </ScrollView>
  );
}