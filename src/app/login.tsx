import { Botao } from "@/components/Botao";
import { Campo } from "@/components/Campo";
import { estilosAuth as s } from "@/components/estilosAuth";
import { salvarUsuario } from "@/data/sessao";
import { login, mensagemDeErro } from "@/services/api";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, Text } from "react-native";
import { toast } from "sonner-native";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function entrar() {
    if (!email || !senha) {
      toast.warning("Preencha e-mail e senha.");
      return;
    }
    try {
      const usuario = await login(email, senha);
      salvarUsuario(usuario);
      router.replace("/inicio");
    } catch (e) {
      toast.error(mensagemDeErro(e, "E-mail ou senha inválidos."));
    }
  }

  return (
    <ScrollView contentContainerStyle={s.tela}>
      <Image
        source={require("../../assets/images/logo-auth.png")}
        style={s.logo}
        resizeMode="contain"
      />
      <Text style={s.titulo}>Bem-vindo{"\n"}de volta!</Text>

      <Campo
        rotulo="E-mail"
        placeholder="Digite seu E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <Campo
        rotulo="Senha"
        placeholder="Digite sua Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <Link href="/esqueci-senha" style={s.esqueci}>
        Esqueci minha senha
      </Link>

      <Botao texto="Entrar" onPress={entrar} />

      <Text style={s.rodape}>
        Não tem conta?{" "}
        <Link href="/cadastro" style={s.link}>
          Crie uma aqui!
        </Link>
      </Text>
    </ScrollView>
  );
}