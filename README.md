📘 README — FRONTEND (React)
# Agenda Frontend

Interface web do sistema de agendamento médico.

Aplicação desenvolvida em React consumindo uma API protegida com autenticação JWT.

## 🚀 Funcionalidades

- Login com autenticação JWT
- Dashboard com visão geral de atendimentos
- Listagem de consultas do usuário
- Criação de nova consulta
- Edição e exclusão
- Logout automático ao expirar token
- Loading global e feedback visual
- Rotas protegidas

## 🧠 Arquitetura

O frontend foi estruturado em camadas:

- pages → telas da aplicação
- components → layout, sidebar, loader, etc
- services → integração com API
- context → controle global de UI (loading + mensagens)

Toda comunicação com o backend passa pelo Axios com interceptors globais.

## 🛠 Tecnologias

- React
- React Router
- Axios
- TailwindCSS
- JWT

## ▶️ Como rodar o projeto

```bash
npm install
npm run dev

A aplicação espera que a API esteja rodando em:

http://localhost:5000
🎯 Objetivo do projeto

Este projeto foi desenvolvido para praticar construção de aplicações completas com integração real entre frontend e backend, simulando um sistema corporativo.
