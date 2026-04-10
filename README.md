# 📦 API de Contatos - Node.js + MongoDB

## 📌 Descrição

API REST para gerenciamento de contatos, desenvolvida em Node.js utilizando MongoDB como banco de dados.

---

## 🚀 Tecnologias Utilizadas

* Node.js
* Express
* MongoDB
* Mongoose
* Jest (testes unitários)
* Swagger (documentação da API)
* Dotenv (variáveis de ambiente)

---

## ⚙️ Pré-requisitos

* Node.js (v18 ou superior)
* MongoDB (local)

---

## 🔧 Instalação

```bash
npm install
```

---

## 🔐 Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
MONGO_URL=mongodb://localhost:27017/
PORT=3000
```

---

## ▶️ Execução

```bash
npm run dev
```

---

## 🧪 Testes

```bash
npm test
```

---

## 📚 Documentação (Swagger)

Após iniciar o servidor, acesse:

```
http://localhost:3000/docs
```

A interface permite testar todos os endpoints diretamente pelo navegador.

---

## 📌 Endpoints

### 🔹 Criar contato

```
POST /contatos
```

### 🔹 Listar contatos ativos

```
GET /contatos
```

### 🔹 Buscar contato por ID

```
GET /contatos/{id}
```

### 🔹 Atualizar contato

```
PUT /contatos/{id}
```

### 🔹 Desativar contato

```
PATCH /contatos/{id}/desativar
```

### 🔹 Ativar contato

```
PATCH /contatos/{id}/ativar
```

### 🔹 Excluir contato

```
DELETE /contatos/{id}
```

---

## 📏 Regras de Negócio

* O contato deve ser maior de idade (18+)
* A idade é calculada em tempo de execução
* A data de nascimento não pode ser futura
* A idade não pode ser negativa
* Apenas contatos ativos são listados
* Apenas contatos ativos podem ser visualizados

---