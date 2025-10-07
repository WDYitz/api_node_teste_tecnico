# 🧪 API Node.js - Teste Técnico

## 📝 Descrição

API REST desenvolvida em Node.js com TypeScript para gerenciamento de usuários e tarefas. Esta aplicação utiliza arquitetura limpa com separação de responsabilidades, seguindo as melhores práticas de desenvolvimento backend.

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Fastify** - Framework web rápido e eficiente
- **Prisma** - ORM moderno para TypeScript e Node.js
- **PostgreSQL** - Banco de dados relacional
- **Docker** - Containerização do banco de dados
- **Zod** - Validação de esquemas TypeScript-first
- **tsx** - Executor TypeScript para desenvolvimento

## 🚀 Como Configurar o Projeto

### Pré-requisitos

Certifique-se de ter instalado em sua máquina:

- **Node.js** (versão 18 ou superior)
- **pnpm** (gerenciador de pacotes)
- **Docker Desktop** ou **WSL** 
- **Git**

### 1. Clone o Repositório

```bash
git clone <url-do-repositorio>
cd api_node_teste_tecnico
```

### 2. Instale as Dependências

```bash
pnpm install
```

### 3. Configure as Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```env
# Database Environment Variables
DATABASE_URL="postgresql://docker:docker@localhost:5432/api_node_teste_tecnico_db?schema=public"

# Application Http Environment Variables
BASE_URL="http://localhost"
PORT="3333"

# Node Environment Variables
NODE_ENV="development"
```

## 🐳 Como Executar o Docker

### 1. Subir o Banco de Dados PostgreSQL

Execute o comando abaixo para iniciar o container do PostgreSQL:

```bash
docker-compose up -d
```

Este comando irá:
- Baixar a imagem `bitnami/postgresql:latest`
- Criar um container chamado `api_node_teste_tecnico_database`
- Configurar o banco de dados com as credenciais definidas
- Expor a porta 5432 para conexão

### 2. Verificar se o Container está Rodando

```bash
docker ps
```

Você deve ver algo como:
```
CONTAINER ID   IMAGE                       COMMAND                  CREATED          STATUS          PORTS                    NAMES
xxxxxxxxx      bitnami/postgresql:latest   "/opt/bitnami/script…"   x minutes ago    Up x minutes    0.0.0.0:5432->5432/tcp   api_node_teste_tecnico_database
```

### 3. Parar o Container (quando necessário)

```bash
docker-compose down
```

## 🏃‍♂️ Como Executar o Projeto

### 1. Gerar o Cliente Prisma

```bash
pnpm db:generate
```

### 2. Executar as Migrações do Banco de Dados

```bash
pnpm db:migrate
```

### 3. Iniciar o Servidor de Desenvolvimento

```bash
pnpm dev
```

O servidor será iniciado em: `http://localhost:3333`


## 🗄️ Estrutura do Banco de Dados

### Tabela: `users`

| Campo | Tipo | Restrições | Padrão | Descrição |
|-------|------|------------|--------|-----------|
| `id` | `UUID` | `PRIMARY KEY` | `uuid()` | Identificador único do usuário |
| `name` | `VARCHAR` | `NOT NULL` | - | Nome do usuário |
| `email` | `VARCHAR` | `UNIQUE, NOT NULL` | - | Email único do usuário |
| `created_at` | `TIMESTAMP` | `NOT NULL` | `now()` | Data e hora de criação |

### Tabela: `tasks`

| Campo | Tipo | Restrições | Padrão | Descrição |
|-------|------|------------|--------|-----------|
| `id` | `UUID` | `PRIMARY KEY` | `uuid()` | Identificador único da tarefa |
| `title` | `VARCHAR` | `NOT NULL` | - | Título da tarefa |
| `description` | `TEXT` | `NOT NULL` | - | Descrição detalhada da tarefa |
| `status` | `StatusType` | `NOT NULL` | `'PENDING'` | Status da tarefa (PENDING/DONE) |
| `created_at` | `TIMESTAMP` | `NOT NULL` | `now()` | Data e hora de criação |
| `user_id` | `UUID` | `FOREIGN KEY, NOT NULL` | - | Referência ao usuário proprietário |


