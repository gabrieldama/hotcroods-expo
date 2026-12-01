import { pegarUsuario } from "@/data/sessao";
import { Redirect, Stack } from "expo-router";

export default function LayoutLogado() {
  if (!pegarUsuario()) {
    return <Redirect href="/login" />;
  }
  return <Stack screenOptions={{ headerShown: false }} />;
}
