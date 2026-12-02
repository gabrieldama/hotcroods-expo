# Cantina CRUD's

App da cantina feito com Expo (React Native), Expo Router e TypeScript.

Site: https://hotcroods-expo.vercel.app

## Funcionalidades

- Cadastro, login e troca de senha
- Lista de produtos com busca e filtro por categoria (Salgados, Bebidas e Doces)
- Carrinho com controle de estoque
- Finalização do pedido
- Lista de pedidos com data e valor total
- Perfil do usuário

## API

O app usa a API do grupo: https://hotcroods.onrender.com

Rotas disponíveis em https://hotcroods.onrender.com/swagger-ui/index.html

## Como rodar

```bash
npm install
npx expo start
```

Abra no celular com o **Expo Go** (QR Code) ou aperte `w` para abrir no navegador.

## Estrutura

```
src/
  app/          telas (Expo Router)
  components/   componentes reutilizáveis
  constants/    cores
  data/         carrinho e usuário logado
  services/     chamadas à API
```