### Relacionamentos

```
users (1) ←→ (N) tasks
```

- **Um usuário** pode ter **muitas tarefas**
- **Uma tarefa** pertence a **um usuário**
- **Cascata de deleção**: Ao deletar um usuário, todas suas tarefas são removidas

## 📁 Estrutura do Projeto

```
api_node_teste_tecnico/
├── prisma/
│   └── schema.prisma              # Esquema do banco de dados
├── src/
│   ├── app/
│   │   ├── controllers/           # Controladores da API
│   │   │   ├── create-task-controller.ts
│   │   │   ├── create-user-controller.ts
│   │   │   ├── delete-task-by-id-controller.ts
│   │   │   ├── delete-user-by-id-controller.ts
│   │   │   ├── get-task-by-id-controller.ts
│   │   │   ├── get-tasks-controller.ts
│   │   │   ├── get-user-by-id-controller.ts
│   │   │   ├── get-users-controller.ts
│   │   │   ├── update-task-by-id-controller.ts
│   │   │   └── update-user-by-id-controller.ts
│   │   ├── http/
│   │   │   ├── server.ts          # Servidor HTTP principal
│   │   │   └── routes/            # Definição das rotas
│   │   │       ├── task-routes.ts
│   │   │       └── user-routes.ts
│   │   └── use-cases/             # Casos de uso da aplicação
│   │       ├── create-task-use-case.ts        # Criar nova tarefa
│   │       ├── create-user-use-case.ts        # Criar novo usuário
│   │       ├── delete-task-by-id-use-case.ts  # Deletar tarefa por ID
│   │       ├── delete-user-by-id-use-case.ts  # Deletar usuário por ID
│   │       ├── get-task-by-id-use-case.ts     # Buscar tarefa por ID
│   │       ├── get-tasks-use-case.ts          # Listar todas as tarefas
│   │       ├── get-user-by-id-use-case.ts     # Buscar usuário por ID
│   │       ├── get-users-use-case.ts          # Listar todos os usuários
│   │       ├── update-task-by-id-use-case.ts  # Atualizar tarefa por ID
│   │       ├── update-user-by-id-use-case.ts  # Atualizar usuário por ID
│   │       └── errors/            # Tratamento de erros
│   │           ├── tasks-errors.ts            # Erros relacionados a tarefas
│   │           └── users-errors.ts            # Erros relacionados a usuários
│   └── infra/
│       ├── database/
│       │   └── db.ts              # Configuração do Prisma
│       └── validations/
│           ├── env.ts             # Validação de variáveis de ambiente
│           ├── task-schema.ts     # Esquemas de validação para tarefas
│           └── user-schema.ts     # Esquemas de validação para usuários
├── docker-compose.yml             # Configuração do Docker
├── package.json
├── tsconfig.json
└── .env                          # Variáveis de ambiente
```

### 4. Acessar a Documentação da API

Com o servidor rodando, acesse:
- **Documentação Scalar**: `http://localhost:3333/docs`

## 📡 Endpoints da API

### 👥 Usuários

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/users` | Listar todos os usuários |
| `GET` | `/users/:id` | Buscar usuário por ID |
| `POST` | `/users` | Criar novo usuário |
| `PUT` | `/users/:id` | Atualizar usuário |
| `DELETE` | `/users/:id` | Deletar usuário |

### 📋 Tarefas

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/tasks` | Listar todas as tarefas |
| `GET` | `/tasks/:id` | Buscar tarefa por ID |
| `POST` | `/tasks` | Criar nova tarefa |
| `PUT` | `/tasks/:id` | Atualizar tarefa |
| `DELETE` | `/tasks/:id` | Deletar tarefa |

