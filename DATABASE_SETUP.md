# Integração com PostgreSQL

## Configuração

A API agora está integrada com PostgreSQL para persistência de dados usando **Postgrator** para gerenciar migrations. Siga as instruções abaixo para configurar:

### 1. Instalar PostgreSQL

Certifique-se de ter PostgreSQL instalado em sua máquina:
- **Windows**: Baixar de [postgresql.org](https://www.postgresql.org/download/windows/)
- **macOS**: `brew install postgresql@15`
- **Linux**: `sudo apt-get install postgresql`

### 2. Iniciar o PostgreSQL

```bash
# Windows
psql -U postgres

# macOS
psql -U postgres

# Linux
sudo -u postgres psql
```

### 3. Criar o banco de dados

Dentro do PostgreSQL, execute:

```sql
CREATE DATABASE blog_db;
```

### 4. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env` e configure as credenciais:

```env
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=blog_db
```

### 5. Executar a aplicação

As migrations serão executadas automaticamente ao iniciar a aplicação:

```bash
npm run dev
```

**Output esperado:**
```
Migrations applied: ['001.create_posts_table']
Server running on http://localhost:8080
```

## Estrutura da Tabela

A tabela `posts` é criada pela migration `001.create_posts_table.sql` com a seguinte estrutura:

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | VARCHAR(21) | ID único do post (nanoid) |
| `title` | VARCHAR(255) | Título do post |
| `content` | TEXT | Conteúdo completo em Markdown |
| `created_at` | TIMESTAMP | Data de criação |
| `published_at` | TIMESTAMP | Data de publicação (nullable) |
| `approved_at` | TIMESTAMP | Data de aprovação (nullable) |
| `rejected_at` | TIMESTAMP | Data de rejeição (nullable) |

## Gerenciamento de Migrations

### Executar Migrations
```bash
npm run migrate
```

### Verificar Status das Migrations
```bash
npm run migrate:status
```

### Desfazer Última Migration
```bash
npm run migrate:rollback
```

Para mais informações sobre migrations, leia [MIGRATIONS.md](./MIGRATIONS.md).

## Endpoints

### GET /posts/draft

Retorna todos os posts em ordem decrescente de criação.

**Resposta:**
```json
{
  "data": [
    {
      "id": "...",
      "title": "Título do Post",
      "content": "Conteúdo...",
      "created_at": "2026-11-30T10:30:00.000Z",
      "published_at": null,
      "approved_at": null,
      "rejected_at": null
    }
  ]
}
```

### POST /posts/draft

Cria um novo post baseado em uma ideia usando IA.

**Requisição:**
```json
{
  "idea": "Descrição da ideia para o post"
}
```

**Resposta:**
```json
{
  "data": {
    "id": "...",
    "title": "Título Gerado",
    "content": "Conteúdo Gerado...",
    "created_at": "2026-11-30T10:30:00.000Z",
    "published_at": null,
    "approved_at": null,
    "rejected_at": null
  }
}
```

## Troubleshooting

### Erro: "ECONNREFUSED"
- Verifique se o PostgreSQL está rodando
- Verifique as credenciais no arquivo `.env`

### Erro: "database does not exist"
- Certifique-se de que criou o banco de dados `blog_db`

### Erro: "role "postgres" does not exist"
- Ajuste o `DB_USER` no arquivo `.env` para o usuário correto do PostgreSQL

### Erro: "Migration 001 already applied"
- Isso é normal na segunda execução
- Apenas migrations novas serão aplicadas

## Próximas Steps

1. Leia [MIGRATIONS.md](./MIGRATIONS.md) para aprender como criar novas migrations
2. Teste os endpoints com exemplos em [TESTING_ENDPOINTS.md](./TESTING_ENDPOINTS.md)

