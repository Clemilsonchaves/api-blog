# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar package.json e package-lock.json
COPY package*.json ./

# Instalar dependências de produção
RUN npm install --production --verbose

# Stage 2: Runtime
FROM node:20-alpine

WORKDIR /app

# Variáveis de ambiente padrão
ENV NODE_ENV=production
ENV API_HOST=0.0.0.0
ENV API_PORT=8080

# Copiar node_modules do stage anterior
COPY --from=builder /app/node_modules ./node_modules

# Copiar código fonte
COPY . .

# Expor porta
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8080', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Comando para iniciar a aplicação
CMD ["node", "--env-file=.env", "src/index.js"]