## 🧪 Testando a API

### Exemplo: Criar um Usuário

```bash
# cURL 
curl -X POST http://localhost:3333/users \
  -H "Content-Type: application/json" \
  -d '{"name":"João Silva","email":"joao@example.com"}'
```

### Exemplo: Listar Usuários

```bash
# cURL 
curl http://localhost:3333/users
```

### Exemplo: Criar uma Tarefa

```bash
# PowerShell (substitua USER_EMAIL pelo EMAIL de um usuário existente)
Invoke-WebRequest -Uri http://localhost:3333/tasks -Method POST -ContentType "application/json" -Body '{"title":"Minha Tarefa","description":"Descrição da tarefa","email":"USER_EMAIL"}'
```

## 📊 Scripts Disponíveis

| Script | Comando | Descrição |
|--------|---------|-----------|
| Desenvolvimento | `pnpm dev` | Inicia o servidor em modo desenvolvimento |
| Build | `pnpm build` | Compila o projeto TypeScript |
| Start | `pnpm start` | Inicia o servidor em produção |
| DB Migration | `pnpm db:migrate` | Executa migrações do banco |
| Generate | `pnpm db:generate` | Gera o cliente Prisma |
| Prisma Studio | `pnpm db:studio` | Abre interface visual do banco |

## 🗃️ Prisma Studio

Para visualizar e gerenciar os dados do banco através de uma interface gráfica:

```bash
pnpm db:studio
```

Acesse: `http://localhost:5555`

## 🔧 Use Cases (Casos de Uso)

A aplicação é organizada em **use cases** que encapsulam a lógica de negócio específica de cada operação:

### 👥 Use Cases de Usuários

| Use Case | Arquivo | Responsabilidade |
|----------|---------|------------------|
| **Criar Usuário** | `create-user-use-case.ts` | Valida e cria um novo usuário no sistema |
| **Listar Usuários** | `get-users-use-case.ts` | Busca e retorna todos os usuários cadastrados |
| **Buscar Usuário** | `get-user-by-id-use-case.ts` | Encontra um usuário específico pelo ID |
| **Atualizar Usuário** | `update-user-by-id-use-case.ts` | Atualiza dados de um usuário existente |
| **Deletar Usuário** | `delete-user-by-id-use-case.ts` | Remove um usuário e suas tarefas (cascade) |

### 📋 Use Cases de Tarefas

| Use Case | Arquivo | Responsabilidade |
|----------|---------|------------------|
| **Criar Tarefa** | `create-task-use-case.ts` | Valida e cria uma nova tarefa para um usuário |
| **Listar Tarefas** | `get-tasks-use-case.ts` | Busca e retorna todas as tarefas do sistema |
| **Buscar Tarefa** | `get-task-by-id-use-case.ts` | Encontra uma tarefa específica pelo ID |
| **Atualizar Tarefa** | `update-task-by-id-use-case.ts` | Atualiza dados de uma tarefa existente |
| **Deletar Tarefa** | `delete-task-by-id-use-case.ts` | Remove uma tarefa específica |


## 🏗️ Arquitetura

Este projeto segue os princípios da **Arquitetura Limpa**:

- **Controllers**: Responsáveis por receber requisições HTTP e retornar respostas
- **Use Cases**: Contém a lógica de negócio da aplicação
- **Database**: Camada de acesso aos dados usando Prisma ORM
- **Validations**: Validação de dados de entrada usando Zod

## 📝 Notas Importantes

1. **Certifique-se de que o Docker está rodando** antes de executar o projeto
2. **Execute as migrações** sempre que houver mudanças no schema do Prisma
3. **As variáveis de ambiente** devem ser configuradas corretamente no arquivo `.env`
4. **A documentação da API** está disponível em `/docs` quando em modo desenvolvimento
---

**Desenvolvido Por Yitzhak Rodriguez**