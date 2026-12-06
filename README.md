# API Blog 📝

API para gerenciar posts de blog com IA (Mastra AI + Google Generative AI). Node.js + PostgreSQL + Docker.

## 🌟 Características

✅ Criação automática de posts com IA  
✅ Fluxo de aprovação de posts  
✅ API RESTful com endpoints definidos  
✅ PostgreSQL com migrações automáticas  
✅ Docker ready para produção  
✅ Health checks e monitoramento  

## 🚀 Quick Start

### Pré-requisitos
- Node.js 20+
- PostgreSQL 17
- Docker (opcional)

### Instalação

```bash
git clone https://github.com/Clemilsonchaves/api-blog.git
cd api-blog
npm install
cp .env.example .env  # Configure suas credenciais
docker-compose up -d  # Inicie o PostgreSQL
npm start
```

Acesse: `http://localhost:8080`

## 📡 API Endpoints

### 1. Criar Post com IA 🤖
```bash
POST /posts/draft
{ "idea": "Introdução ao TypeScript" }
```

### 2. Listar Posts
```bash
GET /posts/draft
```

### 3. Aprovar/Rejeitar/Remover Aprovação
```bash
PATCH /posts/{id}/approve
PATCH /posts/{id}/reject
PATCH /posts/{id}/unapprove
```

## 🐳 Docker

### Build
```bash
npm run docker:build
# Cria: api-blog:latest e api-blog:1.0.0
```

### Executar Localmente
```bash
npm run docker:run
# Acessa container com env vars
```

### Publicar para Produção

**Docker Hub:**
```bash
docker login
docker tag api-blog:latest seu_usuario/api-blog:latest
docker push seu_usuario/api-blog:latest
```

**AWS ECR:**
```bash
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin 123456789.dkr.ecr.us-east-1.amazonaws.com
docker tag api-blog:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/api-blog:latest
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/api-blog:latest
```

## ⚙️ Variáveis de Ambiente

```env
API_HOST=0.0.0.0
API_PORT=8080
DB_HOST=localhost
DB_PORT=5432
DB_NAME=blog_db
DB_USER=postgres
DB_PASSWORD=postgres
GOOGLE_GENERATIVE_AI_API_KEY=sua_chave_aqui
NODE_ENV=production
```

## 📁 Estrutura

```
api-blog/
├── src/
│   ├── index.js              # Entrada principal
│   ├── db/                   # Banco de dados
│   ├── mastra/               # Configuração IA
│   └── services/             # Serviços
├── migrations/               # SQL migrations
├── Dockerfile                # Build produção
├── docker-compose.yaml       # Orquestração
└── README.md
```

## 🔧 Scripts npm

```bash
# Desenvolvimento
npm run dev              # Iniciar com reload automático

# Produção
npm start               # Iniciar servidor

# Migrações
npm run migrate:up      # Aplicar migrações
npm run migrate:status  # Ver status
npm run migrate:rollback # Reverter última

# Docker
npm run docker:build    # Build da imagem
npm run docker:run      # Executar container
npm run docker:stop     # Parar container
npm run docker:push     # Push para registry
```

---

## 🚨 Troubleshooting

| Erro | Solução |
|------|---------|
| "relation posts does not exist" | `npm run migrate:up && npm start` |
| "Cannot connect to database" | `docker-compose up -d` ou inicie PostgreSQL local |
| "Port 8080 already allocated" | Use outra porta: `API_PORT=3000 npm start` |
| "GOOGLE_GENERATIVE_AI_API_KEY not set" | Obtenha em https://ai.google.dev e adicione ao `.env` |

## 📚 Documentação

- [DOCKER_BUILD.md](DOCKER_BUILD.md) - Guia completo de Docker
- [TESTING_ENDPOINTS.md](TESTING_ENDPOINTS.md) - Exemplos de testes de API
- [MIGRATIONS.md](MIGRATIONS.md) - Guia de migrações do banco

---

## 👨‍💻 Autor

**Clemilson Chaves** - [GitHub](https://github.com/Clemilsonchaves)

## 📄 Licença

ISC
