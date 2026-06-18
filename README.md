# Sistema de Cadastro e Login

Projeto desenvolvido para a disciplina de Desenvolvimento de Software para Web.

A aplicação consiste em um sistema de cadastro e autenticação de usuários, utilizando React no frontend e Node.js com Express no backend. Os dados dos usuários são armazenados em um banco de dados SQLite.

## Tecnologias utilizadas

Frontend:
- React
- Vite
- React Hook Form
- Axios
- React Router DOM
- CSS

Backend:
- Node.js
- Express
- SQLite
- CORS
- BcryptJS

## Funcionalidades

- Cadastro de usuários
- Login de usuários
- Validação de campos obrigatórios
- Validação de e-mail
- Validação de senha
- Confirmação de senha
- Criptografia da senha antes de salvar no banco
- Tratamento de erros com mensagens descritivas
- Requisições HTTP com Axios
- Persistência dos dados com SQLite

## Estrutura do projeto

sistema-cadastro-login/
- Backend/
  - database.js
  - server.js
  - package.json
  - package-lock.json
- Frontend/
  - src/
    - pages/
      - Home.jsx
      - Cadastro.jsx
      - Login.jsx
    - App.jsx
    - App.css
    - index.css
  - package.json
  - package-lock.json
- README.md

## Como executar o projeto

### Executar o Backend

Abra um terminal e acesse a pasta do backend:

cd Backend
npm install
npm run dev

O servidor será executado em:

http://localhost:3000

### Executar o Frontend

Abra outro terminal e acesse a pasta do frontend:

cd Frontend
npm install
npm run dev

O frontend será executado em:

http://localhost:5173

## Rotas do Backend

### GET /

Rota inicial da API.

### GET /usuarios

Lista os usuários cadastrados, sem exibir a senha.

### POST /cadastro

Realiza o cadastro de um novo usuário.

Campos esperados:

{
  "nome": "Nome do usuário",
  "email": "email@exemplo.com",
  "senha": "12345678",
  "confirmarSenha": "12345678"
}

### POST /login

Realiza a autenticação do usuário.

Campos esperados:

{
  "email": "email@exemplo.com",
  "senha": "12345678"
}

## Segurança

As senhas não são salvas em texto puro. Antes de serem armazenadas no banco SQLite, elas são criptografadas com BcryptJS.

## Tema visual

O frontend recebeu um layout temático inspirado na Copa do Mundo de 2026, com cores vibrantes, visual esportivo e interface responsiva.

## Observação

O projeto foi organizado em dois diretórios principais: Backend e Frontend.
