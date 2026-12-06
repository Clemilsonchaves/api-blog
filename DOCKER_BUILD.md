# Docker Build Guide - API Blog

## Pré-requisitos

- Docker instalado (versão 20.10+)
- Docker Desktop ou Docker Engine

## Build da Imagem

### Opção 1: Usando npm script (recomendado)

```bash
npm run docker:build
```

Este comando cria duas tags da imagem:
- `api-blog:latest` - Tag mais recente
- `api-blog:1.0.0` - Tag de versão

### Opção 2: Usando docker build manualmente

```bash
# Build com tag latest
docker build -t api-blog:latest .

# Build com tag de versão
docker build -t api-blog:1.0.0 .

# Build com múltiplas tags
docker build -t api-blog:latest -t api-blog:1.0.0 .
```

## Executando o Container

### Opção 1: Usando npm script

```bash
npm run docker:run
```

### Opção 2: Usando docker run manualmente

```bash
# Executar com variáveis de ambiente do .env
docker run -p 8080:8080 --env-file=.env --name api-blog api-blog:latest

# Executar com variáveis de ambiente inline
docker run -p 8080:8080 \
  -e DB_HOST=host.docker.internal \
  -e DB_PORT=5432 \
  -e DB_NAME=blog_db \
  -e DB_USER=postgres \
  -e DB_PASSWORD=postgres \
  -e GOOGLE_GENERATIVE_AI_API_KEY=sua_chave_aqui \
  --name api-blog api-blog:latest
```

**Nota:** Se estiver usando Docker Desktop:
- Use `host.docker.internal` para acessar o PostgreSQL na máquina host
- Se o PostgreSQL está em um container separado, use a network Docker

### Executando com docker-compose

```bash
docker-compose up -d
```

## Interação com o Container

### Ver logs

```bash
docker logs api-blog
docker logs -f api-blog  # Follow logs
```

### Acessar o shell do container

```bash
docker exec -it api-blog sh
```

### Parar o container

```bash
# Usando npm script
npm run docker:stop

# Usando docker manualmente
docker stop api-blog
docker rm api-blog
```

## Publicando a Imagem (Push)

### Para Docker Hub

1. Faça login no Docker Hub:
```bash
docker login
```

2. Tag a imagem com seu username:
```bash
docker tag api-blog:latest seu_username/api-blog:latest
docker tag api-blog:1.0.0 seu_username/api-blog:1.0.0
```

3. Push para Docker Hub:
```bash
docker push seu_username/api-blog:latest
docker push seu_username/api-blog:1.0.0
```

### Usando npm script (substitua a imagem destino)

Edite o script `docker:push` em `package.json` com sua imagem destino:

```json
"docker:push": "docker push seu_registry/api-blog:latest && docker push seu_registry/api-blog:1.0.0"
```

Depois:
```bash
npm run docker:push
```

## Verificação de Saúde

O Dockerfile inclui um `HEALTHCHECK` que verifica a disponibilidade da API a cada 30 segundos:

```bash
docker ps  # Verá a coluna STATUS com (healthy) ou (unhealthy)
```

## Troubleshooting

### "Port 8080 is already allocated"

```bash
# Encontrar qual container está usando a porta
docker ps
docker stop <container_id>

# Ou usar uma porta diferente
docker run -p 8081:8080 --env-file=.env --name api-blog api-blog:latest
```

### "Cannot connect to database"

Se usar Docker Desktop e PostgreSQL local:
```bash
docker run -p 8080:8080 \
  -e DB_HOST=host.docker.internal \
  --env-file=.env \
  --name api-blog api-blog:latest
```

### Ver informações da imagem

```bash
docker images api-blog
docker inspect api-blog:latest
```

## Próximos Passos

1. Configure seu registry Docker (Docker Hub, AWS ECR, GCR, etc.)
2. Implemente CI/CD para build e push automáticos
3. Configure orquestração com Kubernetes ou Docker Swarm
4. Implemente monitoramento com Prometheus, Grafana, etc.

## Melhores Práticas

✅ **Implementado:**
- Multi-stage build para reduzir tamanho da imagem
- Alpine Linux para imagem menor
- HEALTHCHECK para monitoramento
- Node.js 20 (versão LTS estável)
- Variáveis de ambiente via .env

📋 **Recomendações futuras:**
- Implementar secrets management para dados sensíveis
- Adicionar logging centralizado
- Configurar resource limits (CPU, memória)
- Implementar auto-restart policies
- Usar volumes para dados persistentes
