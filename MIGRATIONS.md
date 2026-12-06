# Sistema de Migrations com Postgrator

## Overview

O projeto agora utiliza **Postgrator** para gerenciar migrations do banco de dados. Isso permite versionamento e controle do schema do banco de forma segura e reproduzível.

## Configuração

### Arquivo de Configuração: `postgrator.json`

```json
{
  "migrationsDirectory": "./migrations",
  "driver": "pg",
  "host": "${DB_HOST}",
  "port": "${DB_PORT}",
  "database": "${DB_NAME}",
  "username": "${DB_USER}",
  "password": "${DB_PASSWORD}",
  "validateOnMigrate": true
}
```

As variáveis de ambiente são substituídas automaticamente a partir do arquivo `.env`.

## Estrutura de Migrations

As migrations são arquivos SQL simples localizados em `/migrations`:

```
migrations/
├── 001.create_posts_table.sql     (primeira migration)
├── 002.add_new_column.sql        (segunda migration)
└── 003.create_users_table.sql    (terceira migration)
```

**Convenção de nomenclatura**: `XXX.descricao.sql`
- `XXX` = número sequencial (001, 002, 003, etc.)
- `descricao` = descrição breve da mudança

## Scripts Disponíveis

### Executar Migrations
Aplica todas as migrations pendentes:
```bash
npm run migrate
```

Ou:
```bash
npm run migrate:up
```

### Verificar Status
Mostra o status das migrations:
```bash
npm run migrate:status
```

### Desfazer (Rollback)
Desfaz a última migration:
```bash
npm run migrate:rollback
```

## Como Criar uma Nova Migration

### 1. Criar arquivo SQL
Crie um novo arquivo na pasta `/migrations` com número sequencial:

```bash
# Exemplo: adicionar uma coluna
migrations/002.add_author_to_posts.sql
```

### 2. Escrever SQL
```sql
ALTER TABLE posts
ADD COLUMN author VARCHAR(255);
```

### 3. Executar migration
```bash
npm run migrate
```

## Inicialização Automática

Quando a aplicação é iniciada (`npm run dev`), o Postgrator executa automaticamente:
1. Verifica todas as migrations na pasta `/migrations`
2. Compara com as migrations já aplicadas no banco
3. Executa apenas as migrations pendentes

```bash
npm run dev
# Output: Migrations applied: ['001.create_posts_table']
# Server running on http://localhost:8080
```

## Migrations Existentes

### 001.create_posts_table.sql
Cria a tabela principal de posts com as seguintes colunas:
- `id` - ID único (VARCHAR(21))
- `title` - Título (VARCHAR(255))
- `content` - Conteúdo em Markdown (TEXT)
- `created_at` - Data de criação (TIMESTAMP)
- `published_at` - Data de publicação (TIMESTAMP nullable)
- `approved_at` - Data de aprovação (TIMESTAMP nullable)
- `rejected_at` - Data de rejeição (TIMESTAMP nullable)

## Boas Práticas

### ✅ Faça

1. **Uma mudança por migration**
   ```sql
   -- ✓ Bom
   ALTER TABLE posts ADD COLUMN author VARCHAR(255);
   ```

2. **Migrations idempotentes** (usar `IF NOT EXISTS`)
   ```sql
   -- ✓ Bom
   CREATE TABLE IF NOT EXISTS posts (...)
   
   -- ✗ Ruim
   CREATE TABLE posts (...)
   ```

3. **Testes antes de fazer push**
   ```bash
   npm run migrate
   npm run dev
   # Testar endpoints
   ```

### ❌ Não Faça

1. **Não edite migrations já aplicadas**
   - Se precisa corrigir, crie uma nova migration

2. **Não execute SQL diretamente no banco**
   - Sempre use migrations para manter sincronizado

3. **Não combine múltiplas mudanças**
   ```sql
   -- ✗ Ruim
   CREATE TABLE users (...);
   ALTER TABLE posts ADD COLUMN author VARCHAR(255);
   DROP TABLE old_posts;
   ```

## Troubleshooting

### Erro: "Database does not exist"
```bash
# Certifique-se de que criou o banco
psql -U postgres -c "CREATE DATABASE blog_db;"
```

### Erro: "Migration not found"
- Verifique se o arquivo está na pasta `/migrations`
- Confirme que o nome segue o padrão `XXX.descricao.sql`

### Erro: "Cannot run migrations in parallel"
- Postgrator executa uma migration por vez
- Aguarde a conclusão da migration anterior

### Verificar histórico de migrations
```sql
-- No PostgreSQL
SELECT * FROM schemaversion ORDER BY installed_on DESC;
```

## Exemplo: Adicionar Coluna à Tabela Posts

1. Criar arquivo:
```bash
# migrations/002.add_updated_at_to_posts.sql
```

2. Adicionar SQL:
```sql
ALTER TABLE posts
ADD COLUMN updated_at TIMESTAMP DEFAULT NOW();
```

3. Executar:
```bash
npm run migrate
```

4. Verificar:
```bash
npm run migrate:status
```

## Referências

- [Postgrator Documentação](https://github.com/rclark/postgrator)
- [SQL Migrations Best Practices](https://www.liquibase.org/best-practices)
