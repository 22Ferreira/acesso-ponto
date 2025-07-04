
# 🕒 Sistema de Ponto Eletrônico com Node.js e JWT

Este projeto é um sistema web de controle de ponto para funcionários, com autenticação via JWT, níveis de acesso (usuário comum e administrador) e operações como registro de batidas, histórico, relatórios e controle de horas.
---

## ✅ Funcionalidades

### Funcionário:
- Login com autenticação JWT
- Registrar entrada e saída alternada
- Visualizar última batida
- Consultar histórico por mês

### Administrador:
- Listar todas as batidas de ponto
- Consultar batidas de um funcionário específico
- Buscar batidas por data e hora
- Criar, atualizar ou deletar batidas manualmente
- Calcular horas trabalhadas por todos
- Calcular horas dos usuários ativos em um mês

---

## 🛠 Tecnologias Utilizadas

- **Node.js**
- **Express**
- **JWT (jsonwebtoken)**
- **bcrypt**
- Dados armazenados temporariamente em memória (arrays)

---



## 🚀 Como Executar

1. Clone o repositório:
```bash
git https://gitlab.com/jose.22.vilhena/acesso-web-ponto.git
cd sistema-ponto
```

2. Instale as dependências:
```bash
npm install
```

3. Configure seu `.env`:
```
PORT=8000
JWT_SECRET=sua_chave_secreta
```
## 🔐 simular base de dados erando Senhas Criptografadas
```js


# 🔐 Simulando Usuários com Senhas Criptografadas

1. Para simular usuários com senhas seguras, adicione a lista de usuários no arquivo `database/index.js`.  
Dentro do campo `password` de cada usuário, você deve inserir uma senha criptografada. Para isso, utilize um outro arquivo chamado `gerarhas.js`, que servirá para gerar os hashes simulando um banco de dados Criptografadas .

2. Para gerar senhas criptografadas, criei um arquivo chamado `gerarhas.js` com o seguinte código:

```js
const bcrypt = require('bcrypt');
const senha = '123456'; // Insira aqui a senha que deseja criptografar

bcrypt.hash(senha, 10).then(hash => {
  console.log('Hash gerado:', hash);
});
```

3. Execute o arquivo no terminal para gerar o hash da senha:

```bash
node gerarhas.js
```

4. Copie o hash gerado que aparecerá no console.

5. Cole o hash no campo `password` do usuário no arquivo `database/index.js`.  
Exemplo de uso:

```js
const users = [
 const users = [
  {
    id: 1,
    username: 'JoseCosta',
    password: '$2b$10$abc123abc123abc123abc.ABCabcABCabcABCabcABCabcABCabcABC', // admin
    email: 'jose@email.com',
    role: 'admin',
  },
  {
    id: 2,
    username: 'MariaSilva',
    password: '$2b$10$def456def456def456def.DEFdefDEFdefDEFdefDEFdefDEFdefDEF', // user
    email: 'maria@email.com',
    role: 'user',
  },
  {
    id: 3,
    username: 'CarlosSouza',
    password: '$2b$10$ghi789ghi789ghi789ghi.GHIghiGHIghiGHIghiGHIghiGHIghiGHI', // user
    email: 'carlos@email.com',
    role: 'user',
  },
];
];
```
Você pode criar quantos usuários quiser para teste.
```
 
```
4. Rode o projeto:
```bash
npm run dev  
```

---
---

## 🔐 Autenticação

Envie o token JWT no cabeçalho das rotas protegidas:

```
Authorization: Bearer SEU_TOKEN_AQUI
```
---

## 🔁 Rotas da API

### 🔒 Login
```http
POST api/auth/login
{
  "username": "JoseFerreira",
  "password": "123456"
}
```

---

### 👤 Funcionário

| Método | Rota           |             Descrição                 |
|--------|----------------|---------------------------------------|
| GET    | api/point/ultimo  | Última batida do usuário logado       |
| POST   | api/point/batida  | batida (entrada/saída)(JWT necessário)|
| GET    | api/point/historico | Histórico do mês (JWT necessário)   |

---

### 🛡️ Admin (`/admin`)

| Método | Rota                             | Descrição                                    |
|--------|----------------------------------|----------------------------------------------|
| GET    | api/admin/                          | Lista todos os pontos                        |
| GET    | api/admin/funcionario/:userId       | Lista batidas de um funcionário específico   |
| GET    | api/admin/buscar?data=YYYY-MM-DDTHH:mm:ss | Busca ponto por data e hora         |
| POST   | api/admin/                          | Criar nova batida manual                     |
| PUT    | api/admin/:id                       | Atualizar batida de ponto                    |
| DELETE | api/admin/:id                       | Deletar batida                               |
| GET    | api/admin/horas-trabalhadas         | Calcular horas por funcionário               |
| GET    | api/admin/horas-mes-ativos?ano=2025&mes=6 | Horas de ativos no mês (0 = jan)       |

---

## 👨‍💻 Autor

**José Ferreira**  
Desenvolvido para fins de prática de APIs REST com autenticação.  
Esta versão (v 0.1) não utiliza banco de dados, mas pretendo desenvolver uma próxima com mais robustez.

---

