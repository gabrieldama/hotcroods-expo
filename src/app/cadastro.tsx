import { Botao } from "@/components/Botao";
import { Campo } from "@/components/Campo";
import { estilosAuth as s } from "@/components/estilosAuth";
import { cadastrar, mensagemDeErro } from "@/services/api";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, Text } from "react-native";
import { toast } from "sonner-native";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");

  async function criarConta() {
    if (!nome || !email || !cpf || !senha) {
      toast.warning("Preencha todos os campos.");
      return;
    }
    try {
      await cadastrar(nome, cpf, email, senha);
      toast.success("Conta criada. Agora faça login.");
      router.replace("/login");
    } catch (erro) {
      toast.error(mensagemDeErro(erro, "Não foi possível criar a conta. CPF ou e-mail já usados?"));
    }
  }

  return (
    <ScrollView contentContainerStyle={s.tela}>
      <Image
        source={require("../../assets/images/logo-auth.png")}
        style={s.logo}
        resizeMode="contain"
      />
      <Text style={s.titulo}>Crie sua conta</Text>

      <Campo placeholder="Digite seu Nome" value={nome} onChangeText={setNome} />
      <Campo
        placeholder="Digite seu E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <Campo
        placeholder="Digite seu CPF"
        value={cpf}
        onChangeText={setCpf}
        keyboardType="numeric"
      />
      <Campo
        placeholder="Digite sua Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <Botao texto="Criar" onPress={criarConta} />

      <Text style={s.rodape}>
        Já tem conta?{" "}
        <Link href="/login" style={s.link}>
          Clique aqui!
        </Link>
      </Text>
    </ScrollView>
  );
}