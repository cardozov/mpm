# MPM - Medical Personal Manager

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45"></a>

Monorepo para gerenciamento de informações médicas pessoais, construído com Nx, React, Express e PostgreSQL.

## Pré-requisitos

- Node.js (versão 18 ou superior)
- pnpm (gerenciador de pacotes)
- Docker e Docker Compose (para banco de dados de desenvolvimento)

### Instalando o pnpm

```sh
npm install -g pnpm
# ou usando corepack (recomendado)
corepack enable
corepack prepare pnpm@latest --activate
```

## Estrutura do Projeto

```
mpm/
├── apps/
│   ├── frontend/          # Aplicação React com Vite e TypeScript
│   └── backend/           # API Express com Node.js e TypeScript
├── libs/
│   └── shared-types/      # Tipos compartilhados entre frontend e backend
└── docker-compose.yml     # Configuração do PostgreSQL para desenvolvimento
```

## Configuração Inicial

### 1. Instalar dependências

```sh
pnpm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo de exemplo e configure as variáveis:

```sh
cp env.example .env
```

Edite o arquivo `.env` conforme necessário. As configurações padrão são:

```env
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=mpm_user
POSTGRES_PASSWORD=mpm_password
POSTGRES_DB=mpm_db
DATABASE_URL=postgresql://mpm_user:mpm_password@localhost:5432/mpm_db
HOST=localhost
PORT=3000
NODE_ENV=development
```

**Importante**: Certifique-se de que a variável `DATABASE_URL` está configurada corretamente, pois o Prisma a utiliza para conexão.

### 3. Iniciar o banco de dados PostgreSQL

```sh
docker-compose up -d
```

Isso iniciará um container PostgreSQL com um volume persistente. O banco de dados estará disponível em `localhost:5432`.

Para parar o banco de dados:

```sh
docker-compose down
```

Para remover o volume (apaga todos os dados):

```sh
docker-compose down -v
```

## Comandos Disponíveis

### Desenvolvimento

```sh
# Rodar frontend em modo desenvolvimento
pnpm run dev:frontend
# ou
pnpm exec nx serve frontend

# Rodar backend em modo desenvolvimento
pnpm run dev:backend
# ou
pnpm exec nx serve backend
```

### Build

```sh
# Build do frontend
pnpm run build:frontend
# ou
pnpm exec nx build frontend

# Build do backend
pnpm run build:backend
# ou
pnpm exec nx build backend
```

### Testes e Linting

```sh
# Testes do frontend
pnpm run test:frontend
# ou
pnpm exec nx test frontend

# Linting
pnpm run lint:frontend
pnpm run lint:backend
```

### Banco de Dados

```sh
# Iniciar banco de dados
pnpm run db:up

# Parar banco de dados
pnpm run db:down

# Ver logs do banco de dados
pnpm run db:logs

# Resetar banco de dados (remove volume)
pnpm run db:reset
```

## Banco de Dados

### Desenvolvimento

O projeto usa PostgreSQL em um container Docker para desenvolvimento. O volume é persistente e os dados são mantidos entre reinicializações do container.

**Nota**: Em produção, você deve usar um banco de dados gerenciado mais estável. O Docker é apenas para desenvolvimento local.

### Prisma ORM

O projeto utiliza [Prisma ORM](https://www.prisma.io/) para gerenciar o banco de dados. O schema está definido em `prisma/schema.prisma`.

#### Comandos do Prisma

```sh
# Gerar o Prisma Client (execute após instalar dependências ou alterar o schema)
pnpm run prisma:generate

# Criar uma nova migração
pnpm run prisma:migrate

# Aplicar migrações em produção
pnpm run prisma:migrate:deploy

# Abrir Prisma Studio (interface visual para o banco de dados)
pnpm run prisma:studio

# Validar o schema
pnpm run prisma:validate

# Formatar o schema
pnpm run prisma:format
```

#### Primeira Configuração

1. Inicie o banco de dados: `pnpm run db:up`
2. Gere o Prisma Client: `pnpm run prisma:generate`
3. Crie sua primeira migração: `pnpm run prisma:migrate`

#### Estrutura do Schema

O schema do Prisma está em `prisma/schema.prisma`. Adicione seus modelos conforme necessário:

```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## API

### Endpoints Disponíveis

- `GET /health` - Health check da API e status da conexão com o banco de dados
- `GET /api/health` - Health check básico

### Exemplo de Resposta do Health Check

```json
{
  "status": "ok",
  "database": "connected"
}
```

## Visualizar o Grafo de Dependências

Para visualizar o grafo de dependências do workspace:

```sh
pnpm exec nx graph
# ou
pnpm dlx nx graph
```

## Tecnologias

- **Frontend**: React 19, Vite, TypeScript
- **Backend**: Node.js, Express, TypeScript
- **Banco de Dados**: PostgreSQL 16
- **Monorepo**: Nx
- **Gerenciador de Pacotes**: pnpm

## Estrutura de Pastas do Backend

```
apps/backend/src/
├── config/          # Configurações (banco de dados, etc.)
├── routes/          # Rotas da API
├── middleware/      # Middlewares (error handling, etc.)
├── services/        # Lógica de negócio
├── models/          # Modelos de dados
└── main.ts          # Ponto de entrada da aplicação
```

## Contribuindo

1. Crie uma branch para sua feature
2. Faça suas alterações
3. Execute os testes e linting
4. Abra um Pull Request

## Licença

MIT
